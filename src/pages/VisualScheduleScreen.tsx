import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Plus, Trash2, LayoutList, MoreVertical, Sparkles, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useProfiles } from "@/context/ProfileContext";
import { makeScopedKey } from "@/lib/profileStore";
import { unlockBadge } from "@/lib/rewardsStore";
import { useTranslation } from "@/hooks/useTranslation";

type ScheduleItem = {
  id: string;
  emoji: string;
  title: string;
  done: boolean;
};

const KEY = "visual_schedule_v1";

const VisualScheduleScreen = ({ embedded = false }: { embedded?: boolean } = {}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { activeProfile } = useProfiles();
  const Wrapper = ({ children }: { children: import("react").ReactNode }) =>
    embedded ? <>{children}</> : <ScreenLayout>{children}</ScreenLayout>;
  if (!activeProfile) {
    return (
      <Wrapper>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertCircle className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <h2 className="mb-1 text-lg font-bold text-foreground">No Profile Selected</h2>
          <p className="mb-6 text-sm text-muted-foreground">Please select or create a profile to view the schedule.</p>
          <Button onClick={() => navigate("/profiles")} className="rounded-xl px-6 py-3 gradient-primary text-white font-semibold shadow-elevated">
            Go to Profiles
          </Button>
        </div>
      </Wrapper>
    );
  }

  const storageKey = useMemo(() => makeScopedKey(activeProfile.id, KEY), [activeProfile.id]);

  const defaults: ScheduleItem[] = useMemo(() => [
    { id: "brush", emoji: "🪥", title: t("schedule.defaults.brush"), done: false },
    { id: "pjs", emoji: "🧸", title: t("schedule.defaults.pjs"), done: false },
    { id: "story", emoji: "📖", title: t("schedule.defaults.story"), done: false },
    { id: "sleep", emoji: "🌙", title: t("schedule.defaults.sleep"), done: false },
  ], [t]);


  const [items, setItems] = useState<ScheduleItem[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : defaults;
    } catch {
      return defaults;
    }
  });

  const [newEmoji, setNewEmoji] = useState("✅");
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      setItems(defaults);
    } else {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      } catch {}
    }
  }, [storageKey, defaults]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [storageKey, items]);

  const toggle = (id: string) => {
    setItems((prev) => {
      const next = prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it));
      const changed = next.find((it) => it.id === id);
      if (changed?.done) unlockBadge(activeProfile.id, "schedule_first");
      return next;
    });
  };

  const reset = () => setItems((prev) => prev.map((it) => ({ ...it, done: false })));

  return (
    <Wrapper>
      {!embedded && (
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => navigate(-1)} 
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-card shadow-card hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-black text-foreground tracking-tight">{t("schedule.title")}</h1>
            <p className="text-xs font-bold text-muted-foreground">
              {t("schedule.subtitle", { name: activeProfile.name })}
            </p>
          </div>
          <button 
            onClick={reset} 
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-card shadow-card hover:scale-105 active:scale-95 transition-all"
          >
            <CheckCircle2 className="h-5 w-5 text-primary" />
          </button>
        </div>
      )}
      {embedded && (
        <div className="mb-3 flex justify-end">
          <button onClick={reset} className="flex h-9 items-center gap-1.5 rounded-xl bg-card px-3 shadow-card text-xs font-bold text-primary">
            <CheckCircle2 className="h-4 w-4" /> Reset
          </button>
        </div>
      )}

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 rounded-[2rem] bg-gradient-to-br from-primary/10 to-accent/5 p-6 border border-white/40 shadow-card"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/50 shadow-sm">
            <LayoutList className="h-4.5 w-4.5 text-primary" />
          </div>
          <p className="text-base font-black text-foreground tracking-tight">{t("schedule.card_title")}</p>
        </div>
        <p className="text-xs font-bold text-muted-foreground leading-relaxed">
          {t("schedule.card_desc")}
        </p>
      </motion.div>

      <div className="space-y-3 mb-8">
        <AnimatePresence mode="popLayout">
          {items.map((it, idx) => (
            <motion.button
              layout
              key={it.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => toggle(it.id)}
              className={`group w-full flex items-center gap-4 rounded-[1.5rem] p-4 transition-all border-2 ${
                it.done 
                  ? "bg-primary/5 border-primary/20 shadow-none scale-[0.98]" 
                  : "bg-card border-transparent shadow-card hover:shadow-card-hover hover:scale-[1.01]"
              }`}
            >
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-sm transition-transform ${it.done ? "grayscale-[0.5] scale-90" : "group-hover:scale-110"}`}>
                {it.emoji}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className={`text-base font-black tracking-tight leading-tight mb-0.5 ${it.done ? "text-muted-foreground line-through decoration-primary/30" : "text-foreground"}`}>
                  {it.title}
                </p>
                <div className="flex items-center gap-1.5">
                   {it.done ? (
                     <>
                        <CheckCircle2 className="h-3 w-3 text-primary" />
                        <span className="text-[10px] font-black uppercase tracking-wider text-primary">{t("schedule.status_done")}</span>
                     </>
                   ) : (
                     <>
                        <div className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{t("schedule.status_pending")}</span>
                     </>
                   )}
                </div>
              </div>
              <div className={`h-8 w-8 flex items-center justify-center rounded-full transition-colors ${it.done ? "bg-primary text-white" : "bg-secondary/50 text-muted-foreground"}`}>
                {it.done ? <CheckCircle2 className="h-5 w-5" /> : <MoreVertical className="h-4 w-4" />}
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <motion.div 
        layout
        className="rounded-[2.5rem] bg-card p-6 shadow-card border border-transparent hover:border-primary/10 transition-all mb-8"
      >
        <div className="flex items-center gap-3 mb-5">
           <div className="h-9 w-9 rounded-xl bg-accent/10 flex items-center justify-center">
              <Plus className="h-5 w-5 text-accent" />
           </div>
           <p className="text-lg font-black text-foreground tracking-tight">{t("schedule.add_step")}</p>
        </div>
        
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="w-20">
              <Input 
                value={newEmoji} 
                onChange={(e) => setNewEmoji(e.target.value)} 
                className="h-14 rounded-2xl text-2xl text-center bg-secondary/30 border-0 focus:ring-2 ring-primary/20" 
              />
            </div>
            <div className="flex-1">
              <Input 
                value={newTitle} 
                onChange={(e) => setNewTitle(e.target.value)} 
                placeholder={t("schedule.placeholder_title")}
                className="h-14 rounded-2xl font-bold bg-secondary/30 border-0 focus:ring-2 ring-primary/20 sm:text-base placeholder:text-muted-foreground/50" 
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => {
                const t = newTitle.trim();
                if (!t) return;
                setItems((prev) => [{ id: crypto.randomUUID(), emoji: newEmoji.trim() || "✅", title: t, done: false }, ...prev].slice(0, 20));
                setNewTitle("");
              }}
              className="h-14 rounded-[1.25rem] gradient-primary text-primary-foreground font-black text-base border-0 shadow-lg shadow-primary/20 gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Plus className="h-5 w-5" strokeWidth={3} /> {t("schedule.btn_add")}
            </Button>
            <Button
              onClick={() => setItems(defaults)}
              variant="outline"
              className="h-14 rounded-[1.25rem] font-black text-base border-2 border-secondary bg-transparent hover:bg-secondary gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Trash2 className="h-5 w-5" /> {t("schedule.btn_reset")}
            </Button>
          </div>
        </div>
      </motion.div>
      
      <div className="flex justify-center pb-8">
         <div className="flex items-center gap-2 px-6 py-2 rounded-full bg-secondary/30 text-muted-foreground/60">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="text-[10px] font-black uppercase tracking-widest italic text-center">Helping {activeProfile.name} thrive one step at a time</span>
         </div>
      </div>
    </Wrapper>
  );
};

export default VisualScheduleScreen;
