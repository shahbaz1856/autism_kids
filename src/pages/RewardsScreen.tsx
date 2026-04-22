import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Award, Star, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useProfiles } from "@/context/ProfileContext";
import { getRewards, setRewards, type BadgeId } from "@/lib/rewardsStore";

const BADGES: { id: BadgeId; title: string; desc: string; emoji: string }[] = [
  { id: "first_game", title: "First Play", desc: "Completed a game level", emoji: "🎮" },
  { id: "five_stars", title: "5 Stars", desc: "Earned 5 total stars", emoji: "⭐" },
  { id: "ten_stars", title: "10 Stars", desc: "Earned 10 total stars", emoji: "🌟" },
  { id: "schedule_first", title: "Schedule Starter", desc: "Completed a schedule step", emoji: "🗓️" },
  { id: "sleep_story_listener", title: "Story Listener", desc: "Listened to a sleep story", emoji: "📖" },
];

const RewardsScreen = () => {
  const navigate = useNavigate();
  const { activeProfile } = useProfiles();
  const [stars, setStars] = useState(0);
  const [badges, setBadges] = useState<BadgeId[]>([]);

  const reload = () => {
    const r = getRewards(activeProfile.id);
    setStars(r.stars);
    setBadges(r.badges);
  };

  useEffect(() => { reload(); }, [activeProfile.id]);

  const earned = useMemo(() => new Set(badges), [badges]);

  return (
    <ScreenLayout>
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-card shadow-card">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-foreground">Rewards</h1>
          <p className="text-xs text-muted-foreground">{activeProfile.name} • Stars & badges</p>
        </div>
      </div>

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15">
            <Star className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">Stars</p>
            <p className="text-xs text-muted-foreground">Earn stars from games and routines</p>
          </div>
          <p className="text-2xl font-extrabold text-foreground">{stars}</p>
        </CardContent>
      </Card>

      <div className="mb-2 flex items-center gap-2">
        <Award className="h-4 w-4 text-primary" />
        <p className="text-sm font-semibold text-foreground">Badges</p>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {BADGES.map((b) => {
          const ok = earned.has(b.id);
          return (
            <div key={b.id} className={`rounded-xl p-3 shadow-card ${ok ? "bg-card" : "bg-secondary/60 opacity-70"}`}>
              <div className="text-2xl mb-1">{b.emoji}</div>
              <p className="text-xs font-semibold text-foreground">{b.title}</p>
              <p className="text-[10px] text-muted-foreground">{b.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button onClick={() => navigate("/therapy-games")} className="rounded-xl gradient-primary text-primary-foreground border-0">
          Play Games
        </Button>
        <Button
          onClick={() => {
            setRewards(activeProfile.id, { stars: 0, badges: [], updatedAt: new Date().toISOString() });
            reload();
          }}
          variant="outline"
          className="rounded-xl gap-2"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </Button>
      </div>
    </ScreenLayout>
  );
};

export default RewardsScreen;

