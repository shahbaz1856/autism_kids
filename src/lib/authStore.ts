export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string; // ISO
};

type AuthState = {
  users: User[];
  currentUserId: string | null;
};

const KEY = "km_auth_v1";

function safeLoad(): AuthState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { users: [], currentUserId: null };
    const p = JSON.parse(raw) as AuthState;
    if (!p || typeof p !== "object" || !Array.isArray(p.users)) return { users: [], currentUserId: null };
    return { users: p.users, currentUserId: p.currentUserId ?? null };
  } catch {
    return { users: [], currentUserId: null };
  }
}

function save(state: AuthState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function getAuthState(): AuthState {
  return safeLoad();
}

export function setAuthState(next: AuthState) {
  save(next);
}

function hashPassword(input: string): string {
  // Simple hash (not for production servers). Enough for local-only app.
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) | 0;
  return `h${h >>> 0}`;
}

export function createUser(name: string, email: string, password: string): User {
  const state = safeLoad();
  const normEmail = email.trim().toLowerCase();
  if (state.users.some((u) => u.email === normEmail)) {
    throw new Error("Email already registered");
  }
  const user: User = {
    id: crypto.randomUUID(),
    name: name.trim() || "Parent",
    email: normEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  const next: AuthState = {
    users: [user, ...state.users],
    currentUserId: user.id,
  };
  save(next);
  return user;
}

export function verifyUser(email: string, password: string): User | null {
  const state = safeLoad();
  const normEmail = email.trim().toLowerCase();
  const u = state.users.find((x) => x.email === normEmail);
  if (!u) return null;
  if (u.passwordHash !== hashPassword(password)) return null;
  const next: AuthState = { ...state, currentUserId: u.id };
  save(next);
  return u;
}

export function signOutUser() {
  const state = safeLoad();
  save({ ...state, currentUserId: null });
}

export function getCurrentUser(): User | null {
  const state = safeLoad();
  if (!state.currentUserId) return null;
  return state.users.find((u) => u.id === state.currentUserId) ?? null;
}

