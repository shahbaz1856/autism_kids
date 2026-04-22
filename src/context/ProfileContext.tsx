import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import type { Profile } from "@/lib/profileStore";
import { addProfile, deleteProfile, getProfileState, setActiveProfileId, updateProfile } from "@/lib/profileStore";

type ProfileContextType = {
  profiles: Profile[];
  activeProfile: Profile;
  setActiveProfile: (id: string) => void;
  add: (input: { name: string; age?: number }) => void;
  remove: (id: string) => void;
  update: (id: string, patch: Partial<Pick<Profile, "name" | "age">>) => void;
  refresh: () => void;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function useProfiles() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfiles must be used within ProfileProvider");
  return ctx;
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => getProfileState());

  const refresh = () => setState(getProfileState());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "km_profiles_v1") refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo<ProfileContextType>(() => {
    const activeProfile = state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
    return {
      profiles: state.profiles,
      activeProfile,
      setActiveProfile: (id) => { setActiveProfileId(id); refresh(); },
      add: (input) => { addProfile(input); refresh(); },
      remove: (id) => { deleteProfile(id); refresh(); },
      update: (id, patch) => { updateProfile(id, patch); refresh(); },
      refresh,
    };
  }, [state]);

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

