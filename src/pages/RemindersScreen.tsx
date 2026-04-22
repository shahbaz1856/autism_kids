import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Bell, Gamepad2, Moon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useProfiles } from "@/context/ProfileContext";
import { makeScopedKey } from "@/lib/profileStore";
import { toast } from "sonner";
import { ensureNotificationPermission, isNativePlatform, rescheduleDailyReminders } from "@/lib/nativeNotifications";

type ReminderSettings = {
  enabled: boolean;
  bedtimeTime: string; // HH:mm
  playTime: string; // HH:mm
};

const KEY = "reminders_v1";

function load(key: string): ReminderSettings {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { enabled: true, bedtimeTime: "21:00", playTime: "17:00" };
    const p = JSON.parse(raw) as ReminderSettings;
    if (!p || typeof p !== "object") return { enabled: true, bedtimeTime: "21:00", playTime: "17:00" };
    return {
      enabled: Boolean(p.enabled),
      bedtimeTime: typeof p.bedtimeTime === "string" ? p.bedtimeTime : "21:00",
      playTime: typeof p.playTime === "string" ? p.playTime : "17:00",
    };
  } catch {
    return { enabled: true, bedtimeTime: "21:00", playTime: "17:00" };
  }
}

function save(key: string, v: ReminderSettings) {
  localStorage.setItem(key, JSON.stringify(v));
}

const RemindersScreen = () => {
  const navigate = useNavigate();
  const { activeProfile } = useProfiles();
  const storageKey = useMemo(() => makeScopedKey(activeProfile.id, KEY), [activeProfile.id]);
  const [settings, setSettings] = useState<ReminderSettings>(() => load(storageKey));
  const [native, setNative] = useState(false);

  useEffect(() => { setSettings(load(storageKey)); }, [storageKey]);
  useEffect(() => { save(storageKey, settings); }, [storageKey, settings]);

  useEffect(() => {
    isNativePlatform().then(setNative).catch(() => setNative(false));
  }, []);

  useEffect(() => {
    // Keep native schedule in sync when user edits settings.
    rescheduleDailyReminders({ profileId: activeProfile.id, profileName: activeProfile.name, settings }).catch(() => {});
  }, [activeProfile.id, activeProfile.name, settings]);

  const testReminder = () => {
    toast("Reminder test", { description: "If you can see this, reminders are working when the app is open." });
  };

  return (
    <ScreenLayout>
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-card shadow-card">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-foreground">Reminders</h1>
          <p className="text-xs text-muted-foreground">{activeProfile.name} • simple in‑app reminders</p>
        </div>
      </div>

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Bell className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Enable reminders</p>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              onClick={() => setSettings((s) => ({ ...s, enabled: true }))}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${settings.enabled ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
            >
              On
            </button>
            <button
              onClick={() => setSettings((s) => ({ ...s, enabled: false }))}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${!settings.enabled ? "bg-destructive text-destructive-foreground" : "bg-secondary text-secondary-foreground"}`}
            >
              Off
            </button>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            {native ? "Phone notifications are supported (Android/iOS)." : "On web, reminders show inside the app while it’s open."}
          </p>
          {native && (
            <Button
              onClick={async () => {
                const perm = await ensureNotificationPermission();
                if (perm === "granted") toast.success("Notifications enabled");
                else toast.error("Notification permission not granted");
              }}
              variant="outline"
              className="w-full rounded-xl mt-3"
            >
              Enable phone notifications
            </Button>
          )}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Moon className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Bedtime routine time</p>
          </div>
          <Input type="time" value={settings.bedtimeTime} onChange={(e) => setSettings((s) => ({ ...s, bedtimeTime: e.target.value }))} className="rounded-xl" />

          <div className="flex items-center gap-2 mt-1">
            <Gamepad2 className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Daily play time</p>
          </div>
          <Input type="time" value={settings.playTime} onChange={(e) => setSettings((s) => ({ ...s, playTime: e.target.value }))} className="rounded-xl" />
        </CardContent>
      </Card>

      <Button onClick={testReminder} variant="outline" className="w-full rounded-xl">Test reminder</Button>
    </ScreenLayout>
  );
};

export default RemindersScreen;

