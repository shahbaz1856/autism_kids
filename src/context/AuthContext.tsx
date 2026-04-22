import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import type { User } from "@/lib/authStore";
import { createUser, getCurrentUser, signOutUser, verifyUser } from "@/lib/authStore";

type AuthContextType = {
  user: User | null;
  initializing: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    try {
      const u = getCurrentUser();
      setUser(u);
    } finally {
      setInitializing(false);
    }
  }, []);

  const value: AuthContextType = {
    user,
    initializing,
    async signIn(email, password) {
      try {
        const u = verifyUser(email, password);
        if (!u) return { ok: false, error: "Invalid email or password" };
        setUser(u);
        return { ok: true };
      } catch (e) {
        return { ok: false, error: (e as Error).message };
      }
    },
    async signUp(name, email, password) {
      try {
        const u = createUser(name, email, password);
        setUser(u);
        return { ok: true };
      } catch (e) {
        return { ok: false, error: (e as Error).message };
      }
    },
    signOut() {
      signOutUser();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

