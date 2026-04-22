type ReminderSettings = {
  enabled: boolean;
  bedtimeTime: string; // HH:mm
  playTime: string; // HH:mm
};

function parseTime(t: string): { hour: number; minute: number } | null {
  const m = /^(\d{2}):(\d{2})$/.exec(t);
  if (!m) return null;
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return null;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute };
}

export async function isNativePlatform(): Promise<boolean> {
  try {
    const mod = await import("@capacitor/core");
    return mod.Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function ensureNotificationPermission(): Promise<"granted" | "denied" | "prompt"> {
  const native = await isNativePlatform();
  if (!native) return "granted";
  const { LocalNotifications } = await import("@capacitor/local-notifications");
  const current = await LocalNotifications.checkPermissions();
  const status = current.display ?? "prompt";
  if (status === "granted") return "granted";
  const req = await LocalNotifications.requestPermissions();
  return (req.display ?? "prompt") as "granted" | "denied" | "prompt";
}

function stableId(profileId: string, suffix: number) {
  // Keep within int range. Simple hash.
  let h = 0;
  for (let i = 0; i < profileId.length; i++) h = (h * 31 + profileId.charCodeAt(i)) >>> 0;
  return (h % 100000) * 10 + suffix; // unique enough per profile
}

export async function rescheduleDailyReminders(args: {
  profileId: string;
  profileName: string;
  settings: ReminderSettings;
}) {
  const native = await isNativePlatform();
  if (!native) return;

  const { profileId, profileName, settings } = args;
  const { LocalNotifications } = await import("@capacitor/local-notifications");

  const bedtime = parseTime(settings.bedtimeTime);
  const play = parseTime(settings.playTime);

  const bedtimeId = stableId(profileId, 1);
  const playId = stableId(profileId, 2);

  // Always cancel old ids first to avoid duplicates.
  await LocalNotifications.cancel({ notifications: [{ id: bedtimeId }, { id: playId }] });

  if (!settings.enabled) return;
  if (!bedtime || !play) return;

  const perm = await ensureNotificationPermission();
  if (perm !== "granted") return;

  await LocalNotifications.schedule({
    notifications: [
      {
        id: bedtimeId,
        title: "Bedtime routine",
        body: `Time to start ${profileName}'s calming routine.`,
        schedule: { on: { hour: bedtime.hour, minute: bedtime.minute }, repeats: true },
      },
      {
        id: playId,
        title: "Daily play",
        body: `5–10 minutes of therapy games with ${profileName}.`,
        schedule: { on: { hour: play.hour, minute: play.minute }, repeats: true },
      },
    ],
  });
}

