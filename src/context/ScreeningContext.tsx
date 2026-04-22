import { createContext, useContext, useState, ReactNode } from "react";

export type SeverityLevel = "Normal" | "Mild" | "Moderate" | "Severe";

export interface ScreeningResult {
  severity: SeverityLevel;
  facialScore: number;
  behavioralScore: number;
  overallScore: number;
  timestamp: Date;
}

export interface QuestionnaireAnswer {
  questionId: number;
  answer: number;
}

interface ScreeningContextType {
  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  imagePreview: string | null;
  setImagePreview: (url: string | null) => void;
  answers: QuestionnaireAnswer[];
  setAnswers: (answers: QuestionnaireAnswer[]) => void;
  result: ScreeningResult | null;
  setResult: (result: ScreeningResult | null) => void;
  resetScreening: () => void;
}

const ScreeningContext = createContext<ScreeningContextType | undefined>(undefined);

export const useScreening = () => {
  const ctx = useContext(ScreeningContext);
  if (!ctx) throw new Error("useScreening must be used within ScreeningProvider");
  return ctx;
};

export const ScreeningProvider = ({ children }: { children: ReactNode }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuestionnaireAnswer[]>([]);
  const [result, setResult] = useState<ScreeningResult | null>(null);

  const resetScreening = () => {
    setImageFile(null);
    setImagePreview(null);
    setAnswers([]);
    setResult(null);
  };

  return (
    <ScreeningContext.Provider value={{
      imageFile, setImageFile, imagePreview, setImagePreview,
      answers, setAnswers, result, setResult, resetScreening,
    }}>
      {children}
    </ScreeningContext.Provider>
  );
};
