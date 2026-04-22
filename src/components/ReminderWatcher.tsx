import { useEffect, useMemo } from "react";
import { toast } from "sonner";
import { useProfiles } from "@/context/ProfileContext";
import { makeScopedKey } from "@/lib/profileStore";
import { rescheduleDailyReminders } from "@/lib/nativeNotifications";

type ReminderSettings = {
  enabled: boolean;
  bedtimeTime: string;
  playTime: string;
};

const KEY = "reminders_v1";

function load(key: string): ReminderSettings {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { enabled: true, bedtimeTime: "21:00", playTime: "17:00" };
    const p = JSON.parse(raw) as Partial<ReminderSettings>;
    return {
      enabled: Boolean(p.enabled ?? true),
      bedtimeTime: typeof p.bedtimeTime === "string" ? p.bedtimeTime : "21:00",
      playTime: typeof p.playTime === "string" ? p.playTime : "17:00",
    };
  } catch {
    return { enabled: true, bedtimeTime: "21:00", playTime: "17:00" };
  }
}

function todayKey(suffix: string) {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}:${suffix}`;
}

export default function ReminderWatcher() {
  const { activeProfile } = useProfiles();
  const settingsKey = useMemo(() => makeScopedKey(activeProfile.id, KEY), [activeProfile.id]);

  useEffect(() => {
    // Schedule native notifications (Android/iOS) when settings change.
    const s = load(settingsKey);
    const lastKey = makeScopedKey(activeProfile.id, "native_reminders_last_v1");
    const sig = JSON.stringify(s);
    if (localStorage.getItem(lastKey) !== sig) {
      localStorage.setItem(lastKey, sig);
      rescheduleDailyReminders({ profileId: activeProfile.id, profileName: activeProfile.name, settings: s }).catch(() => {});
    }

    const tick = () => {
      const s = load(settingsKey);
      if (!s.enabled) return;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const t = `${hh}:${mm}`;

      const firedKeyBase = makeScopedKey(activeProfile.id, "reminder_fired_v1");

      if (t === s.bedtimeTime) {
        const k = `${firedKeyBase}__${todayKey("bedtime")}`;
        if (!localStorage.getItem(k)) {
          localStorage.setItem(k, "1");
          toast("Bedtime routine", { description: `Time to start ${activeProfile.name}'s calming routine.` });
        }
      }
      if (t === s.playTime) {
        const k = `${firedKeyBase}__${todayKey("play")}`;
        if (!localStorage.getItem(k)) {
          localStorage.setItem(k, "1");
          toast("Daily play", { description: `5–10 minutes of therapy games with ${activeProfile.name}.` });
        }
      }
    };

    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [activeProfile.id, activeProfile.name, settingsKey]);

  return null;
}

