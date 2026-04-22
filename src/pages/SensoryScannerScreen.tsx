import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Eye, Volume2, Hand, Utensils, Sun, Wind, CheckCircle2, AlertTriangle, Home, Lightbulb, ChevronRight, RotateCcw, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ScreenLayout from "@/components/ScreenLayout";
import { useTranslation } from "@/hooks/useTranslation";

interface SensoryQuestion {
  id: string;
  category: string;
  icon: typeof Eye;
  question: string;
  options: { label: string; score: number }[];
}

interface SensoryProfile {
  visual: number;
  auditory: number;
  tactile: number;
  tasteSmell: number;
  environment: number;
  vestibular: number;
  overall: number;
}

const SensoryScannerScreen = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [profile, setProfile] = useState<SensoryProfile | null>(null);

  const sensoryQuestions: SensoryQuestion[] = useMemo(() => {
    const rawQs = t("sensory.questions") as any[];
    const icons = [Eye, Eye, Volume2, Volume2, Hand, Hand, Utensils, Utensils, Sun, Wind];
    const categories = ["Visual", "Visual", "Auditory", "Auditory", "Tactile", "Tactile", "Taste/Smell", "Taste/Smell", "Environment", "Vestibular"];

    return rawQs.map((q, i) => ({
      ...q,
      icon: icons[i] || Eye,
      category: categories[i] || "General",
      options: q.options.map((opt: string, idx: number) => ({ label: opt, score: idx }))
    }));
  }, [t]);

  const categoryMap: Record<string, keyof Omit<SensoryProfile, "overall">> = {
    Visual: "visual",
    Auditory: "auditory",
    Tactile: "tactile",
    "Taste/Smell": "tasteSmell",
    Environment: "environment",
    Vestibular: "vestibular",
  };

  const handleAnswer = (questionId: string, score: number) => {
    const updated = { ...answers, [questionId]: score };
    setAnswers(updated);

    if (currentQ < sensoryQuestions.length - 1) {
      setTimeout(() => setCurrentQ((p) => p + 1), 300);
    } else {
      generateProfile(updated);
    }
  };

  const generateProfile = (ans: Record<string, number>) => {
    const cats: Record<string, number[]> = {};
    sensoryQuestions.forEach((q) => {
      const key = categoryMap[q.category];
      if (!cats[key]) cats[key] = [];
      cats[key].push(ans[q.id] ?? 0);
    });

    const avg = (arr: number[]) => arr.reduce((s, v) => s + v, 0);
    const p: SensoryProfile = {
      visual: avg(cats.visual || []),
      auditory: avg(cats.auditory || []),
      tactile: avg(cats.tactile || []),
      tasteSmell: avg(cats.tasteSmell || []),
      environment: avg(cats.environment || []),
      vestibular: avg(cats.vestibular || []),
      overall: 0,
    };
    p.overall = p.visual + p.auditory + p.tactile + p.tasteSmell + p.environment + p.vestibular;

    localStorage.setItem("last_sensory_profile", JSON.stringify({ ...p, timestamp: new Date().toISOString() }));
    setProfile(p);
  };

  const getLevelLabel = (score: number, max: number) => {
    const pct = (score / max) * 100;
    if (pct <= 25) return { label: t("sensory.levels.low"), color: "text-[hsl(var(--severity-normal))]", bg: "bg-[hsl(var(--severity-normal))]/10" };
    if (pct <= 50) return { label: t("sensory.levels.mild"), color: "text-[hsl(var(--severity-mild))]", bg: "bg-[hsl(var(--severity-mild))]/10" };
    if (pct <= 75) return { label: t("sensory.levels.moderate"), color: "text-[hsl(var(--severity-moderate))]", bg: "bg-[hsl(var(--severity-moderate))]/10" };
    return { label: t("sensory.levels.severe"), color: "text-[hsl(var(--severity-severe))]", bg: "bg-[hsl(var(--severity-severe))]/10" };
  };

  const q = sensoryQuestions[currentQ];
  const progress = ((currentQ + (profile ? 1 : 0)) / sensoryQuestions.length) * 100;

  const profileEntries: { key: keyof Omit<SensoryProfile, "overall">; transKey: string; icon: typeof Eye; max: number }[] = [
    { key: "visual", transKey: "visual", icon: Eye, max: 6 },
    { key: "auditory", transKey: "auditory", icon: Volume2, max: 6 },
    { key: "tactile", transKey: "tactile", icon: Hand, max: 6 },
    { key: "tasteSmell", transKey: "taste_smell", icon: Utensils, max: 6 },
    { key: "environment", transKey: "environment", icon: Sun, max: 3 },
    { key: "vestibular", transKey: "vestibular", icon: Wind, max: 3 },
  ];

  return (
    <ScreenLayout>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 min-w-[40px] items-center justify-center rounded-2xl bg-card shadow-card hover:bg-secondary transition-colors">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-black text-foreground tracking-tight">{t("sensory.title")}</h1>
          <p className="text-sm font-medium text-muted-foreground">{t("sensory.subtitle")}</p>
        </div>
      </div>

      {!profile ? (
        <AnimatePresence mode="wait">
          <div className="mb-6">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-black uppercase tracking-widest text-primary/60">
                {t("sensory.progress").replace("{current}", (currentQ + 1).toString()).replace("{total}", sensoryQuestions.length.toString())}
              </span>
              <span className="text-sm font-black text-primary">{Math.round(progress)}%</span>
            </div>
            <div className="h-3 rounded-full bg-secondary/50 overflow-hidden shadow-inner">
              <motion.div className="h-full rounded-full gradient-primary shadow-elevated" animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease: "easeOut" }} />
            </div>
          </div>

          <motion.div key={q.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.3 }}>
            <Card className="mb-6 border-0 shadow-elevated rounded-[2.5rem] bg-card overflow-hidden">
               <div className="p-8 pb-4">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                      <q.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-muted-foreground/50">
                      {t(`sensory.categories.${categoryMap[q.category]}`)}
                    </span>
                  </div>
                  <h2 className="text-xl font-black text-foreground leading-tight tracking-tight mb-2">{q.question}</h2>
               </div>
               <CardContent className="p-6 pt-0 space-y-3">
                {q.options.map((opt) => (
                  <motion.button
                    key={opt.label}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(q.id, opt.score)}
                    className={`group w-full rounded-3xl p-5 text-left transition-all border-2 flex items-center justify-between ${
                      answers[q.id] === opt.score
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-transparent bg-secondary/30 text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <span className="text-base font-bold">{opt.label}</span>
                    <ChevronRight className={`h-5 w-5 transition-transform ${answers[q.id] === opt.score ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
                  </motion.button>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card className="border-0 shadow-elevated overflow-hidden rounded-[2.5rem]">
            <div className="gradient-primary p-8 text-primary-foreground relative overflow-hidden">
               <CheckCircle2 className="absolute -right-4 -bottom-4 h-32 w-32 opacity-10" />
               <div className="relative z-10 flex items-center gap-5">
                <div className="h-16 w-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                   <BarChart3 className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight">{t("sensory.profile_complete")}</h2>
                  <p className="text-sm font-medium opacity-90">
                    {t("sensory.overall_score")
                      .replace("{val}", profile.overall.toString())
                      .replace("{label}", getLevelLabel(profile.overall, 30).label)}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <h3 className="text-lg font-black text-foreground px-1 flex items-center gap-3">
             <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
             {t("sensory.breakdown_title")}
          </h3>

          <div className="grid grid-cols-1 gap-4 pb-8">
            {profileEntries.map((entry) => {
              const score = profile[entry.key];
              const level = getLevelLabel(score, entry.max);
              const pct = (score / entry.max) * 100;
              const advice = (t(`sensory.advice.${entry.transKey}`) as any);

              return (
                <Card key={entry.key} className="border-0 shadow-card rounded-[2.5rem] bg-card overflow-hidden transition-all hover:shadow-card-hover group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-secondary/50 rounded-xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                           <entry.icon className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-base font-black text-foreground">{t(`sensory.categories.${entry.transKey}`)}</span>
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${level.bg} ${level.color}`}>
                        {level.label}
                      </span>
                    </div>
                    
                    <div className="h-4 rounded-full bg-secondary/30 p-1 mb-6 shadow-inner">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} className="h-full rounded-full bg-primary/50" transition={{ delay: 0.5, duration: 1 }} />
                    </div>

                    {score >= 2 && advice && (
                      <div className="mt-4 space-y-6 pt-2">
                        <div className="bg-destructive/5 p-5 rounded-[1.5rem] border border-destructive/10">
                           <p className="text-xs font-black uppercase tracking-widest text-destructive mb-3 flex items-center gap-2">
                             <AlertTriangle className="h-3.5 w-3.5" /> {t("sensory.advice_titles.triggers")}
                           </p>
                           <ul className="space-y-2">
                            {(advice.triggers as string[]).map((txt) => (
                              <li key={txt} className="text-sm font-bold text-muted-foreground flex gap-2">
                                <span className="text-destructive opacity-40">•</span> {txt}
                              </li>
                            ))}
                           </ul>
                        </div>

                        <div className="bg-primary/5 p-5 rounded-[1.5rem] border border-primary/10">
                           <p className="text-xs font-black uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
                             <Home className="h-3.5 w-3.5" /> {t("sensory.advice_titles.tips")}
                           </p>
                           <ul className="space-y-2">
                            {(advice.tips as string[]).map((txt) => (
                              <li key={txt} className="text-sm font-bold text-muted-foreground flex gap-2">
                                <span className="text-primary opacity-40">•</span> {txt}
                              </li>
                            ))}
                           </ul>
                        </div>

                        <div className="bg-accent/5 p-5 rounded-[1.5rem] border border-accent/10">
                           <p className="text-xs font-black uppercase tracking-widest text-accent mb-3 flex items-center gap-2">
                             <Lightbulb className="h-3.5 w-3.5" /> {t("sensory.advice_titles.tools")}
                           </p>
                           <ul className="space-y-2">
                            {(advice.tools as string[]).map((txt) => (
                              <li key={txt} className="text-sm font-bold text-muted-foreground flex gap-2">
                                <span className="text-accent opacity-40">•</span> {txt}
                              </li>
                            ))}
                           </ul>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Button onClick={() => { setProfile(null); setAnswers({}); setCurrentQ(0); }} variant="outline" className="w-full h-14 rounded-2xl font-black gap-2 border-primary/20 text-primary hover:bg-primary/5 mb-8 transition-all active:scale-95">
            <RotateCcw className="h-5 w-5" /> {t("sensory.btn_retake")}
          </Button>
        </motion.div>
      )}
    </ScreenLayout>
  );
};

export default SensoryScannerScreen;
