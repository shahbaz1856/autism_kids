import { ScreeningResult } from "@/context/ScreeningContext";

const STORAGE_KEY = "asd_screening_history";

export interface StoredScreening extends Omit<ScreeningResult, "timestamp"> {
  id: string;
  timestamp: string;
  childName?: string;
}

export const getHistory = (): StoredScreening[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveScreening = (
  result: ScreeningResult,
  childName?: string
): StoredScreening => {
  const entry: StoredScreening = {
    id: crypto.randomUUID(),
    severity: result.severity,
    facialScore: result.facialScore,
    behavioralScore: result.behavioralScore,
    overallScore: result.overallScore,
    timestamp: result.timestamp.toISOString(),
    childName,
  };
  const history = getHistory();
  history.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return entry;
};

export const deleteScreening = (id: string) => {
  const history = getHistory().filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};
