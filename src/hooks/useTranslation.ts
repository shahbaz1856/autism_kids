import { useSettings } from "@/context/SettingsContext";
import { translations, TranslationKeys } from "@/data/translations";

export const useTranslation = () => {
  const { settings } = useSettings();
  const lang = settings.language;

  const t = translations[lang] || translations.en;

  // Helper to get nested values using dot notation and handle interpolation
  const getTranslation = (path: string, params?: Record<string, any>) => {
    const value = path.split('.').reduce((obj: any, key: string) => {
      return obj && obj[key] !== undefined ? obj[key] : path;
    }, t);

    if (typeof value === 'string' && params) {
      return Object.entries(params).reduce((acc, [key, val]) => {
        return acc.replace(`{${key}}`, String(val));
      }, value);
    }

    return value;
  };

  return {
    t: getTranslation,
    language: lang,
    isRTL: lang === "ur"
  };
};

