import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Heart, Wrench } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import CalmModeScreen from "./CalmModeScreen";
import CalmToolkitScreen from "./CalmToolkitScreen";

type Tab = "now" | "toolkit";

const CalmScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialTab = useMemo<Tab>(() => {
    const params = new URLSearchParams(location.search);
    return params.get("tab") === "toolkit" ? "toolkit" : "now";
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
          <h1 className="text-xl font-black text-foreground tracking-tight">Calm</h1>
          <p className="text-xs font-medium text-muted-foreground">
            Soothe in the moment, or set up support cards
          </p>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-secondary/60 p-1 shadow-inner">
        <button
          onClick={() => setTab("now")}
          data-testid="tab-calm-now"
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all ${
            tab === "now"
              ? "bg-card text-primary shadow-card"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Heart className="h-4 w-4" /> Calm Now
        </button>
        <button
          onClick={() => setTab("toolkit")}
          data-testid="tab-calm-toolkit"
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all ${
            tab === "toolkit"
              ? "bg-card text-primary shadow-card"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Wrench className="h-4 w-4" /> Toolkit
        </button>
      </div>

      {tab === "now" ? <CalmModeScreen embedded /> : <CalmToolkitScreen embedded />}
    </ScreenLayout>
  );
};

export default CalmScreen;
