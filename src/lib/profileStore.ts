export type Profile = {
  id: string;
  name: string;
  age?: number;
  createdAt: string; // ISO
};

type ProfileState = {
  activeProfileId: string;
  profiles: Profile[];
};

const KEY = "km_profiles_v1";

function safeParse(raw: string | null): ProfileState | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as ProfileState;
    if (!p || typeof p !== "object") return null;
    if (!Array.isArray(p.profiles)) return null;
    if (typeof p.activeProfileId !== "string") return null;
    return p;
  } catch {
    return null;
  }
}

function defaultState(): ProfileState {
  const id = crypto.randomUUID();
  return {
    activeProfileId: id,
    profiles: [{ id, name: "Child 1", createdAt: new Date().toISOString() }],
  };
}

export function getProfileState(): ProfileState {
  const parsed = safeParse(localStorage.getItem(KEY));
  if (parsed && parsed.profiles.some((p) => p.id === parsed.activeProfileId)) return parsed;
  const next = defaultState();
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function setProfileState(next: ProfileState) {
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function getActiveProfile(): Profile {
  const s = getProfileState();
  return s.profiles.find((p) => p.id === s.activeProfileId) ?? s.profiles[0];
}

export function setActiveProfileId(id: string) {
  const s = getProfileState();
  if (!s.profiles.some((p) => p.id === id)) return;
  setProfileState({ ...s, activeProfileId: id });
}

export function addProfile(input: { name: string; age?: number }) {
  const s = getProfileState();
  const p: Profile = { id: crypto.randomUUID(), name: input.name.trim() || "New child", age: input.age, createdAt: new Date().toISOString() };
  setProfileState({ activeProfileId: p.id, profiles: [p, ...s.profiles].slice(0, 8) });
}

export function deleteProfile(id: string) {
  const s = getProfileState();
  if (s.profiles.length <= 1) return;
  const nextProfiles = s.profiles.filter((p) => p.id !== id);
  const nextActive = s.activeProfileId === id ? nextProfiles[0].id : s.activeProfileId;
  setProfileState({ activeProfileId: nextActive, profiles: nextProfiles });
}

export function updateProfile(id: string, patch: Partial<Pick<Profile, "name" | "age">>) {
  const s = getProfileState();
  setProfileState({
    ...s,
    profiles: s.profiles.map((p) => (p.id === id ? { ...p, ...patch, name: patch.name?.trim() || p.name } : p)),
  });
}

export function makeScopedKey(profileId: string, key: string) {
  return `km_${profileId}__${key}`;
}

