import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, TrendingUp, Trash2, Clock, ChevronRight } from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import { getHistory, deleteScreening, clearHistory, StoredScreening } from "@/lib/history";
import { SeverityLevel } from "@/context/ScreeningContext";

const severityColors: Record<SeverityLevel, string> = {
  Normal: "hsl(150, 60%, 45%)",
  Mild: "hsl(45, 85%, 50%)",
  Moderate: "hsl(25, 90%, 55%)",
  Severe: "hsl(0, 72%, 55%)",
};

const HistoryScreen = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<StoredScreening[]>(getHistory);
  const [activeTab, setActiveTab] = useState<"timeline" | "charts">("timeline");

  const handleDelete = (id: string) => {
    deleteScreening(id);
    setHistory(getHistory());
  };

  const handleClearAll = () => {
    clearHistory();
    setHistory([]);
  };

  // Chart data
  const trendData = useMemo(
    () =>
      [...history]
        .reverse()
        .map((s, i) => ({
          index: i + 1,
          label: new Date(s.timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
          overall: s.overallScore,
          facial: s.facialScore,
          behavioral: s.behavioralScore,
        })),
    [history]
  );

  const severityDistribution = useMemo(() => {
    const counts: Record<SeverityLevel, number> = { Normal: 0, Mild: 0, Moderate: 0, Severe: 0 };
    history.forEach((s) => counts[s.severity]++);
    return Object.entries(counts)
      .filter(([, v]) => v > 0)
      .map(([name, value]) => ({ name, value, color: severityColors[name as SeverityLevel] }));
  }, [history]);

  if (history.length === 0) {
    return (
      <ScreenLayout>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <BarChart3 className="mb-4 h-12 w-12 text-muted-foreground/40" />
          <h2 className="mb-1 text-lg font-bold text-foreground">No Screenings Yet</h2>
          <p className="mb-6 text-sm text-muted-foreground">
            Complete your first screening to start tracking progress.
          </p>
          <Button onClick={() => navigate("/capture")} className="rounded-xl gradient-primary text-primary-foreground border-0 shadow-elevated">
            Start Screening
          </Button>
        </div>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Progress</h1>
          <p className="text-xs text-muted-foreground">{history.length} screening{history.length !== 1 ? "s" : ""} recorded</p>
        </div>
        <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-xs text-muted-foreground">
          Clear All
        </Button>
      </div>

      {/* Tabs */}
      <div className="mb-5 flex gap-2">
        {(["timeline", "charts"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="history-tab"
                className="absolute inset-0 rounded-lg bg-primary/10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 capitalize">{tab}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "charts" ? (
          <motion.div
            key="charts"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            {/* Score Trend Line Chart */}
            <div className="rounded-xl bg-card p-4 shadow-card">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <TrendingUp className="h-4 w-4 text-primary" />
                Score Trend
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(200, 20%, 88%)" />
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(0, 0%, 100%)",
                        border: "1px solid hsl(200, 20%, 88%)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Line type="monotone" dataKey="overall" stroke="hsl(174, 60%, 40%)" strokeWidth={2} dot={{ r: 4 }} name="Overall" />
                    <Line type="monotone" dataKey="facial" stroke="hsl(36, 90%, 55%)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Facial" />
                    <Line type="monotone" dataKey="behavioral" stroke="hsl(210, 50%, 55%)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Behavioral" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Severity Distribution */}
            <div className="rounded-xl bg-card p-4 shadow-card">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <BarChart3 className="h-4 w-4 text-primary" />
                Severity Distribution
              </h3>
              <div className="flex items-center gap-4">
                <div className="h-36 w-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={severityDistribution} cx="50%" cy="50%" innerRadius={30} outerRadius={55} paddingAngle={3} dataKey="value">
                        {severityDistribution.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-col gap-1.5">
                  {severityDistribution.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-xs text-foreground">{entry.name}</span>
                      <span className="text-xs font-bold text-muted-foreground">{entry.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Score Comparison Bar */}
            {history.length >= 2 && (
              <div className="rounded-xl bg-card p-4 shadow-card">
                <h3 className="mb-3 text-sm font-semibold text-foreground">Recent Comparison</h3>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trendData.slice(-5)}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(200, 20%, 88%)" />
                      <XAxis dataKey="label" tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(210, 10%, 50%)" }} />
                      <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                      <Bar dataKey="facial" fill="hsl(36, 90%, 55%)" radius={[4, 4, 0, 0]} name="Facial" />
                      <Bar dataKey="behavioral" fill="hsl(174, 60%, 40%)" radius={[4, 4, 0, 0]} name="Behavioral" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-2"
          >
            {history.map((entry, i) => {
              const date = new Date(entry.timestamp);
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex items-center gap-3 rounded-xl bg-card p-3 shadow-card"
                >
                  {/* Severity dot */}
                  <div
                    className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${severityColors[entry.severity]}20` }}
                  >
                    <span className="text-sm font-bold" style={{ color: severityColors[entry.severity] }}>
                      {entry.overallScore}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{entry.severity}</span>
                      {entry.childName && (
                        <span className="truncate rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                          {entry.childName}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {date.toLocaleDateString()} · {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="shrink-0 rounded-lg p-2 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/40" />
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenLayout>
  );
};

export default HistoryScreen;
