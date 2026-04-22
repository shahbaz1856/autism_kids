import { useMemo, useState } from "react";
import { ArrowLeft, Hand, ListChecks, Smile, Shuffle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useProfiles } from "@/context/ProfileContext";
import { makeScopedKey } from "@/lib/profileStore";

type FirstThen = { first: string; then: string };
type Choice = { id: string; emoji: string; label: string };

const FIRST_THEN_KEY = "calm_first_then_v1";
const CHOICES_KEY = "calm_choices_v1";

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJson<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

const CalmToolkitScreen = ({ embedded = false }: { embedded?: boolean } = {}) => {
  const navigate = useNavigate();
  const { activeProfile } = useProfiles();
  const firstThenKey = useMemo(() => makeScopedKey(activeProfile.id, FIRST_THEN_KEY), [activeProfile.id]);
  const choicesKey = useMemo(() => makeScopedKey(activeProfile.id, CHOICES_KEY), [activeProfile.id]);

  const [firstThen, setFirstThen] = useState<FirstThen>(() => loadJson(firstThenKey, { first: "🧸 Put toys away", then: "⭐ Play a game" }));
  const [choices, setChoices] = useState<Choice[]>(() =>
    loadJson(choicesKey, [
      { id: "water", emoji: "💧", label: "Water" },
      { id: "hug", emoji: "🤗", label: "Hug" },
      { id: "break", emoji: "🧘", label: "Quiet break" },
      { id: "toy", emoji: "🧸", label: "Toy" },
    ])
  );
  const [newEmoji, setNewEmoji] = useState("✅");
  const [newLabel, setNewLabel] = useState("");

  const persistFirstThen = (next: FirstThen) => { setFirstThen(next); saveJson(firstThenKey, next); };
  const persistChoices = (next: Choice[]) => { setChoices(next); saveJson(choicesKey, next); };

  const emotions = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😐", label: "Okay" },
    { emoji: "😟", label: "Worried" },
    { emoji: "😡", label: "Angry" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😴", label: "Tired" },
  ];

  const Wrapper = ({ children }: { children: import("react").ReactNode }) =>
    embedded ? <>{children}</> : <ScreenLayout>{children}</ScreenLayout>;

  return (
    <Wrapper>
      {!embedded && (
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-card shadow-card">
            <ArrowLeft className="h-4 w-4 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">Calm Toolkit</h1>
            <p className="text-xs text-muted-foreground">{activeProfile.name} • quick support cards</p>
          </div>
        </div>
      )}

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Hand className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">First–Then</p>
          </div>
          <p className="text-xs text-muted-foreground mb-3">A simple way to reduce anxiety and improve cooperation.</p>
          <div className="grid grid-cols-2 gap-2">
            <Input value={firstThen.first} onChange={(e) => persistFirstThen({ ...firstThen, first: e.target.value })} className="rounded-xl" />
            <Input value={firstThen.then} onChange={(e) => persistFirstThen({ ...firstThen, then: e.target.value })} className="rounded-xl" />
          </div>
          <div className="mt-3 rounded-xl bg-secondary p-3 text-center">
            <p className="text-xs text-muted-foreground mb-1">Show the child</p>
            <p className="text-sm font-extrabold text-foreground">FIRST: {firstThen.first}</p>
            <p className="text-sm font-extrabold text-foreground">THEN: {firstThen.then}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <ListChecks className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Choice Board</p>
          </div>
          <p className="text-xs text-muted-foreground mb-3">Offer 2–4 simple choices to reduce meltdowns.</p>
          <div className="grid grid-cols-2 gap-2">
            {choices.map((c) => (
              <button
                key={c.id}
                className="rounded-2xl bg-card p-4 shadow-card text-left hover:shadow-card-hover transition-shadow"
                onClick={() => {}}
              >
                <div className="text-2xl mb-1">{c.emoji}</div>
                <p className="text-xs font-semibold text-foreground">{c.label}</p>
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Input value={newEmoji} onChange={(e) => setNewEmoji(e.target.value)} className="rounded-xl" />
            <Input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Choice label" className="rounded-xl col-span-2" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button
              onClick={() => {
                const t = newLabel.trim();
                if (!t) return;
                persistChoices([{ id: crypto.randomUUID(), emoji: newEmoji.trim() || "✅", label: t }, ...choices].slice(0, 8));
                setNewLabel("");
              }}
              className="rounded-xl gradient-primary text-primary-foreground border-0"
            >
              Add
            </Button>
            <Button
              onClick={() => persistChoices([...choices].sort(() => Math.random() - 0.5))}
              variant="outline"
              className="rounded-xl gap-2"
            >
              <Shuffle className="h-4 w-4" /> Shuffle
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-card">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Smile className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Emotion Check</p>
          </div>
          <p className="text-xs text-muted-foreground mb-3">Point to how you feel.</p>
          <div className="grid grid-cols-3 gap-2">
            {emotions.map((e) => (
              <div key={e.label} className="rounded-2xl bg-card p-4 shadow-card text-center">
                <div className="text-2xl">{e.emoji}</div>
                <p className="mt-1 text-[11px] font-semibold text-foreground">{e.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </ScreenLayout>
  );
};

export default CalmToolkitScreen;

