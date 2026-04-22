import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, ListChecks, Clock } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import VisualScheduleScreen from "./VisualScheduleScreen";
import RoutineBuilderScreen from "./RoutineBuilderScreen";

type Tab = "simple" | "timed";

const ScheduleScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialTab = useMemo<Tab>(() => {
    const params = new URLSearchParams(location.search);
    return params.get("tab") === "timed" ? "timed" : "simple";
  }, [location.search]);
  const [tab, setTab] = useState<Tab>(initialTab);

  return (
    <ScreenLayout>
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-card shadow-card hover:bg-secondary transition-colors"
          data-testid="button-back"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-black text-foreground tracking-tight">Schedule</h1>
          <p className="text-xs font-medium text-muted-foreground">
            Pick a simple checklist or a time-based routine
          </p>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-secondary/60 p-1 shadow-inner">
        <button
          onClick={() => setTab("simple")}
          data-testid="tab-schedule-simple"
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all ${
            tab === "simple"
              ? "bg-card text-primary shadow-card"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <ListChecks className="h-4 w-4" /> Simple list
        </button>
        <button
          onClick={() => setTab("timed")}
          data-testid="tab-schedule-timed"
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all ${
            tab === "timed"
              ? "bg-card text-primary shadow-card"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Clock className="h-4 w-4" /> Time-based
        </button>
      </div>

      {tab === "simple" ? <VisualScheduleScreen embedded /> : <RoutineBuilderScreen embedded />}
    </ScreenLayout>
  );
};

export default ScheduleScreen;
