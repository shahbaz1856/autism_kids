import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import { useScreening } from "@/context/ScreeningContext";
import { questions, scaleLabels } from "@/data/questions";
import { useTranslation } from "@/hooks/useTranslation";

const QuestionnaireScreen = () => {
  const navigate = useNavigate();
  const { language, t } = useTranslation();
  const { answers, setAnswers, imageFile } = useScreening();
  const [currentQ, setCurrentQ] = useState(0);

  // Redirect if no image
  if (!imageFile) {
    return (
      <ScreenLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="mb-4 text-muted-foreground">{t("questionnaire.error_no_photo")}</p>
          <Button onClick={() => navigate("/capture")} variant="outline" className="rounded-xl">
            {t("questionnaire.go_to_capture")}
          </Button>
        </div>
      </ScreenLayout>
    );
  }

  const question = questions[currentQ];
  const currentAnswer = answers.find((a) => a.questionId === question.id)?.answer;

  const handleSelect = (value: number) => {
    const updated = answers.filter((a) => a.questionId !== question.id);
    updated.push({ questionId: question.id, answer: value });
    setAnswers(updated);
  };

  const canProceed = currentAnswer !== undefined;
  const isLast = currentQ === questions.length - 1;
  const allAnswered = answers.length === questions.length;

  const handleNext = () => {
    if (isLast && allAnswered) {
      navigate("/analyzing");
    } else if (!isLast) {
      setCurrentQ((p) => p + 1);
    }
  };

  const labels = scaleLabels[language] || scaleLabels.en;

  return (
    <ScreenLayout>
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">
            {t("questionnaire.progress")
              .replace("{current}", (currentQ + 1).toString())
              .replace("{total}", questions.length.toString())}
          </span>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
            {question.category[language] || question.category.en}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full gradient-primary"
            initial={false}
            animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question */}
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        <h2 className="mb-8 text-xl font-bold leading-relaxed text-foreground min-h-[5rem]">
          {question.text[language] || question.text.en}
        </h2>

        {/* Scale options */}
        <div className="mb-10 space-y-3">
          {labels.map((label, i) => (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full rounded-2xl p-4 text-left text-sm font-bold transition-all border-2 ${
                currentAnswer === i
                  ? "bg-primary border-primary text-primary-foreground shadow-elevated scale-[1.02]"
                  : "bg-card border-transparent text-foreground shadow-card hover:bg-secondary/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors ${
                    currentAnswer === i
                      ? "border-primary-foreground bg-primary-foreground/20 text-primary-foreground"
                      : "border-muted-foreground/30 text-muted-foreground"
                  }`}
                >
                  {i + 1}
                </div>
                {label}
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="flex gap-4">
        <Button
          variant="secondary"
          onClick={() => setCurrentQ((p) => Math.max(0, p - 1))}
          disabled={currentQ === 0}
          className="rounded-xl h-14 w-14 shrink-0 shadow-card"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Button
          onClick={handleNext}
          disabled={!canProceed}
          className="flex-1 h-14 gap-2 rounded-2xl gradient-primary text-primary-foreground border-0 font-bold shadow-elevated disabled:opacity-40 transition-all active:scale-[0.98]"
        >
          {isLast ? t("questionnaire.analyze_results") : t("questionnaire.next_question")}
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </ScreenLayout>
  );
};

export default QuestionnaireScreen;
