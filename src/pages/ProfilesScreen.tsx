import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User, Users, Trash2, Download, Upload, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useProfiles } from "@/context/ProfileContext";

const ProfilesScreen = () => {
  const navigate = useNavigate();
  const { profiles, activeProfile, setActiveProfile, add, remove, update } = useProfiles();
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState<string>("");

  const canDelete = useMemo(() => profiles.length > 1, [profiles.length]);

  return (
    <ScreenLayout>
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-card shadow-card">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-foreground">Profiles</h1>
          <p className="text-xs text-muted-foreground">Separate progress for each child</p>
        </div>
        <button onClick={() => navigate("/backup")} className="flex h-9 w-9 items-center justify-center rounded-xl bg-card shadow-card">
          <Shield className="h-4 w-4 text-primary" />
        </button>
      </div>

      <Card className="border-0 shadow-card mb-4">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Active: {activeProfile.name}</p>
          </div>
          <p className="text-xs text-muted-foreground">Games, sleep log, schedule, rewards and reminders are saved per profile.</p>
        </CardContent>
      </Card>

      <div className="space-y-2 mb-4">
        {profiles.map((p, i) => {
          const isActive = p.id === activeProfile.id;
          return (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <div className={`flex items-center gap-3 rounded-xl p-3 shadow-card ${isActive ? "gradient-primary text-primary-foreground" : "bg-card text-foreground"}`}>
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${isActive ? "bg-primary-foreground/15" : "bg-primary/10"}`}>
                  <User className={`h-4 w-4 ${isActive ? "text-primary-foreground" : "text-primary"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <Input
                    value={p.name}
                    onChange={(e) => update(p.id, { name: e.target.value })}
                    className={`h-9 rounded-lg ${isActive ? "bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/60" : "bg-secondary/40"}`}
                  />
                  <div className={`mt-1 text-[11px] ${isActive ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                    {typeof p.age === "number" ? `Age: ${p.age}` : "Age: not set"}
                  </div>
                </div>
                {!isActive && (
                  <Button onClick={() => setActiveProfile(p.id)} variant="outline" className={`rounded-xl ${isActive ? "border-white/30 text-primary-foreground" : ""}`}>
                    Use
                  </Button>
                )}
                <button
                  disabled={!canDelete}
                  onClick={() => remove(p.id)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${canDelete ? (isActive ? "bg-primary-foreground/15" : "bg-secondary") : "opacity-40 bg-secondary"}`}
                  title={canDelete ? "Delete profile" : "Keep at least 1 profile"}
                >
                  <Trash2 className={`h-4 w-4 ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <Card className="border-0 shadow-card">
        <CardContent className="p-4 space-y-3">
          <p className="text-sm font-semibold text-foreground">Add new profile</p>
          <div className="grid grid-cols-2 gap-2">
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Name" className="rounded-xl" />
            <Input value={newAge} onChange={(e) => setNewAge(e.target.value)} placeholder="Age (optional)" inputMode="numeric" className="rounded-xl" />
          </div>
          <Button
            onClick={() => {
              const age = newAge.trim() === "" ? undefined : Number(newAge);
              add({ name: newName || "New child", age: Number.isFinite(age) ? age : undefined });
              setNewName("");
              setNewAge("");
            }}
            className="w-full rounded-xl gradient-primary text-primary-foreground border-0"
          >
            Add Profile
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={() => navigate("/backup")} variant="outline" className="rounded-xl gap-2">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button onClick={() => navigate("/backup")} variant="outline" className="rounded-xl gap-2">
              <Upload className="h-4 w-4" /> Import
            </Button>
          </div>
        </CardContent>
      </Card>
    </ScreenLayout>
  );
};

export default ProfilesScreen;

