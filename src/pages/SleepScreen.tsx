import { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Moon, CloudRain, Wind, Waves, Trees, Music, BookOpen, Clock, Plus, Star, Calendar, Heart, Pause, Play, Square, Headphones, Printer } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ScreenLayout from "@/components/ScreenLayout";
import { startSound, stopSound, stopAllSounds } from "@/lib/audioSynth";
import { useProfiles } from "@/context/ProfileContext";
import { makeScopedKey } from "@/lib/profileStore";
import { unlockBadge } from "@/lib/rewardsStore";
import { getAppSettings, triggerHapticTap } from "@/lib/appSettings";
import { useTranslation } from "@/hooks/useTranslation";

interface SoundOption {
  id: string;
  name: string;
  icon: typeof Moon;
}

const SLEEP_KEY = "sleep_log";
type Tab = "sounds" | "stories" | "log" | "routine";

const SleepScreen = () => {
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  const { activeProfile } = useProfiles();
  const [tab, setTab] = useState<Tab>("sounds");
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  const [entries, setEntries] = useState<any[]>([]);
  const [showAddLog, setShowAddLog] = useState(false);
  const [logBedtime, setLogBedtime] = useState("21:00");
  const [logWake, setLogWake] = useState("07:00");
  const [logQuality, setLogQuality] = useState(3);
  const [logNotes, setLogNotes] = useState("");

  const storyUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [storyAudioState, setStoryAudioState] = useState<"idle" | "speaking" | "paused">("idle");
  const [storyRate, setStoryRate] = useState(0.85);

  const sleepLogKey = useMemo(() => makeScopedKey(activeProfile.id, SLEEP_KEY), [activeProfile.id]);

  useEffect(() => {
    const saved = localStorage.getItem(sleepLogKey);
    if (saved) setEntries(JSON.parse(saved));
  }, [sleepLogKey]);

  useEffect(() => () => { stopAllSounds(); stopStoryAudio(); }, []);

  const sounds: SoundOption[] = [
    { id: "rain", name: t("sleep.sounds.items.rain"), icon: CloudRain },
    { id: "ocean", name: t("sleep.sounds.items.ocean"), icon: Waves },
    { id: "birds", name: t("sleep.sounds.items.birds"), icon: Trees },
    { id: "white", name: t("sleep.sounds.items.white"), icon: Wind },
    { id: "lullaby", name: t("sleep.sounds.items.lullaby"), icon: Music },
    { id: "heartbeat", name: t("sleep.sounds.items.heartbeat"), icon: Heart },
  ];

  const stories = t("sleep.stories.items") as any[];

  const playSound = (sound: SoundOption) => {
    const settings = getAppSettings();
    if (!settings.soundsEnabled) return;
    triggerHapticTap();
    stopAllSounds();
    if (activeSound === sound.id) { setActiveSound(null); return; }
    startSound(sound.id);
    setActiveSound(sound.id);
  };

  const stopActiveSound = () => { if (activeSound) stopSound(activeSound); setActiveSound(null); };

  const stopStoryAudio = () => {
    try { window.speechSynthesis?.cancel?.(); } catch {}
    storyUtteranceRef.current = null;
    setStoryAudioState("idle");
  };

  // Voice warming & listener
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    
    // Some browsers need an initial call to populate voices
    window.speechSynthesis.getVoices();
    
    const handleVoicesChanged = () => {
      window.speechSynthesis.getVoices();
    };
    
    window.speechSynthesis.addEventListener("voiceschanged", handleVoicesChanged);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", handleVoicesChanged);
  }, []);

  const startStoryAudio = (text: string) => {
    stopStoryAudio();
    const settings = getAppSettings();
    if (!settings.soundsEnabled) return;
    if (!("speechSynthesis" in window)) return;
    
    const u = new SpeechSynthesisUtterance(text);
    // Support multiple Urdu variations
    const isUrdu = language === "ur";
    u.lang = isUrdu ? "ur-PK" : "en-US";
    
    const voices = window.speechSynthesis.getVoices();
    const targetPrefix = isUrdu ? "ur" : "en";

    // 1. Try premium/natural voices first
    // 2. Try any voice matching the language prefix
    let bestVoice = voices.find(v => v.lang.toLowerCase().startsWith(targetPrefix) && 
      (v.name.includes("Natural") || v.name.includes("Google") || v.name.includes("Online")));
    
    if (!bestVoice) {
      bestVoice = voices.find(v => v.lang.toLowerCase().startsWith(targetPrefix));
    }
    
    if (bestVoice) {
      u.voice = bestVoice;
      // If voice lang is different from u.lang (e.g. ur-IN vs ur-PK), sync them
      u.lang = bestVoice.lang;
    }

    u.pitch = 0.95; 
    u.rate = storyRate;
    
    u.onstart = () => setStoryAudioState("speaking");
    u.onend = () => setStoryAudioState("idle");
    u.onerror = (e) => {
      console.error("SpeechSynthesis Error:", e);
      setStoryAudioState("idle");
    };

    storyUtteranceRef.current = u;
    window.speechSynthesis.speak(u);
  };



  const pauseStoryAudio = () => { try { window.speechSynthesis?.pause?.(); } catch {} setStoryAudioState("paused"); };
  const resumeStoryAudio = () => { try { window.speechSynthesis?.resume?.(); } catch {} setStoryAudioState("speaking"); };

  const saveLog = () => {
    const entry = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString(language === "ur" ? "ur-PK" : "en-US", { weekday: 'long', month: 'short', day: 'numeric' }),
      bedtime: logBedtime,
      wakeTime: logWake,
      quality: logQuality,
      notes: logNotes,
    };
    const updated = [entry, ...entries].slice(0, 30);
    setEntries(updated);
    localStorage.setItem(sleepLogKey, JSON.stringify(updated));
    setShowAddLog(false);
    setLogNotes("");
  };

  const avgQuality = entries.length > 0 ? (entries.reduce((s, e) => s + e.quality, 0) / entries.length).toFixed(1) : "—";

  const bedtimeSteps = t("sleep.routine.steps") as any[];
  const stepIcons = [Moon, Waves, Star, BookOpen, Music, Moon];

  const tabs: { key: Tab; label: string }[] = [
    { key: "sounds", label: t("sleep.tabs.sounds") },
    { key: "stories", label: t("sleep.tabs.stories") },
    { key: "log", label: t("sleep.tabs.log") },
    { key: "routine", label: t("sleep.tabs.routine") },
  ];

  return (
    <ScreenLayout>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 min-w-[40px] items-center justify-center rounded-2xl bg-card shadow-card hover:bg-secondary transition-colors">
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-black text-foreground tracking-tight">{t("sleep.title")}</h1>
          <p className="text-sm font-medium text-muted-foreground">{t("sleep.subtitle")}</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar scrollbar-hide">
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
        {tab === "sounds" && (
          <motion.div key="sounds" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            <Card className="border-0 shadow-card bg-primary/5 rounded-[2rem] overflow-hidden border border-primary/10">
              <CardContent className="p-4 flex items-center gap-3">
                <Headphones className="h-5 w-5 text-primary opacity-60" />
                <p className="text-xs font-bold text-primary/80">{t("sleep.sounds.subtitle")}</p>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 gap-3">
              {sounds.map((s) => (
                <motion.button
                  key={s.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => playSound(s)}
                  className={`flex items-center gap-4 rounded-[2rem] p-5 transition-all shadow-card border border-border/40 ${activeSound === s.id ? "gradient-primary text-primary-foreground border-transparent" : "bg-card text-foreground hover:shadow-card-hover"}`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${activeSound === s.id ? "bg-white/20" : "bg-primary/10"}`}>
                    <s.icon className={`h-6 w-6 ${activeSound === s.id ? "text-primary-foreground" : "text-primary"}`} />
                  </div>
                  <span className="text-base font-black tracking-tight">{s.name}</span>
                  {activeSound === s.id && (
                    <div className="ml-auto flex gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <motion.div key={i} animate={{ height: ["8px", "20px", "8px"] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }} className="w-1 rounded-full bg-primary-foreground" />
                      ))}
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
            
            {activeSound && (
              <Button onClick={stopActiveSound} variant="outline" className="w-full h-14 rounded-2xl font-black mt-2 bg-secondary/50 border-0 shadow-sm">
                <Square className="mr-2 h-4 w-4 fill-current" /> {t("sleep.sounds.btn_stop")}
              </Button>
            )}
          </motion.div>
        )}

        {tab === "stories" && (
          <motion.div key="stories" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
            {activeStoryIdx === null ? (
              <div className="grid grid-cols-1 gap-4">
                {stories.map((story, i) => (
                  <motion.button 
                    key={i} 
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveStoryIdx(i)} 
                    className="group relative overflow-hidden rounded-[2.5rem] bg-card p-6 shadow-card border border-border/40 text-left hover:shadow-card-hover transition-all"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex items-center gap-1.5 rounded-full bg-secondary/50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">
                           <Clock className="h-3.5 w-3.5" />
                           {t("sleep.stories.time_label").replace("{val}", "5")}
                        </div>
                      </div>
                      <h3 className="text-lg font-black text-foreground mb-2 group-hover:text-primary transition-colors">{story.title}</h3>
                      <p className="text-sm font-medium text-muted-foreground/60 line-clamp-2 leading-relaxed">{story.content}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <Card className="border-0 shadow-elevated rounded-[2.5rem] overflow-hidden bg-card">
                  <div className="gradient-primary p-8 text-primary-foreground">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                        <Moon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <h2 className="text-xl font-black tracking-tight">{stories[activeStoryIdx].title}</h2>
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      <Button
                        onClick={() => startStoryAudio(stories[activeStoryIdx].content)}
                        className="h-14 rounded-2xl bg-primary text-primary-foreground border-0 font-black gap-2 shadow-sm"
                        disabled={storyAudioState === "speaking"}
                      >
                        <Play className="h-5 w-5 fill-current" /> {t("sleep.stories.btn_listen")}
                      </Button>
                      
                      {storyAudioState === "paused" ? (
                        <Button onClick={resumeStoryAudio} variant="secondary" className="h-14 rounded-2xl font-bold bg-secondary/50 gap-2">
                          <Play className="h-5 w-5" /> {t("sleep.stories.btn_resume")}
                        </Button>
                      ) : (
                        <Button onClick={pauseStoryAudio} variant="secondary" className="h-14 rounded-2xl font-bold bg-secondary/50 gap-2" disabled={storyAudioState !== "speaking"}>
                          <Pause className="h-5 w-5" /> {t("sleep.stories.btn_pause")}
                        </Button>
                      )}
                      
                      <Button onClick={stopStoryAudio} variant="ghost" className="h-14 rounded-2xl font-bold gap-2 col-span-2 text-destructive hover:bg-destructive/5" disabled={storyAudioState === "idle"}>
                        <Square className="h-4 w-4 fill-current" /> {t("sleep.stories.btn_stop")}
                      </Button>
                    </div>

                    <div className="prose prose-sm max-w-none">
                      <p className="text-base font-bold text-foreground leading-relaxed whitespace-pre-line bg-secondary/20 p-6 rounded-3xl border border-border/40">
                        {stories[activeStoryIdx].content}
                      </p>
                    </div>
                    
                    <Button onClick={() => { stopStoryAudio(); setActiveStoryIdx(null); }} variant="outline" className="w-full h-14 rounded-2xl font-black mt-8 bg-secondary/30 border-0">
                      {t("sleep.stories.btn_back")}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}

        {tab === "log" && (
          <motion.div key="log" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-card rounded-[2rem] bg-primary/5 border border-primary/10">
                <CardContent className="p-5 text-center">
                  <Calendar className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-black text-foreground">{entries.length}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{t("sleep.log.summary.nights")}</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-card rounded-[2rem] bg-accent/5 border border-accent/10">
                <CardContent className="p-5 text-center">
                  <Star className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-black text-foreground">{avgQuality}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{t("sleep.log.summary.avg")}</p>
                </CardContent>
              </Card>
            </div>

            {showAddLog ? (
              <Card className="border border-primary/20 shadow-elevated rounded-[2.5rem] bg-card overflow-hidden">
                <CardContent className="p-7 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">{t("sleep.log.form.bedtime")}</label>
                      <Input type="time" value={logBedtime} onChange={(e) => setLogBedtime(e.target.value)} className="rounded-2xl h-12 font-bold border-none bg-secondary/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">{t("sleep.log.form.wake")}</label>
                      <Input type="time" value={logWake} onChange={(e) => setLogWake(e.target.value)} className="rounded-2xl h-12 font-bold border-none bg-secondary/50" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">{t("sleep.log.form.quality")}</label>
                     <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((v) => (
                          <button key={v} onClick={() => setLogQuality(v)} className={`flex-1 h-12 rounded-xl text-sm font-black transition-all shadow-sm ${logQuality === v ? "gradient-primary text-primary-foreground" : "bg-secondary/50 text-muted-foreground"}`}>
                            {v}★
                          </button>
                        ))}
                     </div>
                  </div>

                  <Input placeholder={t("sleep.log.form.notes")} value={logNotes} onChange={(e) => setLogNotes(e.target.value)} className="rounded-2xl h-12 font-bold border-none bg-secondary/50" />
                  
                  <div className="flex gap-3 pt-2">
                    <Button onClick={saveLog} className="flex-1 h-14 rounded-2xl gradient-primary text-primary-foreground border-0 font-black shadow-elevated">
                      {t("sleep.log.form.btn_save")}
                    </Button>
                    <Button onClick={() => setShowAddLog(false)} variant="secondary" className="px-6 h-14 rounded-2xl font-bold bg-secondary/50">
                      {t("sleep.log.form.btn_cancel")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Button onClick={() => setShowAddLog(true)} className="w-full h-16 rounded-[2rem] gradient-primary text-primary-foreground border-0 gap-3 text-base font-black shadow-elevated transition-transform active:scale-95">
                <Plus className="h-6 w-6 stroke-[3]" /> {t("sleep.log.form.btn_add")}
              </Button>
            )}

            <div className="space-y-3">
              {entries.slice(0, 10).map((entry) => (
                <Card key={entry.id} className="border border-border/40 shadow-card rounded-[2rem] transition-all hover:shadow-card-hover bg-card">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Moon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-bold text-foreground truncate">{entry.date}</p>
                      <div className="flex items-center gap-1.5 mt-0.5 text-xs font-bold text-muted-foreground/60">
                         <Clock className="h-3.5 w-3.5" />
                         <span>{entry.bedtime} → {entry.wakeTime}</span>
                         <span className="mx-1">•</span>
                         <span className="text-accent">{"★".repeat(entry.quality)}</span>
                      </div>
                    </div>
                    {entry.notes && (
                      <div className="h-8 w-8 rounded-full bg-secondary/50 flex items-center justify-center">
                         <Smile className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {tab === "routine" && (
          <motion.div key="routine" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-4">
            <Card className="border-0 shadow-card bg-accent/5 rounded-[2rem] overflow-hidden border border-accent/10 mb-2">
              <CardContent className="p-6">
                <h3 className="text-lg font-black text-foreground tracking-tight mb-1">{t("sleep.routine.title")}</h3>
                <p className="text-sm font-medium text-muted-foreground/80 leading-snug">{t("sleep.routine.subtitle")}</p>
              </CardContent>
            </Card>
            
            <div className="space-y-3 relative">
              <div className="absolute left-10 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />
              {bedtimeSteps.map((step, i) => {
                const Icon = stepIcons[i] || Moon;
                return (
                  <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                    <Card className="border border-border/40 shadow-card rounded-[2rem] bg-card overflow-hidden transition-all hover:shadow-card-hover group">
                      <CardContent className="p-5 flex items-center gap-5">
                        <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary shadow-sm text-primary-foreground group-hover:scale-110 transition-transform">
                          <Icon className="h-7 w-7" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-black uppercase tracking-widest text-primary/60 mb-0.5">{step.time}</p>
                          <p className="text-base font-bold text-foreground leading-tight">{step.activity}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenLayout>
  );
};

export default SleepScreen;
