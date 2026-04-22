import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { TrendingUp, TrendingDown, Minus, Activity, Brain, Eye, MessageCircle, Users, Calendar } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import { getHistory, StoredScreening } from "@/lib/history";

const ProgressDashboard = () => {
  const navigate = useNavigate();
  const [history] = useState<StoredScreening[]>(getHistory);
  const [period, setPeriod] = useState<"all" | "month" | "week">("all");

  const filtered = useMemo(() => {
    const now = Date.now();
    const ms = period === "week" ? 7 * 86400000 : period === "month" ? 30 * 86400000 : Infinity;
    return history.filter((s) => now - new Date(s.timestamp).getTime() < ms);
  }, [history, period]);

  const trendData = useMemo(
    () =>
      [...filtered].reverse().map((s, i) => ({
        label: new Date(s.timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        overall: s.overallScore,
        facial: s.facialScore,
        behavioral: s.behavioralScore,
      })),
    [filtered]
  );

  const latest = filtered[0];
  const previous = filtered[1];

  const getTrend = (current?: number, prev?: number) => {
    if (!current || !prev) return "neutral";
    if (current < prev) return "improving";
    if (current > prev) return "worsening";
    return "neutral";
  };

  const overallTrend = getTrend(latest?.overallScore, previous?.overallScore);

  const radarData = latest
    ? [
        { domain: "Facial", value: latest.facialScore },
        { domain: "Behavioral", value: latest.behavioralScore },
        { domain: "Overall", value: latest.overallScore },
        { domain: "Social", value: Math.round((latest.behavioralScore * 0.8 + latest.facialScore * 0.2)) },
        { domain: "Communication", value: Math.round((latest.behavioralScore * 0.6 + latest.facialScore * 0.4)) },
      ]
    : [];

  const weeklyAvg = useMemo(() => {
    if (filtered.length < 2) return null;
    const weeks: Record<string, number[]> = {};
    filtered.forEach((s) => {
      const d = new Date(s.timestamp);
      const weekKey = `W${Math.ceil(d.getDate() / 7)}-${d.toLocaleDateString(undefined, { month: "short" })}`;
      if (!weeks[weekKey]) weeks[weekKey] = [];
      weeks[weekKey].push(s.overallScore);
    });
    return Object.entries(weeks)
      .map(([week, scores]) => ({
        week,
        avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      }))
      .slice(-8);
  }, [filtered]);

  if (history.length === 0) {
    return (
      <ScreenLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Activity className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <h2 className="mb-1 text-lg font-bold text-foreground">No Data Yet</h2>
          <p className="mb-6 text-sm text-muted-foreground">Complete screenings to see your progress dashboard.</p>
          <button onClick={() => navigate("/capture")} className="rounded-xl px-6 py-3 gradient-primary text-primary-foreground font-semibold shadow-elevated">
            Start Screening
          </button>
        </div>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <h1 className="mb-1 text-xl font-bold text-foreground">Progress Dashboard</h1>
      <p className="mb-4 text-xs text-muted-foreground">Track development over time</p>

      {/* Period Filter */}
      <div className="mb-5 flex gap-2">
        {(["week", "month", "all"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`relative rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
              period === p ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {period === p && (
              <motion.div layoutId="period-tab" className="absolute inset-0 rounded-lg bg-primary/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
            )}
            <span className="relative z-10 capitalize">{p === "all" ? "All Time" : `This ${p}`}</span>
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-card p-3 shadow-card text-center">
          <Eye className="mx-auto mb-1 h-4 w-4 text-accent" />
          <div className="text-lg font-bold text-foreground">{latest?.facialScore ?? "—"}%</div>
          <div className="text-[10px] text-muted-foreground">Facial</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-xl bg-card p-3 shadow-card text-center">
          <Brain className="mx-auto mb-1 h-4 w-4 text-primary" />
          <div className="text-lg font-bold text-foreground">{latest?.behavioralScore ?? "—"}%</div>
          <div className="text-[10px] text-muted-foreground">Behavioral</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-xl bg-card p-3 shadow-card text-center">
          <div className="mx-auto mb-1 flex h-4 w-4 items-center justify-center">
            {overallTrend === "improving" ? (
              <TrendingDown className="h-4 w-4 text-severity-normal" />
            ) : overallTrend === "worsening" ? (
              <TrendingUp className="h-4 w-4 text-destructive" />
            ) : (
              <Minus className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
          <div className="text-lg font-bold text-foreground">{latest?.overallScore ?? "—"}%</div>
          <div className="text-[10px] text-muted-foreground">Overall</div>
        </motion.div>
      </div>

      {/* Trend Chart */}
      {trendData.length > 1 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-4 rounded-xl bg-card p-4 shadow-card">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <TrendingUp className="h-4 w-4 text-primary" />
            Score Trend
          </h3>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="gradOverall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(174, 60%, 40%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(174, 60%, 40%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(200, 20%, 88%)" />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px", backgroundColor: "hsl(0, 0%, 100%)", border: "1px solid hsl(200, 20%, 88%)" }} />
                <Area type="monotone" dataKey="overall" stroke="hsl(174, 60%, 40%)" strokeWidth={2} fill="url(#gradOverall)" name="Overall" />
                <Line type="monotone" dataKey="facial" stroke="hsl(36, 90%, 55%)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Facial" />
                <Line type="monotone" dataKey="behavioral" stroke="hsl(210, 50%, 55%)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Behavioral" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Radar Chart */}
      {latest && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-4 rounded-xl bg-card p-4 shadow-card">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Activity className="h-4 w-4 text-primary" />
            Development Profile
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(200, 20%, 88%)" />
                <PolarAngleAxis dataKey="domain" tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 8 }} />
                <Radar name="Score" dataKey="value" stroke="hsl(174, 60%, 40%)" fill="hsl(174, 60%, 40%)" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Weekly Summary */}
      {weeklyAvg && weeklyAvg.length > 1 && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-4 rounded-xl bg-card p-4 shadow-card">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Calendar className="h-4 w-4 text-primary" />
            Weekly Summary
          </h3>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyAvg}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(200, 20%, 88%)" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Line type="monotone" dataKey="avg" stroke="hsl(174, 60%, 40%)" strokeWidth={2} dot={{ r: 4, fill: "hsl(174, 60%, 40%)" }} name="Avg Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Insights */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-xl bg-secondary p-4">
        <h3 className="mb-2 text-sm font-semibold text-foreground">📊 Insights</h3>
        <ul className="space-y-1.5 text-xs text-muted-foreground">
          <li>• {filtered.length} screening{filtered.length !== 1 ? "s" : ""} recorded</li>
          {overallTrend === "improving" && <li className="text-severity-normal">• ✅ Scores are improving — great progress!</li>}
          {overallTrend === "worsening" && <li className="text-destructive">• ⚠️ Recent scores increased — consider professional consultation</li>}
          {overallTrend === "neutral" && <li>• Scores are stable</li>}
          {filtered.length >= 3 && <li>• Keep screening regularly for better trend analysis</li>}
        </ul>
      </motion.div>
    </ScreenLayout>
  );
};

export default ProgressDashboard;
