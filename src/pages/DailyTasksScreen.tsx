import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, RotateCcw, Sparkles, Calendar, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import { useTranslation } from "@/hooks/useTranslation";

interface DailyTask {
  id: string;
  category: string;
  emoji: string;
}

const allTasks: DailyTask[] = [
  { id: "eye1", category: "social", emoji: "👀" },
  { id: "eye2", category: "social", emoji: "📢" },
  { id: "visual1", category: "communication", emoji: "🃏" },
  { id: "visual2", category: "communication", emoji: "👆" },
  { id: "reward1", category: "behavior", emoji: "⭐" },
  { id: "reward2", category: "behavior", emoji: "🧘" },
  { id: "routine1", category: "routine", emoji: "🌙" },
  { id: "routine2", category: "routine", emoji: "⏰" },
  { id: "sensory1", category: "sensory", emoji: "🎨" },
  { id: "sensory2", category: "sensory", emoji: "🤫" },
  { id: "play1", category: "play", emoji: "🧸" },
  { id: "play2", category: "play", emoji: "🎲" },
  { id: "speech1", category: "speech", emoji: "📖" },
  { id: "speech2", category: "speech", emoji: "🎵" },
  { id: "motor1", category: "motor", emoji: "🤸" },
  { id: "social1", category: "social", emoji: "👋" },
  { id: "self1", category: "self_care", emoji: "☕" },
  { id: "self2", category: "self_care", emoji: "📝" },
];

const STORAGE_KEY = "asd_daily_tasks";
const STREAK_KEY = "asd_daily_streak";

interface DailyState {
  date: string;
  taskIds: string[];
  completed: string[];
}

const getTodayStr = () => new Date().toISOString().split("T")[0];

const getStreak = (): number => {
  try {
    return parseInt(localStorage.getItem(STREAK_KEY) || "0", 10);
  } catch { return 0; }
};

const getDailyState = (): DailyState | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
};

const saveDailyState = (state: DailyState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const pickRandomTasks = (count: number): string[] => {
  const shuffled = [...allTasks].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((t) => t.id);
};

const DailyTasksScreen = () => {
  const { t, language } = useTranslation();
  const [state, setState] = useState<DailyState>(() => {
    const existing = getDailyState();
    const today = getTodayStr();
    if (existing && existing.date === today) return existing;
    const newState: DailyState = { date: today, taskIds: pickRandomTasks(3), completed: [] };
    saveDailyState(newState);
    return newState;
  });

  const [streak, setStreak] = useState(getStreak);

  const todayTasks = useMemo(
    () => state.taskIds.map((id) => allTasks.find((t) => t.id === id)!).filter(Boolean),
    [state.taskIds]
  );

  const completedCount = state.completed.length;
  const allDone = completedCount === todayTasks.length;

  useEffect(() => {
    saveDailyState(state);
    if (allDone && state.completed.length > 0) {
      const s = getStreak() + 1;
      localStorage.setItem(STREAK_KEY, String(s));
      setStreak(s);
    }
  }, [state, allDone]);

  const toggleTask = (id: string) => {
    setState((prev) => {
      const completed = prev.completed.includes(id)
        ? prev.completed.filter((c) => c !== id)
        : [...prev.completed, id];
      return { ...prev, completed };
    });
  };

  const refreshTasks = () => {
    const newState: DailyState = { date: getTodayStr(), taskIds: pickRandomTasks(3), completed: [] };
    saveDailyState(newState);
    setState(newState);
  };

  return (
    <ScreenLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight">{t("tasks.title")}</h1>
          <p className="text-sm font-medium text-muted-foreground">{t("tasks.subtitle")}</p>
        </div>
        <div className="flex items-center gap-3">
          {streak > 0 && (
            <div className="flex items-center gap-1.5 rounded-full bg-accent/10 px-4 py-1.5 shadow-sm border border-accent/20">
              <Trophy className="h-4 w-4 text-accent" />
              <span className="text-sm font-black text-accent">{t("tasks.streak").replace("{val}", streak.toString())}</span>
            </div>
          )}
          <Button variant="outline" size="icon" onClick={refreshTasks} className="h-10 w-10 rounded-xl bg-card border-none shadow-card hover:bg-secondary">
            <RotateCcw className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6 rounded-[2rem] bg-card p-6 shadow-card border border-border/40">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-widest text-muted-foreground/60">{t("tasks.progress")}</span>
          <span className="text-sm font-black text-primary">{completedCount}/{todayTasks.length}</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-secondary shadow-inner">
          <motion.div
            className="h-full rounded-full gradient-primary shadow-sm"
            initial={{ width: 0 }}
            animate={{ width: `${(completedCount / todayTasks.length) * 100}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Completion celebration */}
      <AnimatePresence>
        {allDone && completedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="mb-6 rounded-3xl bg-primary/10 p-6 text-center border border-primary/20 shadow-elevated"
          >
            <Sparkles className="mx-auto mb-3 h-10 w-10 text-primary drop-shadow-sm" />
            <h3 className="mb-1 text-xl font-black text-foreground">{t("tasks.all_done")}</h3>
            <p className="text-sm font-medium text-muted-foreground px-4">
              {t("tasks.all_done_subtitle")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Task List */}
      <div className="mb-8 space-y-4">
        {todayTasks.map((task, i) => {
          const done = state.completed.includes(task.id);
          return (
            <motion.button
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleTask(task.id)}
              className={`flex w-full items-center gap-4 rounded-3xl p-5 text-left transition-all border ${
                done 
                  ? "bg-primary/5 border-primary/20 shadow-none opacity-80" 
                  : "bg-card border-border/40 shadow-card hover:shadow-card-hover"
              }`}
            >
              <div className="shrink-0">
                {done ? (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/50">
                    <Circle className="h-6 w-6 text-muted-foreground/30" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <span className="text-2xl drop-shadow-sm shrink-0">{task.emoji}</span>
                  <p className={`text-base font-bold leading-snug ${done ? "text-muted-foreground line-through" : "text-foreground"}`}>
                    {t(`tasks.items.${task.id}`)}
                  </p>
                </div>
                <span className="mt-2 inline-block rounded-full bg-secondary/80 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">
                  {t(`tasks.categories.${task.category}`)}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Date */}
      <div className="flex items-center justify-center gap-2 rounded-2xl bg-secondary/30 py-3 px-6 mx-auto w-fit border border-border/30">
        <Calendar className="h-4 w-4 text-muted-foreground/60" />
        <span className="text-xs font-bold text-muted-foreground">
          {new Date().toLocaleDateString(language === "ur" ? "ur-PK" : "en-US", { weekday: "long", month: "long", day: "numeric" })}
        </span>
      </div>
    </ScreenLayout>
  );
};

export default DailyTasksScreen;
