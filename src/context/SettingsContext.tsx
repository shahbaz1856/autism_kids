import React, { createContext, useContext, useEffect, useState } from "react";
import type { AppSettings } from "@/lib/appSettings";
import { loadAppSettings, saveAppSettings, triggerHapticTap } from "@/lib/appSettings";
import { useTheme } from "next-themes";

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  playInteractionSound: () => void;
  vibrate: (pattern?: number | number[]) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(loadAppSettings());
  const { setTheme } = useTheme();

  // Apply theme when settings change
  useEffect(() => {
    setTheme(settings.theme);
    saveAppSettings(settings);
    
    // Update document direction based on language
    document.documentElement.dir = settings.language === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = settings.language;
  }, [settings, setTheme]);

  const updateSettings = (updates: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const playInteractionSound = () => {
    if (!settings.soundsEnabled) return;
    // Implementation for sound effect
    const audio = new Audio("/sounds/tap.mp3");
    audio.play().catch(() => {
      // Ignore audio play errors (e.g. user hasn't interacted with page yet)
    });
  };

  const vibrate = (pattern: number | number[] = 10) => {
    if (!settings.hapticsEnabled) return;
    if ("vibrate" in navigator) {
      navigator.vibrate(pattern);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, playInteractionSound, vibrate }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
};
