import { useMemo, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Eye, Smile, Volume2, Target, Trophy, RotateCcw, Palette, Grid3X3, Hash, Puzzle, Zap, Shapes, MountainSnow, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import { useProfiles } from "@/context/ProfileContext";
import { makeScopedKey } from "@/lib/profileStore";
import { useTranslation } from "@/hooks/useTranslation";
import { addStars, unlockBadge } from "@/lib/rewardsStore";


type ScoreMode = "higherBetter" | "lowerBetter";
type GameProgress = {
  unlockedLevel: number; // inclusive
  bestByLevel: Record<number, number | undefined>;
};

const PROGRESS_KEY = "therapy_games_progress_v1";
const MAX_LEVEL = 10;
const levels = Array.from({ length: MAX_LEVEL }, (_, i) => i + 1);


function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function loadProgress(storageKey: string): Record<string, GameProgress> {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, GameProgress>;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed;
  } catch {
    return {};
  }
}

function saveProgress(storageKey: string, p: Record<string, GameProgress>) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(p));
  } catch {
    // ignore storage failures (private mode, quota, etc.)
  }
}

interface Game {
  id: string;
  titleKey: string;
  descKey: string;
  icon: typeof Eye;
  color: string;
  bgColor: string;
  category: string;
  scoreMode: ScoreMode;
}


const games: Game[] = [
  { id: "eye-contact", titleKey: "games.eye_contact.title", descKey: "games.eye_contact.desc", icon: Eye, color: "text-primary", bgColor: "bg-primary/10", category: "Social", scoreMode: "higherBetter" },
  { id: "emotion-match", titleKey: "games.emotion_match.title", descKey: "games.emotion_match.desc", icon: Smile, color: "text-accent", bgColor: "bg-accent/10", category: "Emotional", scoreMode: "higherBetter" },
  { id: "sound-imitation", titleKey: "games.focus_builder.title", descKey: "games.focus_builder.desc", icon: Volume2, color: "text-[hsl(270,60%,55%)]", bgColor: "bg-[hsl(270,60%,55%)]/10", category: "Memory", scoreMode: "higherBetter" },
  { id: "focus-game", titleKey: "games.focus_builder.title", descKey: "games.focus_builder.desc", icon: Target, color: "text-destructive", bgColor: "bg-destructive/10", category: "Focus", scoreMode: "higherBetter" },
  { id: "color-sort", titleKey: "games.color_sorting.title", descKey: "games.color_sorting.desc", icon: Palette, color: "text-[hsl(45,80%,50%)]", bgColor: "bg-[hsl(45,80%,50%)]/10", category: "Cognitive", scoreMode: "higherBetter" },
  { id: "memory-cards", titleKey: "games.memory_cards.title", descKey: "games.memory_cards.desc", icon: Grid3X3, color: "text-[hsl(170,50%,45%)]", bgColor: "bg-[hsl(170,50%,45%)]/10", category: "Memory", scoreMode: "lowerBetter" },
  { id: "counting", titleKey: "games.counting.title", descKey: "games.counting.desc", icon: Hash, color: "text-primary", bgColor: "bg-primary/10", category: "Math", scoreMode: "higherBetter" },
  { id: "simon-says", titleKey: "games.simon_says.title", descKey: "games.simon_says.desc", icon: Puzzle, color: "text-[hsl(340,60%,55%)]", bgColor: "bg-[hsl(340,60%,55%)]/10", category: "Memory", scoreMode: "higherBetter" },
  { id: "odd-one-out", titleKey: "games.odd_one_out.title", descKey: "games.odd_one_out.desc", icon: Shapes, color: "text-[hsl(200,70%,45%)]", bgColor: "bg-[hsl(200,70%,45%)]/10", category: "Focus", scoreMode: "higherBetter" },
  { id: "quick-tap", titleKey: "games.quick_tap.title", descKey: "games.quick_tap.desc", icon: Zap, color: "text-[hsl(290,55%,55%)]", bgColor: "bg-[hsl(290,55%,55%)]/10", category: "Reaction", scoreMode: "higherBetter" },
  { id: "star-hop", titleKey: "games.platformer.star_hop.title", descKey: "games.platformer.star_hop.desc", icon: MountainSnow, color: "text-[hsl(25,85%,50%)]", bgColor: "bg-[hsl(25,85%,50%)]/10", category: "Platform", scoreMode: "higherBetter" },
  { id: "coin-run", titleKey: "games.platformer.coin_run.title", descKey: "games.platformer.coin_run.desc", icon: Coins, color: "text-[hsl(55,90%,45%)]", bgColor: "bg-[hsl(55,90%,45%)]/10", category: "Platform", scoreMode: "higherBetter" },
];



// ── Eye Contact Game ──
const EyeContactGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [eyePos, setEyePos] = useState({ looking: true });
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxRounds = clamp(6 + level, 6, 16);
  const lookingChance = clamp(0.65 - (level - 1) * 0.03, 0.35, 0.65);

  const handleTap = (tappedLooking: boolean) => {
    if (round >= maxRounds) return;
    if (tappedLooking === eyePos.looking) {
      setScore((s) => s + 1);
      setFeedback(t("games.correct"));
    } else {
      setFeedback(t("games.try_again_feedback"));
    }

    setTimeout(() => {
      setFeedback(null);
      setRound((r) => r + 1);
      setEyePos({ looking: Math.random() < lookingChance });
    }, 800);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="eye-contact" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => { setScore(0); setRound(0); }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <motion.div key={round} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-6 flex h-40 w-40 items-center justify-center rounded-full bg-card shadow-card">
        <div className="relative h-24 w-32">
          <div className="absolute left-4 top-6 h-6 w-6 rounded-full bg-card shadow-inner border-2 border-border flex items-center justify-center">
            <motion.div animate={{ x: eyePos.looking ? 0 : -4, y: eyePos.looking ? 0 : 3 }} className="h-3 w-3 rounded-full bg-foreground" />
          </div>
          <div className="absolute right-4 top-6 h-6 w-6 rounded-full bg-card shadow-inner border-2 border-border flex items-center justify-center">
            <motion.div animate={{ x: eyePos.looking ? 0 : -4, y: eyePos.looking ? 0 : 3 }} className="h-3 w-3 rounded-full bg-foreground" />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 h-2 w-8 rounded-full bg-muted-foreground/30" />
        </div>
      </motion.div>
      {feedback && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 text-lg font-bold">{feedback}</motion.p>}
      <p className="mb-4 text-sm text-muted-foreground">{t("games.eye_contact.question")}</p>
      <div className="flex gap-3">
        <Button onClick={() => handleTap(true)} className="h-12 w-28 rounded-xl gradient-primary text-primary-foreground border-0 font-semibold">{t("games.eye_contact.yes")}</Button>
        <Button onClick={() => handleTap(false)} variant="outline" className="h-12 w-28 rounded-xl font-semibold">{t("games.eye_contact.no")}</Button>
      </div>

    </div>
  );
};

// ── Emotion Match Game ──
const emotions = ["😊", "😢", "😡", "😨", "😮", "🥰"];
const emotionNames = ["Happy", "Sad", "Angry", "Scared", "Surprised", "Loving"];

const EmotionMatchGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t, language } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [targetIdx, setTargetIdx] = useState(Math.floor(Math.random() * emotions.length));
  const [feedback, setFeedback] = useState<string | null>(null);
  const [options, setOptions] = useState(() => generateOptions(Math.floor(Math.random() * emotions.length)));

  const maxRounds = clamp(4 + Math.ceil(level / 2), 4, 10);
  const optionCount = clamp(3 + Math.floor((level - 1) / 2), 3, emotions.length);

  function generateOptions(correct: number) {
    const opts = new Set([correct]);
    while (opts.size < optionCount) opts.add(Math.floor(Math.random() * emotions.length));
    return [...opts].sort(() => Math.random() - 0.5);
  }

  const handlePick = (idx: number) => {
    if (round >= maxRounds) return;
    if (idx === targetIdx) { 
      setScore((s) => s + 1); 
      setFeedback(t("games.correct")); 
    }
    else { 
      const name = t(`games.emotion_match.emotions.${emotionNames[targetIdx].toLowerCase()}`);
      setFeedback(t("games.wrong") + " " + name); 
    }

    setTimeout(() => {
      setFeedback(null);
      const next = Math.floor(Math.random() * emotions.length);
      setTargetIdx(next); setOptions(generateOptions(next)); setRound((r) => r + 1);
    }, 1000);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="emotion-match" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => { setScore(0); setRound(0); setTargetIdx(Math.floor(Math.random() * emotions.length)); }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <motion.div key={round} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-4 text-7xl">{emotions[targetIdx]}</motion.div>
      <p className="mb-4 text-sm text-muted-foreground">{t("games.emotion_match.question")}</p>
      {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm font-semibold">{feedback}</motion.p>}
      <div className="flex flex-wrap justify-center gap-2">
        {options.map((idx) => (
          <Button key={idx} onClick={() => handlePick(idx)} variant="outline" className="h-12 rounded-xl px-5 font-medium">
            {t(`games.emotion_match.emotions.${emotionNames[idx].toLowerCase()}`)}
          </Button>
        ))}
      </div>
    </div>

  );
};

// ── Focus Game ──
const focusEmojis = ["🌟", "🌈", "🎈", "🦋", "🌻", "🐾", "🍎", "🎵"];

const FocusGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(0);
  const [target, setTarget] = useState(() => focusEmojis[Math.floor(Math.random() * focusEmojis.length)]);
  const [grid, setGrid] = useState<string[]>(() => {
    const t = focusEmojis[Math.floor(Math.random() * focusEmojis.length)];
    return generateFocusGrid(t, level);
  });

  const [feedback, setFeedback] = useState<string | null>(null);
  const maxRounds = clamp(4 + Math.ceil(level / 2), 4, 10);
  const roundTimeMs = clamp(4500 - (level - 1) * 350, 1500, 4500);

  useEffect(() => {
    setTimeLeftMs(roundTimeMs);
    const start = Date.now();
    const t = setInterval(() => {
      const left = Math.max(0, roundTimeMs - (Date.now() - start));
      setTimeLeftMs(left);
      if (left <= 0) clearInterval(t);
    }, 100);
    return () => clearInterval(t);
  }, [round, roundTimeMs]);

  useEffect(() => {
    if (timeLeftMs > 0) return;
    if (round >= maxRounds) return;
    setFeedback(t("games.times_up"));

    const tid = setTimeout(() => {
      setFeedback(null);
      const nt = focusEmojis[Math.floor(Math.random() * focusEmojis.length)];
      setTarget(nt);
      setGrid(generateFocusGrid(nt, level));
      setRound((r) => r + 1);
    }, 700);
    return () => clearTimeout(tid);
  }, [timeLeftMs, round, maxRounds, level]);

  const handleTap = (emoji: string) => {
    if (round >= maxRounds) return;
    if (emoji === target) { setScore((s) => s + 1); setFeedback(t("games.found_it")); }
    else { setFeedback(t("games.wrong")); }

    setTimeout(() => {
      setFeedback(null);
      const nt = focusEmojis[Math.floor(Math.random() * focusEmojis.length)];
      setTarget(nt); setGrid(generateFocusGrid(nt, level)); setRound((r) => r + 1);
    }, 600);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="focus-game" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => {
      setScore(0); setRound(0);
      const nt = focusEmojis[Math.floor(Math.random() * focusEmojis.length)];
      setTarget(nt); setGrid(generateFocusGrid(nt, level));
    }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <div className="mb-3 flex items-center gap-3">
        <span className="text-xs text-muted-foreground">Time</span>
        <div className="h-2 w-44 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full bg-primary"
            animate={{ width: `${Math.round((timeLeftMs / roundTimeMs) * 100)}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </div>
      <p className="mb-2 text-sm text-muted-foreground">{t("games.focus_builder.question")}</p>
      <div className="mb-4 text-5xl">{target}</div>
      {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm font-semibold">{feedback}</motion.p>}

      <div className={`grid gap-2 ${level >= 7 ? "grid-cols-5" : level >= 4 ? "grid-cols-4" : "grid-cols-3"}`}>
        {grid.map((emoji, i) => (
          <motion.button key={`${round}-${i}`} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.05 }}
            onClick={() => handleTap(emoji)} className="flex h-14 w-14 items-center justify-center rounded-xl bg-card text-3xl shadow-card transition-transform active:scale-90">{emoji}</motion.button>
        ))}
      </div>
    </div>
  );
};

function generateFocusGrid(target: string, level: number) {
  const size = level >= 7 ? 25 : level >= 4 ? 16 : 9;
  const g = Array(size).fill("").map(() => focusEmojis[Math.floor(Math.random() * focusEmojis.length)]);
  g[Math.floor(Math.random() * size)] = target;
  return g;
}

// ── Pattern Memory Game (formerly Sound) ──
const patternTokens = ["🔴", "🔵", "🟢", "🟡", "🟣"];

const PatternGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [pattern, setPattern] = useState<string[]>(() => generatePattern(level));
  const [phase, setPhase] = useState<"show" | "pick">("show");
  const [options, setOptions] = useState<string[][]>(() => genPatternOptions(generatePattern(level), level));
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxRounds = clamp(4 + Math.ceil(level / 2), 4, 10);
  const showMs = clamp(2200 - (level - 1) * 120, 900, 2200);

  useEffect(() => { const t = setTimeout(() => setPhase("pick"), showMs); return () => clearTimeout(t); }, [round, showMs]);

  const handlePick = (picked: string[]) => {
    if (round >= maxRounds) return;
    if (picked.join("") === pattern.join("")) { 
      setScore((s) => s + 1); 
      setFeedback(t("games.correct")); 
    }
    else { 
      setFeedback(t("games.wrong")); 
    }

    setTimeout(() => {
      setFeedback(null);
      const next = generatePattern(level);
      setPattern(next);
      setOptions(genPatternOptions(next, level));
      setPhase("show");
      setRound((r) => r + 1);
    }, 800);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="sound-imitation" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => {
      setScore(0); setRound(0);
      const next = generatePattern(level);
      setPattern(next);
      setOptions(genPatternOptions(next, level));
      setPhase("show");
    }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      {phase === "show" ? (
        <div>
          <p className="mb-4 text-sm text-muted-foreground text-center">{t("games.simon_says.watch")}</p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 text-4xl">

            {pattern.map((c, i) => (
              <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.3 }}>{c}</motion.span>
            ))}
          </motion.div>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-sm text-muted-foreground text-center">{t("games.simon_says.your_turn")}</p>
          {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-center text-sm font-semibold">{feedback}</motion.p>}

          <div className="space-y-2">
            {options.map((opt, i) => (
              <Button key={i} onClick={() => handlePick(opt)} variant="outline" className="h-14 w-full rounded-xl text-2xl gap-2">{opt.join(" ")}</Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function generatePattern(level: number) {
  const len = clamp(3 + Math.floor((level - 1) / 2), 3, 7);
  const pool = patternTokens.slice(0, clamp(3 + Math.floor(level / 3), 3, patternTokens.length));
  return Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]);
}

function genPatternOptions(correct: string[], level: number) {
  const count = clamp(3 + Math.floor(level / 4), 3, 4);
  const opts: string[][] = [correct];
  while (opts.length < count) {
    const candidate = generatePattern(level);
    if (!opts.some((o) => o.join("") === candidate.join(""))) opts.push(candidate);
  }
  return opts.sort(() => Math.random() - 0.5);
}

// ── Color Sorting Game ──
const colorItems = [
  { emoji: "🍎", color: "red" }, { emoji: "🌹", color: "red" }, { emoji: "❤️", color: "red" },
  { emoji: "🍌", color: "yellow" }, { emoji: "⭐", color: "yellow" }, { emoji: "🌻", color: "yellow" },
  { emoji: "🥦", color: "green" }, { emoji: "🌿", color: "green" }, { emoji: "🐸", color: "green" },
  { emoji: "🫐", color: "blue" }, { emoji: "💎", color: "blue" }, { emoji: "🌊", color: "blue" },
];
const colorBuckets = [
  { color: "red", label: "Red", bg: "bg-destructive/20 border-destructive/40" },
  { color: "yellow", label: "Yellow", bg: "bg-[hsl(45,80%,50%)]/20 border-[hsl(45,80%,50%)]/40" },
  { color: "green", label: "Green", bg: "bg-[hsl(120,40%,50%)]/20 border-[hsl(120,40%,50%)]/40" },
  { color: "blue", label: "Blue", bg: "bg-primary/20 border-primary/40" },
];

const ColorSortGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [currentItem, setCurrentItem] = useState(() => colorItems[Math.floor(Math.random() * colorItems.length)]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxRounds = clamp(6 + level, 6, 16);
  const activeBuckets = level <= 3 ? colorBuckets.slice(0, 3) : colorBuckets;

  const handleSort = (bucketColor: string) => {
    if (round >= maxRounds) return;
    if (bucketColor === currentItem.color) { 
      setScore(s => s + 1); 
      setFeedback(t("games.correct")); 
    }
    else { 
      const colorName = t(`games.color_sorting.colors.${currentItem.color}`);
      setFeedback(t("games.wrong") + " " + colorName); 
    }

    setTimeout(() => {
      setFeedback(null);
      setCurrentItem(colorItems[Math.floor(Math.random() * colorItems.length)]);
      setRound(r => r + 1);
    }, 700);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="color-sort" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => { setScore(0); setRound(0); setCurrentItem(colorItems[Math.floor(Math.random() * colorItems.length)]); }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <p className="mb-3 text-sm text-muted-foreground">{t("games.color_sorting.question")}</p>

      <motion.div key={round} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-6 text-7xl">{currentItem.emoji}</motion.div>
      {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm font-semibold">{feedback}</motion.p>}
      <div className="grid grid-cols-2 gap-3">
        {activeBuckets.map(b => (
          <Button key={b.color} onClick={() => handleSort(b.color)} variant="outline" className={`h-14 rounded-xl font-semibold border-2 ${b.bg}`}>
            {t(`games.color_sorting.colors.${b.color}`)}
          </Button>
        ))}
      </div>
    </div>

  );
};

// ── Memory Cards Game ──
const cardEmojis = ["🐶", "🐱", "🐰", "🦊", "🐼", "🐨"];

const MemoryCardsGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [cards, setCards] = useState<{ emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const pairs = clamp(3 + Math.floor((level - 1) / 2), 3, 6);

  useEffect(() => {
    const selected = cardEmojis.slice(0, pairs);
    const deck = [...selected, ...selected].sort(() => Math.random() - 0.5).map(emoji => ({ emoji, flipped: false, matched: false }));
    setCards(deck);
  }, [pairs]);

  const handleFlip = (idx: number) => {
    if (flippedIndices.length >= 2 || cards[idx].flipped || cards[idx].matched) return;
    const newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);
    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = newFlipped;
      if (newCards[a].emoji === newCards[b].emoji) {
        newCards[a].matched = true;
        newCards[b].matched = true;
        setCards([...newCards]);
        setMatches(m => m + 1);
        setFlippedIndices([]);
      } else {
        setTimeout(() => {
          newCards[a].flipped = false;
          newCards[b].flipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
        }, 800);
      }
    }
  };

  if (matches === pairs && cards.length > 0) {
    return <GameComplete gameId="memory-cards" level={level} scoreMode="lowerBetter" score={moves} max={moves} 
      label={t("games.memory_cards.complete_label").replace("{val}", moves.toString())} onBack={onBack} 
      onRetry={() => {
        setMoves(0); setMatches(0); setFlippedIndices([]);
        const selected = cardEmojis.slice(0, pairs);
        setCards([...selected, ...selected].sort(() => Math.random() - 0.5).map(emoji => ({ emoji, flipped: false, matched: false })));
      }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <div className="mb-4 flex gap-4">
        <span className="text-xs text-muted-foreground">{t("games.memory_cards.moves").replace("{val}", moves.toString())}</span>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
          🎯 {t("games.memory_cards.matches").replace("{current}", matches.toString()).replace("{total}", pairs.toString())}
        </span>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">{t("games.memory_cards.question")}</p>

      <div className={`grid gap-2 ${pairs <= 4 ? "grid-cols-3" : "grid-cols-4"}`}>
        {cards.map((card, i) => (
          <motion.button
            key={i}
            onClick={() => handleFlip(i)}
            whileTap={{ scale: 0.9 }}
            className={`flex h-16 w-16 items-center justify-center rounded-xl text-2xl transition-all ${
              card.flipped || card.matched ? "bg-card shadow-card" : "bg-primary/10"
            } ${card.matched ? "opacity-60" : ""}`}
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

// ── Counting Game ──
const countingEmojis = ["🍎", "⭐", "🌸", "🐟", "🎈", "🦋"];

const CountingGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<string[]>([]);
  const [options, setOptions] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxRounds = clamp(4 + Math.ceil(level / 2), 4, 10);
  const optionCount = clamp(3 + Math.floor(level / 4), 3, 4);

  const generateRound = useCallback(() => {
    const emoji = countingEmojis[Math.floor(Math.random() * countingEmojis.length)];
    const maxCount = clamp(6 + level, 6, 16);
    const count = 2 + Math.floor(Math.random() * (maxCount - 1)); // 2-maxCount
    const newItems = Array(count).fill(emoji);
    const opts = new Set([count]);
    while (opts.size < optionCount) {
      const wrong = count + (Math.random() > 0.5 ? 1 : -1) * (1 + Math.floor(Math.random() * clamp(2 + Math.floor(level / 3), 2, 4)));
      if (wrong > 0) opts.add(wrong);
    }
    setItems(newItems);
    setOptions([...opts].sort(() => Math.random() - 0.5));
  }, [level, optionCount]);

  useEffect(() => { generateRound(); }, [generateRound]);

  const handlePick = (n: number) => {
    if (round >= maxRounds) return;
    if (n === items.length) { 
      setScore(s => s + 1); 
      setFeedback(t("games.correct")); 
    }
    else { 
      setFeedback(t("games.wrong") + " " + items.length); 
    }

    setTimeout(() => { setFeedback(null); generateRound(); setRound(r => r + 1); }, 800);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="counting" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => { setScore(0); setRound(0); generateRound(); }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <p className="mb-4 text-sm text-muted-foreground">{t("games.counting.question")}</p>

      <motion.div key={round} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 flex flex-wrap justify-center gap-2 max-w-[200px]">
        {items.map((item, i) => (
          <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.08 }} className="text-3xl">{item}</motion.span>
        ))}
      </motion.div>
      {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm font-semibold">{feedback}</motion.p>}
      <div className="flex gap-3">
        {options.map(n => (
          <Button key={n} onClick={() => handlePick(n)} variant="outline" className="h-14 w-14 rounded-xl text-xl font-bold">{n}</Button>
        ))}
      </div>
    </div>
  );
};

// ── Simon Says Game ──
const simonColors = [
  { id: 0, bg: "bg-destructive", active: "bg-destructive/80 ring-4 ring-destructive/30 scale-110" },
  { id: 1, bg: "bg-primary", active: "bg-primary/80 ring-4 ring-primary/30 scale-110" },
  { id: 2, bg: "bg-[hsl(120,50%,45%)]", active: "bg-[hsl(120,50%,45%)]/80 ring-4 ring-[hsl(120,50%,45%)]/30 scale-110" },
  { id: 3, bg: "bg-[hsl(45,80%,50%)]", active: "bg-[hsl(45,80%,50%)]/80 ring-4 ring-[hsl(45,80%,50%)]/30 scale-110" },
];

const SimonSaysGame = ({ level: difficultyLevel, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerInput, setPlayerInput] = useState<number[]>([]);
  const [activeColor, setActiveColor] = useState<number | null>(null);
  const [phase, setPhase] = useState<"showing" | "input" | "done">("showing");
  const [stage, setStage] = useState(1);
  const [gameOver, setGameOver] = useState(false);


  const showSequence = useCallback((seq: number[]) => {
    setPhase("showing");
    const stepMs = clamp(620 - (difficultyLevel - 1) * 25, 350, 620);
    seq.forEach((colorId, i) => {
      setTimeout(() => setActiveColor(colorId), (i + 1) * stepMs);
      setTimeout(() => setActiveColor(null), (i + 1) * stepMs + Math.max(140, stepMs - 220));
    });
    setTimeout(() => { setPhase("input"); setPlayerInput([]); }, (seq.length + 1) * stepMs);
  }, []);

  useEffect(() => {
    const initialLen = clamp(1 + Math.floor((difficultyLevel - 1) / 3), 1, 3);
    const initial = Array.from({ length: initialLen }, () => Math.floor(Math.random() * 4));
    setSequence(initial);
    showSequence(initial);
  }, [difficultyLevel]);

  const handleInput = (colorId: number) => {
    if (phase !== "input") return;
    setActiveColor(colorId);
    setTimeout(() => setActiveColor(null), 200);
    const newInput = [...playerInput, colorId];
    setPlayerInput(newInput);

    if (colorId !== sequence[newInput.length - 1]) {
      setGameOver(true); setPhase("done"); return;
    }

    if (newInput.length === sequence.length) {
      setStage((s) => s + 1);
      setTimeout(() => {
        const newSeq = [...sequence, Math.floor(Math.random() * 4)];
        setSequence(newSeq);
        showSequence(newSeq);
      }, 800);
    }
  };

  if (gameOver) {
    return <GameComplete gameId="simon-says" level={difficultyLevel} scoreMode="higherBetter" score={stage - 1} max={stage - 1} 
      label={t("games.simon_says.complete_label").replace("{val}", (stage - 1).toString())} onBack={onBack} onRetry={() => {
      setGameOver(false); setStage(1);

      const initialLen = clamp(1 + Math.floor((difficultyLevel - 1) / 3), 1, 3);
      const initial = Array.from({ length: initialLen }, () => Math.floor(Math.random() * 4));
      setSequence(initial); showSequence(initial);
    }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <div className="mb-4 flex gap-4 items-center">
        <span className="text-xs text-muted-foreground">{phase === "showing" ? t("games.simon_says.watch") : t("games.simon_says.your_turn")}</span>
        <span className="rounded-full bg-[hsl(340,60%,55%)]/10 px-3 py-1 text-sm font-bold text-[hsl(340,60%,55%)]">
          {t("games.simon_says.stage").replace("{val}", stage.toString())}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {simonColors.map(c => (
          <motion.button
            key={c.id}
            onClick={() => handleInput(c.id)}
            disabled={phase !== "input"}
            className={`h-24 w-24 rounded-2xl transition-all duration-200 ${activeColor === c.id ? c.active : c.bg} ${phase !== "input" ? "opacity-70" : ""}`}
          />
        ))}
      </div>
    </div>
  );
};

// ── Odd One Out ──
const oddPoolEasy = ["🍎", "🍌", "🍇", "🍓", "🍉", "🍑", "🥝"];
const oddPoolHard = ["🟥", "🟧", "🟨", "🟩", "🟦", "🟪"];

const OddOneOutGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [grid, setGrid] = useState<string[]>([]);
  const [oddIndex, setOddIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxRounds = clamp(5 + Math.floor(level / 2), 5, 12);
  const size = level >= 7 ? 25 : level >= 4 ? 16 : 9;
  const cols = level >= 7 ? 5 : level >= 4 ? 4 : 3;
  const timeMs = clamp(5200 - (level - 1) * 380, 1500, 5200);
  const [timeLeftMs, setTimeLeftMs] = useState(timeMs);

  const makeRound = useCallback(() => {
    const pool = level >= 5 ? oddPoolHard : oddPoolEasy;
    const base = pool[Math.floor(Math.random() * pool.length)];
    let odd = pool[Math.floor(Math.random() * pool.length)];
    while (odd === base) odd = pool[Math.floor(Math.random() * pool.length)];
    const idx = Math.floor(Math.random() * size);
    const g = Array.from({ length: size }, () => base);
    g[idx] = odd;
    setOddIndex(idx);
    setGrid(g);
  }, [level, size]);

  useEffect(() => { makeRound(); }, [makeRound, round]);

  useEffect(() => {
    setTimeLeftMs(timeMs);
    const start = Date.now();
    const t = setInterval(() => {
      const left = Math.max(0, timeMs - (Date.now() - start));
      setTimeLeftMs(left);
      if (left <= 0) clearInterval(t);
    }, 100);
    return () => clearInterval(t);
  }, [round, timeMs]);

  useEffect(() => {
    if (timeLeftMs > 0) return;
    if (round >= maxRounds) return;
    setFeedback(t("games.odd_one_out.too_slow"));

    const tid = setTimeout(() => { setFeedback(null); setRound(r => r + 1); }, 700);
    return () => clearTimeout(tid);
  }, [timeLeftMs, round, maxRounds]);

  const pick = (idx: number) => {
    if (round >= maxRounds) return;
    if (idx === oddIndex) { setScore(s => s + 1); setFeedback(t("games.correct")); }
    else { setFeedback(t("games.wrong")); }

    setTimeout(() => { setFeedback(null); setRound(r => r + 1); }, 650);
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="odd-one-out" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => { setScore(0); setRound(0); }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <div className="mb-3 flex items-center gap-3">
        <span className="text-xs text-muted-foreground">Time</span>
        <div className="h-2 w-44 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full bg-primary"
            animate={{ width: `${Math.round((timeLeftMs / timeMs) * 100)}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </div>
      <p className="mb-3 text-sm text-muted-foreground text-center">{t("games.odd_one_out.question")}</p>
      {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm font-semibold">{feedback}</motion.p>}

      <div className="rounded-2xl bg-card p-3 shadow-card">
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {grid.map((e, i) => (
            <motion.button
              key={`${round}-${i}`}
              whileTap={{ scale: 0.92 }}
              onClick={() => pick(i)}
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl"
            >
              {e}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Quick Tap Reaction ──
const QuickTapGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"wait" | "tap" | "tooSoon">("wait");
  const [feedback, setFeedback] = useState<string | null>(null);

  const maxRounds = clamp(5 + Math.floor(level / 2), 5, 12);
  const thresholdMs = clamp(900 - (level - 1) * 60, 320, 900);
  const [startAt, setStartAt] = useState<number | null>(null);

  useEffect(() => {
    if (round >= maxRounds) return;
    setPhase("wait");
    setFeedback(null);
    const delay = 800 + Math.floor(Math.random() * 1200);
    const t = setTimeout(() => {
      setPhase("tap");
      setStartAt(Date.now());
    }, delay);
    return () => clearTimeout(t);
  }, [round, maxRounds]);

  const onPress = () => {
    if (round >= maxRounds) return;
    if (phase === "wait") {
      setPhase("tooSoon");
      setFeedback(t("games.quick_tap.too_soon"));

      setTimeout(() => { setRound(r => r + 1); }, 650);
      return;
    }
    if (phase === "tap" && startAt) {
      const rt = Date.now() - startAt;
      if (rt <= thresholdMs) {
        setScore(s => s + 1);
        setFeedback(`✅ ${rt}ms`);
      } else {
        setFeedback(t("games.wrong") + ` ${rt}ms`);
      }

      setTimeout(() => { setRound(r => r + 1); }, 800);
    }
  };

  if (round >= maxRounds) {
    return <GameComplete gameId="quick-tap" level={level} scoreMode="higherBetter" score={score} max={maxRounds} onBack={onBack} onRetry={() => { setScore(0); setRound(0); }} />;
  }

  return (
    <div className="flex flex-col items-center py-6">
      <RoundInfo round={round} max={maxRounds} score={score} />
      <p className="mb-4 text-sm text-muted-foreground text-center">
        {phase === "wait" ? t("games.quick_tap.wait") : phase === "tooSoon" ? "Oops!" : t("games.quick_tap.tap_now").replace("{val}", thresholdMs.toString())}
      </p>

      {feedback && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm font-semibold">{feedback}</motion.p>}
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={onPress}
        className={`flex h-40 w-40 items-center justify-center rounded-[2rem] text-2xl font-extrabold shadow-card transition-colors ${
          phase === "tap" ? "bg-primary text-primary-foreground" : "bg-card text-foreground"
        }`}
      >
        {phase === "tap" ? "TAP!" : "…"}
      </motion.button>
      <p className="mt-4 text-[11px] text-muted-foreground">{t("games.quick_tap.early_warning")}</p>
    </div>

  );
};

// ── Mario-style: Star Hop Adventure ──
type RunnerObstacle = { x: number; w: number; h: number };
type RunnerStar = { x: number; y: number; taken: boolean };

const GameOver = ({
  subtitle,
  onRetry,
  onBack,
}: {
  subtitle?: string;
  onRetry: () => void;
  onBack: () => void;
}) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center py-10 text-center">
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/15 text-3xl">💥</div>
      <h2 className="mb-2 text-xl font-bold text-foreground">{t("games.game_over") || "Game Over"}</h2>
      {subtitle && <p className="mb-1 text-sm font-semibold text-muted-foreground">{subtitle}</p>}
      <div className="mt-4 flex gap-3">
        <Button onClick={onRetry} className="rounded-xl gradient-primary text-primary-foreground border-0">{t("games.try_again")}</Button>
        <Button onClick={onBack} variant="outline" className="rounded-xl">{t("games.back")}</Button>
      </div>

    </div>
  );
};


const StarHopGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [score, setScore] = useState(0);

  const [round, setRound] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [playerY, setPlayerY] = useState(0); // 0 = ground, negative = in air
  const playerVY = useMemo(() => ({ v: 0 }), []);
  const [obstacles, setObstacles] = useState<RunnerObstacle[]>([]);
  const [stars, setStars] = useState<RunnerStar[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const maxRounds = clamp(3 + Math.ceil(level / 2), 3, 10);

  const width = 320;
  const height = 180;
  const groundY = 125;
  const gravity = 0.95;
  const jumpStrength = clamp(13.5 + (level - 1) * 0.25, 13.5, 16.5);
  const speed = clamp(2.2 + (level - 1) * 0.35, 2.2, 5.8);
  const spawnGapMin = clamp(130 - (level - 1) * 8, 70, 130);
  const spawnGapMax = clamp(220 - (level - 1) * 10, 105, 220);

  const resetRound = useCallback(() => {
    setPlayerY(0);
    playerVY.v = 0;
    setObstacles([]);
    setStars([]);
    setMessage(null);
    setGameOver(false);
  }, [playerVY]);

  useEffect(() => { resetRound(); }, [round, resetRound]);

  // Spawn controller
  const spawnState = useMemo(() => ({ nextAtX: width + 80 }), []);
  useEffect(() => { spawnState.nextAtX = width + 80; }, [round, spawnState]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let xTravel = 0;

    const tick = (now: number) => {
      if (gameOver) return;
      const dt = clamp((now - last) / 16.67, 0.5, 1.8);
      last = now;
      xTravel += speed * dt;

      // physics
      playerVY.v += gravity * dt;
      let nextY = playerY + playerVY.v * dt;
      if (nextY > 0) { nextY = 0; playerVY.v = 0; }
      setPlayerY(nextY);

      // spawn obstacles
      if (spawnState.nextAtX - xTravel < 0) {
        const w = clamp(22 + Math.floor(Math.random() * 18), 22, 40);
        const h = clamp(22 + Math.floor(Math.random() * 20), 22, 44);
        setObstacles((obs) => [...obs, { x: width + 40, w, h }]);
        const wantStar = Math.random() < clamp(0.45 + level * 0.03, 0.45, 0.8);
        if (wantStar) {
          const starY = -clamp(18 + Math.floor(Math.random() * 40), 18, 58);
          setStars((s) => [...s, { x: width + 70, y: starY, taken: false }]);
        }
        const gap = spawnGapMin + Math.floor(Math.random() * (spawnGapMax - spawnGapMin));
        spawnState.nextAtX = xTravel + gap;
      }

      // move obstacles & stars
      setObstacles((obs) => obs
        .map((o) => ({ ...o, x: o.x - speed * 4.0 * dt }))
        .filter((o) => o.x + o.w > -20)
      );
      setStars((s) => s
        .map((st) => ({ ...st, x: st.x - speed * 4.0 * dt }))
        .filter((st) => st.x > -30)
      );

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame((n) => { last = n; tick(n); });
    return () => cancelAnimationFrame(raf);
  }, [gameOver, gravity, playerVY, playerY, round, spawnGapMax, spawnGapMin, spawnState, speed, width, level]);

  // Collisions + scoring (separate effect for stable state reads)
  useEffect(() => {
    const playerX = 70;
    const playerW = 26;
    const playerH = 26;
    const py = groundY + playerY - playerH;

    // stars
    const starHit = stars.find((st) => {
      if (st.taken) return false;
      const sx = st.x;
      const sy = groundY + st.y - 12;
      const sw = 16;
      const sh = 16;
      const overlap = playerX < sx + sw && playerX + playerW > sx && py < sy + sh && py + playerH > sy;
      return overlap;
    });
    if (starHit) {
      setStars((s) => s.map((st) => (st === starHit ? { ...st, taken: true } : st)));
      setScore((sc) => sc + 1);
      setMessage("⭐ Nice!");
      const t = setTimeout(() => setMessage(null), 450);
      return () => clearTimeout(t);
    }

    // obstacle hit
    const hit = obstacles.find((o) => {
      const ox = o.x;
      const oy = groundY - o.h;
      const overlap = playerX < ox + o.w && playerX + playerW > ox && py < oy + o.h && py + playerH > oy;
      return overlap;
    });
    if (hit) {
      setGameOver(true);
    }
  }, [groundY, obstacles, playerY, stars]);

  const jump = () => {
    if (gameOver) return;
    if (playerY < -6) return;
    playerVY.v = -jumpStrength;
  };

  if (gameOver) {
    return (
      <GameOver
        subtitle={`${t("games.platformer.star_hop.title")}: ${score} ⭐`}
        onBack={onBack}

        onRetry={() => {
          setScore(0);
          setRound(0);
          resetRound();
        }}
      />
    );
  }

  if (round >= maxRounds) {
    return (
      <GameComplete
        gameId="star-hop"
        level={level}
        scoreMode="higherBetter"
        score={score}
        max={maxRounds}
        label={`${t("games.platformer.star_hop.title")}: ${score} ⭐`}
        onBack={onBack}

        onRetry={() => { setScore(0); setRound(0); resetRound(); }}
      />
    );
  }

  return (
    <div className="flex flex-col items-center py-6">
      <div className="mb-3 flex w-full items-center justify-between">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">⭐ {score}</span>
        <span className="text-xs text-muted-foreground">{t("games.round").replace("{current}", (round + 1).toString()).replace("{total}", maxRounds.toString())}</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-bold text-foreground">{t("games.jump") || "Jump"}</span>
      </div>


      <div className="w-full max-w-[360px] rounded-2xl bg-card p-3 shadow-card">
        <div
          className="relative overflow-hidden rounded-xl"
          style={{ width, height, background: "linear-gradient(180deg, hsl(200 20% 97%), hsl(174 30% 92%))" }}
          onClick={jump}
        >
          <div className="absolute left-0 right-0" style={{ top: groundY, height: 4, background: "hsl(174 60% 40% / 0.25)" }} />

          {/* player */}
          <motion.div
            className="absolute left-[70px] flex h-7 w-7 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-card"
            style={{ top: groundY + playerY - 26 }}
            animate={{ y: 0 }}
          >
            🐾
          </motion.div>

          {/* obstacles */}
          {obstacles.map((o, i) => (
            <div
              key={i}
              className="absolute rounded-lg bg-destructive/30 border border-destructive/40"
              style={{ left: o.x, top: groundY - o.h, width: o.w, height: o.h }}
            />
          ))}

          {/* stars */}
          {stars.filter((s) => !s.taken).map((st, i) => (
            <div
              key={i}
              className="absolute flex h-5 w-5 items-center justify-center text-lg"
              style={{ left: st.x, top: groundY + st.y - 12 }}
            >
              ⭐
            </div>
          ))}

          {message && (
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-card/80 px-3 py-1 text-xs font-semibold text-foreground">
              {message === "⭐ Nice!" ? `⭐ ${t("games.nice") || "Nice!"}` : message}
            </motion.div>
          )}

        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <Button onClick={jump} className="h-12 w-40 rounded-xl gradient-primary text-primary-foreground border-0 font-semibold">{t("games.jump")}</Button>
        <Button onClick={() => setRound((r) => r + 1)} variant="outline" className="h-12 w-40 rounded-xl font-semibold">{t("games.next_round")}</Button>
      </div>

      <p className="mt-3 text-[11px] text-muted-foreground text-center max-w-[320px]">
        {t("games.calm_tip_star_hop") || "Designed to be calm: no loud effects, simple visuals, and you can always try again."}
      </p>

    </div>
  );
};

// ── Mario-style: Coin Run (simpler/faster variant) ──
const CoinRunGame = ({ level, onBack }: { level: number; onBack: () => void }) => {
  const { t } = useTranslation();
  const [coins, setCoins] = useState(0);

  const [round, setRound] = useState(0);
  const [playerY, setPlayerY] = useState(0);
  const vel = useMemo(() => ({ v: 0 }), []);
  const [coinX, setCoinX] = useState(340);
  const [obX, setObX] = useState(520);
  const [gameOver, setGameOver] = useState(false);
  const maxRounds = clamp(4 + Math.ceil(level / 2), 4, 10);
  const speed = clamp(2.8 + (level - 1) * 0.45, 2.8, 7.0);
  const gravity = 1.0;
  const jumpStrength = clamp(14.0, 14.0, 14.0);
  const width = 320;
  const height = 170;
  const groundY = 120;

  useEffect(() => {
    setCoinX(340);
    setObX(520);
    setPlayerY(0);
    vel.v = 0;
    setGameOver(false);
  }, [round, vel]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (gameOver) return;
      const dt = clamp((now - last) / 16.67, 0.5, 1.8);
      last = now;

      vel.v += gravity * dt;
      let y = playerY + vel.v * dt;
      if (y > 0) { y = 0; vel.v = 0; }
      setPlayerY(y);

      setCoinX((x) => (x < -20 ? width + 40 + Math.floor(Math.random() * 120) : x - speed * 4.2 * dt));
      setObX((x) => (x < -30 ? width + 120 + Math.floor(Math.random() * 180) : x - speed * 4.2 * dt));

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame((n) => { last = n; tick(n); });
    return () => cancelAnimationFrame(raf);
  }, [gameOver, gravity, playerY, speed, vel, width]);

  useEffect(() => {
    const playerX = 70;
    const playerW = 26;
    const playerH = 26;
    const py = groundY + playerY - playerH;

    // coin
    const cx = coinX;
    const cy = groundY - 55;
    const overlapCoin = playerX < cx + 16 && playerX + playerW > cx && py < cy + 16 && py + playerH > cy;
    if (overlapCoin) {
      setCoins((c) => c + 1);
      setCoinX(-40);
    }

    // obstacle -> game over
    const ox = obX;
    const oy = groundY - 26;
    const overlapOb = playerX < ox + 20 && playerX + playerW > ox && py < oy + 26 && py + playerH > oy;
    if (overlapOb) {
      setGameOver(true);
    }
  }, [coinX, groundY, obX, playerY]);

  const jump = () => {
    if (gameOver) return;
    if (playerY < -6) return;
    vel.v = -jumpStrength;
  };

  if (gameOver) {
    return (
      <GameOver
        subtitle={`${t("games.platformer.coin_run.title")}: ${coins} 🪙`}
        onBack={onBack}

        onRetry={() => {
          setCoins(0);
          setRound(0);
          setGameOver(false);
          setCoinX(340);
          setObX(520);
          setPlayerY(0);
          vel.v = 0;
        }}
      />
    );
  }

  if (round >= maxRounds) {
    return (
      <GameComplete
        gameId="coin-run"
        level={level}
        scoreMode="higherBetter"
        score={coins}
        max={maxRounds}
        label={`${t("games.platformer.coin_run.title")}: ${coins} 🪙`}
        onBack={onBack}

        onRetry={() => { setCoins(0); setRound(0); }}
      />
    );
  }

  return (
    <div className="flex flex-col items-center py-6">
      <div className="mb-3 flex w-full items-center justify-between">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">🪙 {coins}</span>
        <span className="text-xs text-muted-foreground">{t("games.round").replace("{current}", (round + 1).toString()).replace("{total}", maxRounds.toString())}</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">{t("games.speed").replace("{val}", (Math.round(speed * 10) / 10).toString())}</span>
      </div>


      <div className="w-full max-w-[360px] rounded-2xl bg-card p-3 shadow-card">
        <div
          className="relative overflow-hidden rounded-xl"
          style={{ width, height, background: "linear-gradient(180deg, hsl(200 20% 97%), hsl(36 90% 92%))" }}
          onClick={jump}
        >
          <div className="absolute left-0 right-0" style={{ top: groundY, height: 4, background: "hsl(36 90% 55% / 0.25)" }} />

          <div className="absolute left-[70px] flex h-7 w-7 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-card" style={{ top: groundY + playerY - 26 }}>
            🐢
          </div>

          <div className="absolute flex h-5 w-5 items-center justify-center text-lg" style={{ left: coinX, top: groundY - 55 }}>
            🪙
          </div>

          <div className="absolute rounded-lg border bg-muted border-border" style={{ left: obX, top: groundY - 26, width: 20, height: 26 }} />
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <Button onClick={jump} className="h-12 w-40 rounded-xl gradient-primary text-primary-foreground border-0 font-semibold">{t("games.jump")}</Button>
        <Button onClick={() => setRound((r) => r + 1)} variant="outline" className="h-12 w-40 rounded-xl font-semibold">{t("games.next_round")}</Button>
      </div>

      <p className="mt-3 text-[11px] text-muted-foreground text-center max-w-[320px]">
        {t("games.one_action_tip_coin_run") || "One action game: just tap to jump. Early levels are slower and easier."}
      </p>

    </div>
  );
};

// ── Shared Components ──
const RoundInfo = ({ round, max, score }: { round: number; max: number; score: number }) => {
  const { t } = useTranslation();
  return (
    <div className="mb-4 flex items-center gap-4">
      <span className="text-xs text-muted-foreground">{t("games.round").replace("{current}", (round + 1).toString()).replace("{total}", max.toString())}</span>
      <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">⭐ {score}</span>
    </div>
  );
};


const GameComplete = ({
  gameId,
  level,
  scoreMode,
  score,
  max,
  label,
  onBack,
  onRetry,
}: {
  gameId: string;
  level: number;
  scoreMode: ScoreMode;
  score: number;
  max: number;
  label?: string;
  onBack: () => void;
  onRetry: () => void;
}) => {
  const { t } = useTranslation();
  const { activeProfile } = useProfiles();
  const progressKey = useMemo(() => activeProfile ? makeScopedKey(activeProfile.id, PROGRESS_KEY) : "", [activeProfile?.id]);

  if (!activeProfile) {
    return (
      <ScreenLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <AlertCircle className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <h2 className="mb-1 text-lg font-bold text-foreground">{t("common.no_profile_title") || "No Profile Selected"}</h2>
          <p className="mb-6 text-sm text-muted-foreground">{t("common.no_profile_desc") || "Please select or create a profile to play games."}</p>
          <Button onClick={() => navigate("/profiles")} className="rounded-xl px-6 py-3 gradient-primary text-primary-foreground font-semibold shadow-elevated">
            {t("common.go_to_profiles") || "Go to Profiles"}
          </Button>
        </div>
      </ScreenLayout>
    );
  }

  const [unlockedNext, setUnlockedNext] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);


  useEffect(() => {
    const all = loadProgress(progressKey);
    const current: GameProgress = all[gameId] ?? { unlockedLevel: 1, bestByLevel: {} };
    const prevBest = current.bestByLevel[level];
    const improved =
      prevBest === undefined
        ? true
        : scoreMode === "higherBetter"
          ? score > prevBest
          : score < prevBest;

    const nextUnlocked = Math.max(current.unlockedLevel, level + 1);
    const newUnlocked = clamp(nextUnlocked, 1, MAX_LEVEL);

    const updated: GameProgress = {
      unlockedLevel: newUnlocked,
      bestByLevel: { ...current.bestByLevel, ...(improved ? { [level]: score } : {}) },
    };

    all[gameId] = updated;
    saveProgress(progressKey, all);
    setUnlockedNext(newUnlocked > current.unlockedLevel);

    // Rewards: small, consistent star payout
    const base = 2;
    const bonus = improved ? 1 : 0;
    const difficultyBonus = level >= 7 ? 2 : level >= 4 ? 1 : 0;
    const earned = clamp(base + bonus + difficultyBonus, 1, 6);
    setStarsEarned(earned);
    const nextRewards = addStars(activeProfile.id, earned);
    unlockBadge(activeProfile.id, "first_game");
    if (nextRewards.stars >= 10) unlockBadge(activeProfile.id, "ten_stars");
    else if (nextRewards.stars >= 5) unlockBadge(activeProfile.id, "five_stars");
  }, [gameId, level, score, scoreMode]);

  return (
  <div className="flex flex-col items-center py-10 text-center">
    <Trophy className="mb-4 h-16 w-16 text-accent" />
    <h2 className="mb-2 text-xl font-bold text-foreground">{t("games.well_done")}</h2>

      <p className="mb-1 text-xs text-muted-foreground">{t("games.level").replace("{val}", level.toString())}</p>
    {label ? (
      <p className="mb-1 text-lg font-bold text-primary">{label}</p>
    ) : (
      <p className="mb-1 text-3xl font-extrabold text-primary">{score}/{max}</p>
    )}
      {unlockedNext && level < MAX_LEVEL && (
        <p className="mt-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {t("common.unlocked") || "Unlocked"} {t("games.level").replace("{val}", (level + 1).toString())}!
        </p>
      )}
      {starsEarned > 0 && (
        <p className="mt-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-foreground">+{starsEarned} ⭐ {t("common.stars") || "Stars"}</p>
      )}
    <div className="mt-4 flex gap-3">
      <Button onClick={onRetry} variant="outline" className="rounded-xl gap-2"><RotateCcw className="h-4 w-4" /> {t("games.try_again")}</Button>
        <Button onClick={onBack} className="rounded-xl gradient-primary text-primary-foreground border-0">{t("games.back")}</Button>
    </div>

  </div>
);
};

const LevelSelect = ({
  game,
  unlockedLevel,
  bestByLevel,
  onPick,
  onBack,
}: {
  game: Game;
  unlockedLevel: number;
  bestByLevel: Record<number, number | undefined>;
  onPick: (level: number) => void;
  onBack: () => void;
}) => {
  const { t } = useTranslation();
  return (

    <div className="py-2">
      <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-primary font-bold">
        <ArrowLeft className="h-4 w-4" /> {t("games.back_to_games")}
      </button>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="mb-1 text-lg font-bold text-foreground">{t(game.titleKey)}</h2>
          <p className="text-xs text-muted-foreground">{t(game.descKey)}</p>
        </div>
        <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-bold text-muted-foreground">
          {t("common.unlocked") || "Unlocked"}: {unlockedLevel}/{MAX_LEVEL}
        </span>
      </div>


      <div className="grid grid-cols-2 gap-3">
        {levels.map((lvl) => {
          const locked = lvl > unlockedLevel;
          const best = bestByLevel[lvl];
          return (
            <button
              key={lvl}
              disabled={locked}
              onClick={() => onPick(lvl)}
              className={`rounded-2xl border bg-card p-4 text-left shadow-card transition-all ${
                locked ? "opacity-50" : "hover:shadow-card-hover"
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">{t("games.level").replace("{val}", lvl.toString())}</span>
                <span className="text-[10px] font-bold text-muted-foreground">
                  {locked ? t("common.locked") : t("common.play")}
                </span>
              </div>
              <div className="text-[11px] font-medium text-muted-foreground">
                {best === undefined ? (
                  <span>{t("games.no_best")}</span>
                ) : (
                  <span>{t("games.best")}: {best}{game.scoreMode === "lowerBetter" ? ` ${t("games.memory_cards.moves").split(":")[0].toLowerCase()}` : ""}</span>
                )}
              </div>
            </button>

          );
        })}
      </div>
    </div>
  );
};

// ── Main Screen ──
const TherapyGamesScreen = () => {
  const { t } = useTranslation();
  const { activeProfile } = useProfiles();
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [progress, setProgress] = useState<Record<string, GameProgress>>({});

  const progressKey = useMemo(() => makeScopedKey(activeProfile.id, PROGRESS_KEY), [activeProfile.id]);

  useEffect(() => {
    setProgress(loadProgress(progressKey));
    const onStorage = (e: StorageEvent) => {
      if (e.key === progressKey) setProgress(loadProgress(progressKey));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [progressKey]);

  const backToList = () => { setActiveGameId(null); setActiveLevel(null); setProgress(loadProgress(progressKey)); };
  const backToLevels = () => { setActiveLevel(null); setProgress(loadProgress(progressKey)); };

  const renderGame = () => {
    const onBack = () => backToLevels();
    const level = activeLevel ?? 1;
    switch (activeGameId) {
      case "eye-contact": return <EyeContactGame level={level} onBack={onBack} />;
      case "emotion-match": return <EmotionMatchGame level={level} onBack={onBack} />;
      case "sound-imitation": return <PatternGame level={level} onBack={onBack} />;
      case "focus-game": return <FocusGame level={level} onBack={onBack} />;
      case "color-sort": return <ColorSortGame level={level} onBack={onBack} />;
      case "memory-cards": return <MemoryCardsGame level={level} onBack={onBack} />;
      case "counting": return <CountingGame level={level} onBack={onBack} />;
      case "simon-says": return <SimonSaysGame level={level} onBack={onBack} />;
      case "odd-one-out": return <OddOneOutGame level={level} onBack={onBack} />;
      case "quick-tap": return <QuickTapGame level={level} onBack={onBack} />;
      case "star-hop": return <StarHopGame level={level} onBack={onBack} />;
      case "coin-run": return <CoinRunGame level={level} onBack={onBack} />;
      default: return null;
    }


  };

  return (
    <ScreenLayout>
      <AnimatePresence mode="wait">
        {activeGameId && activeLevel ? (
          <motion.div key="play" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="mb-4 flex items-center justify-between">
              <button onClick={backToLevels} className="flex items-center gap-2 text-sm text-primary font-medium">
                <ArrowLeft className="h-4 w-4" /> {t("navigator.levels") || "Levels"}
            </button>
              <span className="rounded-full bg-secondary px-2 py-1 text-[10px] text-muted-foreground">{t("games.level").replace("{val}", activeLevel.toString())}</span>
            </div>

            {renderGame()}
          </motion.div>
        ) : activeGameId ? (
          <motion.div key="levels" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            {(() => {
              const game = games.find((g) => g.id === activeGameId);
              if (!game) return null;
              const gp = progress[activeGameId] ?? { unlockedLevel: 1, bestByLevel: {} };
              return (
                <LevelSelect
                  game={game}
                  unlockedLevel={gp.unlockedLevel ?? 1}
                  bestByLevel={gp.bestByLevel ?? {}}
                  onPick={(lvl) => setActiveLevel(lvl)}
                  onBack={backToList}
                />
              );
            })()}
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h1 className="mb-1 text-xl font-bold text-foreground">🎮 {t("games.title")}</h1>
            <p className="mb-5 text-xs text-muted-foreground">{t("games.subtitle")}</p>


            <div className="mb-4 grid grid-cols-2 gap-3">
              {games.map((game, i) => (
                <motion.button
                  key={game.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => setActiveGameId(game.id)}
                  className="flex flex-col items-center rounded-2xl bg-card p-4 shadow-card text-center transition-shadow hover:shadow-card-hover"
                >
                  <div className={`mb-2 flex h-12 w-12 items-center justify-center rounded-2xl ${game.bgColor}`}>
                    <game.icon className={`h-6 w-6 ${game.color}`} />
                  </div>
                  <h3 className="mb-1 text-xs font-semibold text-foreground">{t(game.titleKey)}</h3>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">{t(`home.features.${game.category.toLowerCase()}`) || game.category}</span>
                  <span className="mt-2 text-[10px] text-muted-foreground">
                    {t("common.unlocked") || "Unlocked"} {progress[game.id]?.unlockedLevel ?? 1}/{MAX_LEVEL}
                  </span>
                </motion.button>

              ))}
            </div>

            <div className="rounded-2xl bg-secondary/40 p-5 mt-4 border border-border/50">
              <p className="text-[11px] leading-relaxed text-muted-foreground font-medium italic">
                💡 <strong className="text-secondary-foreground">{t("home.today_quote") || "Tip"}:</strong> {t("games.tips.0")}
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </ScreenLayout>
  );
};

export default TherapyGamesScreen;
