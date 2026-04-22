import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { startSound, stopSound, stopAllSounds } from "@/lib/audioSynth";
import { ArrowLeft, Wind, Music, Heart, Volume2, VolumeX, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { triggerHapticTap } from "@/lib/appSettings";
import { useTranslation } from "@/hooks/useTranslation";
import { useSettings } from "@/context/SettingsContext";
import { toast } from "sonner";

type CalmPhase = "menu" | "breathing" | "calming-steps" | "sounds";

const BreathingExercise = ({ onBack }: { onBack: () => void }) => {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const startCycle = useCallback(() => {
    setPhase("inhale");
    setCount(4);
  }, []);

  useEffect(() => {
    startCycle();
    intervalRef.current = window.setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          setPhase((p) => {
            if (p === "inhale") return "hold";
            if (p === "hold") return "exhale";
            setCycles((cy) => cy + 1);
            return "inhale";
          });
          return 4;
        }
        return c - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startCycle]);

  const circleScale = phase === "inhale" ? 1.4 : phase === "exhale" ? 0.8 : 1.1;
  const phaseLabel = phase === "inhale" ? t("calm.breathing.inhale") : phase === "hold" ? t("calm.breathing.hold") : t("calm.breathing.exhale");
  const phaseColor = phase === "inhale" ? "text-primary" : phase === "hold" ? "text-accent" : "text-[hsl(270,55%,55%)]";

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center">
      <motion.div
        animate={{ scale: circleScale }}
        transition={{ duration: 3.5, ease: "easeInOut" }}
        className="mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-primary/10"
      >
        <motion.div
          animate={{ scale: circleScale * 0.7 }}
          transition={{ duration: 3.5, ease: "easeInOut" }}
          className="flex h-32 w-32 items-center justify-center rounded-full bg-primary/15"
        >
          <div className="text-center">
            <p className={`text-4xl font-bold ${phaseColor}`}>{count}</p>
            <p className={`text-sm font-medium ${phaseColor}`}>{phaseLabel}</p>
          </div>
        </motion.div>
      </motion.div>
      <p className="mb-2 text-xs text-muted-foreground">{t("calm.breathing.cycle").replace("{val}", (cycles + 1).toString())}</p>
      <p className="mb-6 text-sm text-muted-foreground text-center max-w-[250px] leading-relaxed">
        {t("calm.breathing.instruction")}
      </p>
      <Button onClick={onBack} variant="outline" className="rounded-2xl h-12 px-8 gap-2 border-2 shadow-sm font-bold">
        <ArrowLeft className="h-4 w-4" /> {t("common.back")}
      </Button>
    </div>
  );
};

const CalmingSteps = ({ onBack }: { onBack: () => void }) => {
  const { t, language } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  
  // Access translated items from the structure added to translations.ts
  const items = t("calm.steps.items") as any[];
  const emojis = ["🧘", "🛡️", "🔇", "💬", "🧸", "⏳", "🤗", "💧"];

  return (
    <div className="py-4">
      <button onClick={onBack} className="mb-6 flex items-center gap-2 text-sm text-primary font-bold">
        <ArrowLeft className="h-4 w-4" /> {t("common.back")}
      </button>
      <h2 className="mb-1 text-2xl font-bold text-foreground leading-tight">{t("calm.steps.guide_title")}</h2>
      <p className="mb-6 text-sm text-muted-foreground font-medium">{t("calm.steps.guide_subtitle")}</p>

      {/* Progress */}
      <div className="mb-6 flex gap-1.5">
        {items.map((_, i) => (
          <div key={i} className={`h-2 flex-1 rounded-full transition-all duration-300 ${i <= currentStep ? "gradient-primary shadow-sm" : "bg-secondary"}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="rounded-3xl bg-card p-8 shadow-card border border-border/40"
        >
          <div className="mb-6 text-center text-6xl drop-shadow-sm">{emojis[currentStep]}</div>
          <div className="mb-2 text-center text-[10px] font-black uppercase tracking-widest text-primary/60">
            {t("calm.steps.step_label").replace("{current}", (currentStep + 1).toString()).replace("{total}", items.length.toString())}
          </div>
          <h3 className="mb-3 text-center text-xl font-bold text-foreground leading-snug">{items[currentStep].title}</h3>
          <p className="text-center text-sm leading-relaxed text-muted-foreground font-medium">{items[currentStep].desc}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex gap-4">
        <Button
          onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
          variant="secondary"
          className="flex-1 h-14 rounded-2xl font-bold shadow-sm"
          disabled={currentStep === 0}
        >
          {t("common.prev") || "Previous"}
        </Button>
        <Button
          onClick={() => setCurrentStep((s) => Math.min(items.length - 1, s + 1))}
          className="flex-1 h-14 rounded-2xl gradient-primary text-primary-foreground border-0 font-bold shadow-elevated"
          disabled={currentStep === items.length - 1}
        >
          {t("common.next") || "Next"} <ChevronRight className="ml-1 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

const CalmSounds = ({ onBack }: { onBack: () => void }) => {
  const { t } = useTranslation();
  const { soundsEnabled } = useSettings();
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    return () => { stopAllSounds(); };
  }, []);

  const sounds = [
    { id: "rain", name: t("calm.sounds.items.rain"), emoji: "🌧️", color: "bg-primary/10" },
    { id: "ocean", name: t("calm.sounds.items.ocean"), emoji: "🌊", color: "bg-[hsl(200,60%,50%)]/10" },
    { id: "birds", name: t("calm.sounds.items.birds"), emoji: "🐦", color: "bg-[hsl(120,40%,50%)]/10" },
    { id: "lullaby", name: t("calm.sounds.items.lullaby"), emoji: "🎵", color: "bg-accent/10" },
    { id: "white", name: t("calm.sounds.items.white"), emoji: "☁️", color: "bg-secondary" },
    { id: "heartbeat", name: t("calm.sounds.items.heartbeat"), emoji: "💓", color: "bg-destructive/10" },
  ];

  const toggleSound = (id: string) => {
    if (!soundsEnabled) {
      toast(t("calm.sounds.disabled_msg"), { icon: <VolumeX className="h-4 w-4" /> });
      return;
    }
    triggerHapticTap();
    if (playing === id) {
      stopSound(id);
      setPlaying(null);
    } else {
      if (playing) stopSound(playing);
      startSound(id);
      setPlaying(id);
    }
  };

  return (
    <div className="py-4">
      <button onClick={() => { stopAllSounds(); onBack(); }} className="mb-6 flex items-center gap-2 text-sm text-primary font-bold">
        <ArrowLeft className="h-4 w-4" /> {t("common.back")}
      </button>
      <h2 className="mb-1 text-2xl font-bold text-foreground">{t("calm.sounds.title")}</h2>
      <p className="mb-6 text-sm text-muted-foreground font-medium">{t("calm.sounds.subtitle")}</p>

      <div className="grid grid-cols-2 gap-4">
        {sounds.map((sound) => (
          <motion.button
            key={sound.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => toggleSound(sound.id)}
            className={`flex flex-col items-center rounded-3xl p-6 transition-all border-2 ${
              playing === sound.id 
                ? "bg-primary/10 border-primary/40 shadow-inner" 
                : `${sound.color} border-transparent shadow-card`
            }`}
          >
            <span className="mb-3 text-4xl drop-shadow-sm">{sound.emoji}</span>
            <span className="text-sm font-bold text-foreground">{sound.name}</span>
            {playing === sound.id ? (
              <VolumeX className="mt-2 h-5 w-5 text-primary" />
            ) : (
              <Volume2 className="mt-2 h-5 w-5 text-muted-foreground/60" />
            )}
            {playing === sound.id && (
              <motion.div className="mt-2 flex gap-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {[0, 1, 2, 3].map(i => (
                  <motion.div
                    key={i}
                    className="w-1.5 rounded-full bg-primary"
                    animate={{ height: [4, 14, 6, 12, 4] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                  />
                ))}
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-secondary/50 p-5 border border-border/50">
        <p className="text-xs leading-relaxed text-muted-foreground font-medium italic">
          🎧 <strong>{t("common.tip") || "Tip"}:</strong> {t("calm.sounds.tip")}
        </p>
      </div>
    </div>
  );
};

const CalmModeScreen = ({ embedded = false }: { embedded?: boolean } = {}) => {
  const { t } = useTranslation();
  const [phase, setPhase] = useState<CalmPhase>("menu");

  const options = [
    { id: "breathing" as CalmPhase, title: t("calm.breathing.title"), description: t("calm.breathing.desc"), icon: Wind, color: "text-primary", bg: "bg-primary/10" },
    { id: "calming-steps" as CalmPhase, title: t("calm.steps.title"), description: t("calm.steps.desc"), icon: Heart, color: "text-destructive", bg: "bg-destructive/10" },
    { id: "sounds" as CalmPhase, title: t("calm.sounds.title"), description: t("calm.sounds.desc"), icon: Music, color: "text-accent", bg: "bg-accent/10" },
  ];

  if (embedded) {
    return (
      <AnimatePresence mode="wait">
        {phase === "menu" ? (
          <motion.div key="menu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="space-y-3">
              {options.map((opt, i) => (
                <motion.button
                  key={opt.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPhase(opt.id)}
                  className="flex w-full items-center gap-4 rounded-2xl border border-border/40 bg-card p-4 text-left shadow-card transition-all hover:shadow-card-hover"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${opt.bg}`}>
                    <opt.icon className={`h-6 w-6 ${opt.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-foreground">{opt.title}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{opt.description}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/40" />
                </motion.button>
              ))}
            </div>
            <p className="mt-6 px-2 text-center text-[11px] italic leading-relaxed text-muted-foreground">
              {t("calm.tip_footer")}
            </p>
          </motion.div>
        ) : phase === "breathing" ? (
          <motion.div key="breathing" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <BreathingExercise onBack={() => setPhase("menu")} />
          </motion.div>
        ) : phase === "calming-steps" ? (
          <motion.div key="steps" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <CalmingSteps onBack={() => setPhase("menu")} />
          </motion.div>
        ) : (
          <motion.div key="sounds" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <CalmSounds onBack={() => setPhase("menu")} />
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      <div className="mx-auto max-w-lg px-6 py-8 pb-32">
        <AnimatePresence mode="wait">
          {phase === "menu" ? (
            <motion.div key="menu" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="mb-10 text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.05 }}
                  className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 shadow-elevated"
                >
                  <Heart className="h-12 w-12 text-primary" />
                </motion.div>
                <h1 className="mb-1 text-3xl font-black text-foreground tracking-tight">🚨 {t("calm.title")}</h1>
                <p className="text-base font-bold text-primary mt-2 flex items-center justify-center gap-2">
                   {t("calm.quote")}
                </p>
              </div>

              <div className="space-y-4">
                {options.map((opt, i) => (
                  <motion.button
                    key={opt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPhase(opt.id)}
                    className="flex w-full items-center gap-5 rounded-[2rem] bg-card p-6 shadow-card hover:shadow-card-hover border border-border/40 text-left transition-all"
                  >
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${opt.bg} shadow-inner`}>
                      <opt.icon className={`h-7 w-7 ${opt.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-extrabold text-foreground">{opt.title}</h3>
                      <p className="text-xs font-medium text-muted-foreground mt-0.5">{opt.description}</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground/30" />
                  </motion.button>
                ))}
              </div>

              <div className="mt-10 rounded-2xl bg-primary/5 p-6 text-center border border-primary/10">
                <p className="text-xs leading-relaxed text-muted-foreground font-bold italic px-4">
                  {t("calm.tip_footer")}
                </p>
              </div>
            </motion.div>
          ) : phase === "breathing" ? (
            <motion.div key="breathing" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <BreathingExercise onBack={() => setPhase("menu")} />
            </motion.div>
          ) : phase === "calming-steps" ? (
            <motion.div key="steps" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <CalmingSteps onBack={() => setPhase("menu")} />
            </motion.div>
          ) : (
            <motion.div key="sounds" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <CalmSounds onBack={() => setPhase("menu")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CalmModeScreen;
