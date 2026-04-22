export type AppSettings = {
  theme: "system" | "light" | "dark";
  language: "en" | "ur";
  soundsEnabled: boolean;
  hapticsEnabled: boolean;
};

const KEY = "km_app_settings_v1";

export function loadAppSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { theme: "system", language: "en", soundsEnabled: true, hapticsEnabled: true };
    const p = JSON.parse(raw) as Partial<AppSettings>;
    return {
      theme: (p.theme as AppSettings["theme"]) ?? "system",
      language: (p.language as AppSettings["language"]) ?? "en",
      soundsEnabled: p.soundsEnabled ?? true,
      hapticsEnabled: p.hapticsEnabled ?? true,
    };
  } catch {
    return { theme: "system", language: "en", soundsEnabled: true, hapticsEnabled: true };
  }
}

export function saveAppSettings(s: AppSettings) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function getAppSettings(): AppSettings {
  return loadAppSettings();
}

/**
 * Helper to trigger haptics directly without context if needed
 */
export function triggerHapticTap(pattern: number | number[] = 10) {
  try {
    const s = getAppSettings();
    if (!s.hapticsEnabled) return;
    if ("vibrate" in navigator) {
      navigator.vibrate?.(pattern);
    }
  } catch {
    // ignore
  }
}
