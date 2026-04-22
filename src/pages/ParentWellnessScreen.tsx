import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Heart, Wind, Brain, Smile, Frown, Meh, Sun, Quote, Flame, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ScreenLayout from "@/components/ScreenLayout";
import { useTranslation } from "@/hooks/useTranslation";

// --- Breathing Exercise Constants ---
const INHALE = 4, HOLD = 4, EXHALE = 6;

type Tab = "wellness" | "burnout" | "breathing" | "affirmations";

const ParentWellnessScreen = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("wellness");

  // Burnout state
  const [bqIndex, setBqIndex] = useState(0);
  const [bAnswers, setBAnswers] = useState<number[]>([]);
  const [burnoutResult, setBurnoutResult] = useState<number | null>(null);

  // Breathing state
  const [breathActive, setBreathActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [breathCount, setBreathCount] = useState(INHALE);
  const [breathCycles, setBreathCycles] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  // Translations
  const burnoutQuestions = t("wellness.burnout.questions") as string[];
  const quotes = t("wellness.quotes") as any[];
  const selfCareTips = t("wellness.tips") as string[];

  // Quote of the day
  const todayQuote = quotes[new Date().getDate() % quotes.length];

  // Streak
  const [streak, setStreak] = useState(0);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("parent_wellness") || "{}");
    const today = new Date().toDateString();
    if (data.lastVisit !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const newStreak = data.lastVisit === yesterday ? (data.streak || 0) + 1 : 1;
      localStorage.setItem("parent_wellness", JSON.stringify({ lastVisit: today, streak: newStreak }));
      setStreak(newStreak);
    } else {
      setStreak(data.streak || 1);
    }
  }, []);

  // Burnout handlers
  const answerBurnout = (score: number) => {
    const updated = [...bAnswers, score];
    setBAnswers(updated);
    if (bqIndex < burnoutQuestions.length - 1) {
      setBqIndex((p) => p + 1);
    } else {
      const total = updated.reduce((s, v) => s + v, 0);
      const pct = Math.round((total / (burnoutQuestions.length * 4)) * 100);
      setBurnoutResult(pct);
    }
  };

  // Breathing
  useEffect(() => {
    if (!breathActive) return;
    timerRef.current = setInterval(() => {
      setBreathCount((prev) => {
        if (prev <= 1) {
          setBreathPhase((p) => {
            if (p === "inhale") return "hold";
            if (p === "hold") return "exhale";
            setBreathCycles((c) => c + 1);
            return "inhale";
          });
          return breathPhase === "inhale" ? HOLD : breathPhase === "hold" ? EXHALE : INHALE;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [breathActive, breathPhase]);

  const startBreathing = () => { setBreathActive(true); setBreathPhase("inhale"); setBreathCount(INHALE); setBreathCycles(0); };
  const stopBreathing = () => { setBreathActive(false); clearInterval(timerRef.current); };

  const burnoutLevel = burnoutResult !== null
    ? burnoutResult <= 25 ? { ...t("wellness.burnout.results.low"), icon: Smile, color: "text-[hsl(var(--severity-normal))]" }
    : burnoutResult <= 50 ? { ...t("wellness.burnout.results.mild"), icon: Meh, color: "text-[hsl(var(--severity-mild))]" }
    : burnoutResult <= 75 ? { ...t("wellness.burnout.results.moderate"), icon: Frown, color: "text-[hsl(var(--severity-moderate))]" }
    : { ...t("wellness.burnout.results.severe"), icon: Frown, color: "text-[hsl(var(--severity-severe))]" }
    : null;

  const tabs: { key: Tab; label: string }[] = [
    { key: "wellness", label: t("wellness.tabs.home") },
    { key: "burnout", label: t("wellness.tabs.checkin") },
    { key: "breathing", label: t("wellness.tabs.breathe") },
    { key: "affirmations", label: t("wellness.tabs.inspire") },
  ];

  return (
    <ScreenLayout>
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 min-w-[40px] items-center justify-center rounded-2xl bg-card shadow-card hover:bg-secondary transition-colors">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight">{t("wellness.title")}</h1>
          <p className="text-sm font-medium text-muted-foreground">{t("wellness.subtitle")}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
        {tabs.map((tabItem) => (
          <button 
            key={tabItem.key} 
            onClick={() => setTab(tabItem.key)} 
            className={`rounded-2xl px-5 py-2.5 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all shadow-sm ${
              tab === tabItem.key 
                ? "gradient-primary text-primary-foreground shadow-elevated" 
                : "bg-card text-muted-foreground border border-border/40 hover:bg-secondary"
            }`}
          >
            {tabItem.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "wellness" && (
          <motion.div key="wellness" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {/* Streak */}
            <Card className="border-0 shadow-card rounded-[2rem] bg-accent/5 border border-accent/10 overflow-hidden">
              <CardContent className="p-5 flex items-center gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20 shadow-inner">
                  <Flame className="h-7 w-7 text-accent" />
                </div>
                <div>
                  <p className="text-lg font-black text-foreground">{t("wellness.streak").replace("{val}", streak.toString())}</p>
                  <p className="text-xs font-medium text-muted-foreground/80">{t("wellness.streak_sub")}</p>
                </div>
              </CardContent>
            </Card>

            {/* Daily Quote */}
            <Card className="border-0 shadow-card rounded-[2rem] bg-primary/5 border border-primary/10 p-1">
              <CardContent className="p-6">
                <Quote className="h-6 w-6 text-primary mb-3 opacity-50" />
                <p className="text-base italic font-bold text-foreground leading-relaxed">"{todayQuote.text}"</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="h-px w-6 bg-primary/30" />
                  <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{todayQuote.author}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setTab("burnout")} 
                className="rounded-[2rem] bg-card p-5 shadow-card text-left transition-all border border-border/40 hover:shadow-card-hover hover:border-primary/20"
              >
                <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center mb-3">
                   <Brain className="h-5 w-5 text-orange-500" />
                </div>
                <p className="text-sm font-black text-foreground mb-0.5">{t("wellness.burnout_check")}</p>
                <p className="text-[10px] font-medium text-muted-foreground leading-tight">{t("wellness.burnout_sub")}</p>
              </button>
              <button 
                onClick={() => setTab("breathing")} 
                className="rounded-[2rem] bg-card p-5 shadow-card text-left transition-all border border-border/40 hover:shadow-card-hover hover:border-primary/20"
              >
                <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center mb-3">
                   <Wind className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-sm font-black text-foreground mb-0.5">{t("wellness.breathing")}</p>
                <p className="text-[10px] font-medium text-muted-foreground leading-tight">{t("wellness.breathing_sub")}</p>
              </button>
            </div>

            {/* Self-care tips */}
            <Card className="border-0 shadow-card rounded-[2rem] border border-border/40">
              <CardHeader className="p-6 pb-2">
                <CardTitle className="text-base font-black flex items-center gap-2 uppercase tracking-tight">
                  <Heart className="h-5 w-5 text-destructive" /> {t("wellness.tips_title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-2 space-y-4">
                {selfCareTips.map((tip) => (
                  <div key={tip} className="flex items-start gap-4 group">
                    <div className="mt-1 h-5 w-5 shrink-0 rounded-full bg-accent/10 flex items-center justify-center transition-colors group-hover:bg-accent/20">
                      <Sun className="h-3 w-3 text-accent" />
                    </div>
                    <p className="text-sm font-bold text-muted-foreground leading-snug group-hover:text-foreground transition-colors">{tip}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {tab === "burnout" && (
          <motion.div key="burnout" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            {burnoutResult === null ? (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 mb-2">
                    <span>{t("questionnaire.progress").replace("{current}", (bqIndex + 1).toString()).replace("{total}", burnoutQuestions.length.toString())}</span>
                    <span className="text-primary">{Math.round(((bqIndex) / burnoutQuestions.length) * 100)}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-secondary overflow-hidden shadow-inner">
                    <motion.div className="h-full rounded-full gradient-primary shadow-sm" animate={{ width: `${(bqIndex / burnoutQuestions.length) * 100}%` }} />
                  </div>
                </div>

                <Card className="border border-border/40 shadow-card rounded-[2.5rem] overflow-hidden bg-card">
                  <CardContent className="p-8">
                    <div className="h-14 w-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                      <Brain className="h-7 w-7 text-primary" />
                    </div>
                    <h2 className="text-xl font-black text-foreground mb-8 leading-snug">{burnoutQuestions[bqIndex]}</h2>
                    <div className="space-y-3">
                      {[t("wellness.burnout.never"), t("wellness.burnout.rarely"), t("wellness.burnout.sometimes"), t("wellness.burnout.often"), t("wellness.burnout.always")].map((label, i) => (
                        <motion.button 
                          key={label} 
                          whileTap={{ scale: 0.98 }}
                          onClick={() => answerBurnout(i)} 
                          className="w-full text-center rounded-[1.5rem] border border-border/60 bg-secondary/30 p-4 text-base font-bold text-foreground hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-all shadow-sm"
                        >
                          {label}
                        </motion.button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="space-y-4">
                <Card className="border-0 shadow-elevated rounded-[2rem] overflow-hidden">
                  <div className="gradient-primary p-8 flex items-center gap-5">
                    <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      {burnoutLevel && <burnoutLevel.icon className="h-10 w-10 text-primary-foreground" />}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-primary-foreground tracking-tight">{burnoutLevel?.label}</h2>
                      <p className="text-sm font-black text-primary-foreground/80 opacity-80 uppercase tracking-widest mt-1">Score: {burnoutResult}%</p>
                    </div>
                  </div>
                </Card>
                <Card className="border border-border/40 shadow-card rounded-[2rem] bg-card p-2">
                  <CardContent className="p-6">
                    <p className="text-base font-bold text-foreground leading-relaxed text-center">{burnoutLevel?.advice}</p>
                  </CardContent>
                </Card>
                <Button 
                  onClick={() => { setBurnoutResult(null); setBAnswers([]); setBqIndex(0); }} 
                  className="w-full h-14 rounded-2xl gradient-primary border-0 font-black text-base shadow-elevated transition-transform active:scale-95"
                >
                  <RotateCcw className="mr-2 h-5 w-5" /> {t("wellness.burnout.btn_retake")}
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {tab === "breathing" && (
          <motion.div key="breathing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-10">
            <div className="relative flex items-center justify-center my-12">
              <motion.div
                animate={breathActive ? {
                  scale: breathPhase === "inhale" ? [1, 1.45] : breathPhase === "hold" ? 1.45 : [1.45, 1],
                } : { scale: 1 }}
                transition={{ duration: breathPhase === "inhale" ? INHALE : breathPhase === "hold" ? HOLD : EXHALE, ease: "easeInOut" }}
                className="h-56 w-56 rounded-full bg-primary/10 flex items-center justify-center shadow-inner"
              >
                <motion.div 
                   animate={breathActive ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
                   transition={{ duration: 2, repeat: Infinity }}
                   className="h-32 w-32 rounded-full gradient-primary shadow-elevated flex items-center justify-center"
                >
                  <span className="text-5xl font-black text-primary-foreground drop-shadow-sm">{breathActive ? breathCount : "▶"}</span>
                </motion.div>
              </motion.div>
            </div>
            
            <div className="text-center mb-8">
               <h2 className="text-3xl font-black text-foreground uppercase tracking-tight mb-1">
                 {breathActive ? (breathPhase === "inhale" ? t("calm.breathing.inhale") : breathPhase === "hold" ? t("calm.breathing.hold") : t("calm.breathing.exhale")) : "Ready?"}
               </h2>
               <p className="text-sm font-bold text-muted-foreground/60">{breathActive ? t("calm.breathing.cycle").replace("{val}", (breathCycles + 1).toString()) : "4-4-6 breathing technique"}</p>
            </div>

            <Button onClick={breathActive ? stopBreathing : startBreathing} className="h-16 px-12 rounded-full gradient-primary text-primary-foreground border-0 font-black text-lg shadow-elevated transition-all active:scale-95">
              {breathActive ? "Stop" : "Start Breathing"}
            </Button>
          </motion.div>
        )}

        {tab === "affirmations" && (
          <motion.div key="affirmations" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-4">
            {quotes.map((q, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <Card className="border border-border/40 shadow-card rounded-[2rem] bg-card overflow-hidden group-hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-6">
                    <Quote className="h-5 w-5 text-primary mb-2 opacity-30 group-hover:opacity-100 transition-opacity" />
                    <p className="text-base italic font-bold text-foreground leading-relaxed group-hover:text-primary transition-colors">"{q.text}"</p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="h-px w-4 bg-muted-foreground/20" />
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">{q.author}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenLayout>
  );
};

export default ParentWellnessScreen;
