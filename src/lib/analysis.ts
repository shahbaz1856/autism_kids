import { QuestionnaireAnswer, ScreeningResult, SeverityLevel } from "@/context/ScreeningContext";
import { questions } from "@/data/questions";

const MODEL_URL = "/models/autism_detection.tflite";
const INPUT_SIZE = 224;

type TFLiteModel = {
  predict: (input: unknown) => unknown | Promise<unknown>;
};

let modelPromise: Promise<TFLiteModel | null> | null = null;

const loadModel = async (): Promise<TFLiteModel | null> => {
  if (modelPromise) return modelPromise;
  modelPromise = (async () => {
    try {
      const tflite = await import("@tensorflow/tfjs-tflite");
      await import("@tensorflow/tfjs");
      const model = await tflite.loadTFLiteModel(MODEL_URL);
      return model as unknown as TFLiteModel;
    } catch (err) {
      console.warn("[analysis] Could not load TFLite autism model:", err);
      return null;
    }
  })();
  return modelPromise;
};

const fileToImage = (file: File): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

/**
 * Resize image to INPUT_SIZE x INPUT_SIZE and normalize pixels to 0-1.
 * Returns a tf.Tensor of shape [1, 224, 224, 3].
 */
const preprocessImage = async (file: File) => {
  const tf = await import("@tensorflow/tfjs");
  const img = await fileToImage(file);
  return tf.tidy(() => {
    const t = tf.browser.fromPixels(img);
    const resized = tf.image.resizeBilinear(t, [INPUT_SIZE, INPUT_SIZE]);
    const normalized = resized.toFloat().div(255.0);
    return normalized.expandDims(0); // shape [1, 224, 224, 3]
  });
};

/**
 * Run the trained autism-detection TFLite model on the captured image.
 * Returns class probabilities for [Normal, Mild, Moderate, Severe] (length 4).
 * Falls back to null if the model fails to load or the output is unexpected.
 */
const runFacialModel = async (
  imageFile: File
): Promise<number[] | null> => {
  const model = await loadModel();
  if (!model) return null;

  let inputTensor: any = null;
  try {
    const tf = await import("@tensorflow/tfjs");
    inputTensor = await preprocessImage(imageFile);

    const out: any = await model.predict(inputTensor);
    const dataPromise: Promise<Float32Array | Int32Array | Uint8Array> = out.data
      ? out.data()
      : Promise.resolve(out);
    const raw = Array.from(await dataPromise) as number[];
    if (out && typeof out.dispose === "function") out.dispose();

    if (raw.length === 0) return null;

    // Apply softmax in case the model outputs raw logits
    const maxLogit = Math.max(...raw);
    const expVals = raw.map((v) => Math.exp(v - maxLogit));
    const sumExp = expVals.reduce((s, v) => s + v, 0);
    let probs = expVals.map((v) => v / sumExp);

    // If raw values already look like probabilities (sum ≈ 1, all in 0-1), use them directly
    const rawSum = raw.reduce((s, v) => s + v, 0);
    const looksLikeProbs =
      Math.abs(rawSum - 1) < 0.05 && raw.every((v) => v >= 0 && v <= 1);
    if (looksLikeProbs) probs = raw;

    // Coerce to length 4. If the model returns 2 classes (binary), expand into severity.
    if (probs.length === 4) return probs;
    if (probs.length === 2) {
      // Treat probs[1] as autism likelihood, distribute across Mild/Moderate/Severe
      const p = probs[1];
      const normal = 1 - p;
      const mild = p * 0.3;
      const moderate = p * 0.4;
      const severe = p * 0.3;
      return [normal, mild, moderate, severe];
    }
    if (probs.length === 1) {
      const p = probs[0];
      return [1 - p, p * 0.3, p * 0.4, p * 0.3];
    }
    return null;
  } catch (err) {
    console.warn("[analysis] Facial model inference failed:", err);
    return null;
  } finally {
    if (inputTensor && typeof inputTensor.dispose === "function") {
      inputTensor.dispose();
    }
  }
};

/**
 * Convert 4-class softmax [Normal, Mild, Moderate, Severe] into a 0-100 score.
 * Uses class index as a severity weight (Normal=0, Mild=33, Moderate=66, Severe=100).
 */
const classProbsToScore = (probs: number[]): number => {
  const weights = [0, 33, 66, 100];
  let score = 0;
  for (let i = 0; i < 4; i += 1) score += probs[i] * weights[i];
  return Math.round(Math.max(0, Math.min(100, score)));
};

/**
 * Score the DSM-5-aligned behavioural questionnaire to a 0-100 risk score.
 */
const scoreBehavioural = (answers: QuestionnaireAnswer[]): number => {
  let rawRisk = 0;
  let maxRaw = 0;
  answers.forEach((a) => {
    const qDef = questions.find((q) => q.id === a.questionId);
    if (!qDef) return;
    maxRaw += 4;
    if (qDef.direction === "positive") {
      rawRisk += 4 - a.answer;
    } else {
      rawRisk += a.answer;
    }
  });
  if (maxRaw === 0) return 0;
  return Math.round((rawRisk / maxRaw) * 100);
};

const scoreToSeverity = (score: number): SeverityLevel => {
  if (score <= 25) return "Normal";
  if (score <= 50) return "Mild";
  if (score <= 75) return "Moderate";
  return "Severe";
};

/**
 * Multimodal ASD screening analysis.
 * - Image branch: trained TFLite model (4-class softmax → 0-100 score)
 * - Questionnaire branch: DSM-5 aligned scoring (0-100 score)
 * - Fusion: 70% model + 30% questionnaire (matches the user's training intent)
 *
 * If the model fails to load (offline / unsupported), falls back to questionnaire-only.
 */
export const analyzeScreening = async (
  imageFile: File | null,
  answers: QuestionnaireAnswer[]
): Promise<ScreeningResult> => {
  const behavioralScore = scoreBehavioural(answers);

  let facialScore = 0;
  let modelUsed = false;
  if (imageFile) {
    const probs = await runFacialModel(imageFile);
    if (probs) {
      facialScore = classProbsToScore(probs);
      modelUsed = true;
    }
  }

  const overallScore = modelUsed
    ? Math.round(facialScore * 0.7 + behavioralScore * 0.3)
    : behavioralScore;

  return {
    severity: scoreToSeverity(overallScore),
    facialScore,
    behavioralScore,
    overallScore,
    timestamp: new Date(),
  };
};
