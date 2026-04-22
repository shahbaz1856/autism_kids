import { makeScopedKey } from "@/lib/profileStore";

export type BadgeId =
  | "first_game"
  | "five_stars"
  | "ten_stars"
  | "schedule_first"
  | "sleep_story_listener";

export type RewardsState = {
  stars: number;
  badges: BadgeId[];
  updatedAt: string; // ISO
};

function defaultRewards(): RewardsState {
  return { stars: 0, badges: [], updatedAt: new Date().toISOString() };
}

function key(profileId: string) {
  return makeScopedKey(profileId, "rewards_v1");
}

export function getRewards(profileId: string): RewardsState {
  try {
    const raw = localStorage.getItem(key(profileId));
    if (!raw) return defaultRewards();
    const p = JSON.parse(raw) as RewardsState;
    if (!p || typeof p !== "object") return defaultRewards();
    if (typeof p.stars !== "number" || !Array.isArray(p.badges)) return defaultRewards();
    return p;
  } catch {
    return defaultRewards();
  }
}

export function setRewards(profileId: string, next: RewardsState) {
  localStorage.setItem(key(profileId), JSON.stringify({ ...next, updatedAt: new Date().toISOString() }));
}

export function addStars(profileId: string, delta: number) {
  const current = getRewards(profileId);
  const stars = Math.max(0, Math.round(current.stars + delta));
  const next: RewardsState = { ...current, stars, updatedAt: new Date().toISOString() };
  setRewards(profileId, next);
  return next;
}

export function unlockBadge(profileId: string, badge: BadgeId) {
  const current = getRewards(profileId);
  if (current.badges.includes(badge)) return current;
  const next: RewardsState = { ...current, badges: [badge, ...current.badges], updatedAt: new Date().toISOString() };
  setRewards(profileId, next);
  return next;
}

