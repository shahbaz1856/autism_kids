import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { RotateCcw, Brain, Eye, ClipboardList, AlertTriangle, History, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import { useScreening, SeverityLevel } from "@/context/ScreeningContext";
import { saveScreening } from "@/lib/history";
import { exportResultAsPDF, shareResultAsPDF } from "@/lib/exportPdf";
import { useTranslation } from "@/hooks/useTranslation";

const ResultsScreen = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { result, resetScreening } = useScreening();
  const savedRef = useRef(false);

  // Save result to history on mount
  useEffect(() => {
    if (result && !savedRef.current) {
      savedRef.current = true;
      saveScreening(result);
    }
  }, [result]);

  if (!result) {
    return (
      <ScreenLayout>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="mb-4 text-muted-foreground font-medium">{t("results.no_results")}</p>
          <Button onClick={() => navigate("/")} variant="outline" className="rounded-xl px-8">
            {t("results.start_screening")}
          </Button>
        </div>
      </ScreenLayout>
    );
  }

  // Configuration for severity colors and backgrounds
  const severityColors: Record<SeverityLevel, { color: string; bg: string }> = {
    Normal: { color: "text-severity-normal", bg: "bg-severity-normal" },
    Mild: { color: "text-severity-mild", bg: "bg-severity-mild" },
    Moderate: { color: "text-severity-moderate", bg: "bg-severity-moderate" },
    Severe: { color: "text-severity-severe", bg: "bg-severity-severe" },
  };

  const colorConfig = severityColors[result.severity];
  // Access translated text from dictionary
  const translatedSeverity = t(`results.severity.${result.severity}`) as any;

  const handleNewScreening = () => {
    resetScreening();
    navigate("/");
  };

  return (
    <ScreenLayout>
      <div className="mb-6">
        <h1 className="mb-1 text-2xl font-bold text-foreground">{t("results.title")}</h1>
        <p className="text-xs text-muted-foreground opacity-80">
          {result.timestamp.toLocaleDateString(language === "ur" ? "ur-PK" : "en-US", {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>

      {/* Severity Badge */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-6 flex flex-col items-center rounded-3xl bg-card p-8 shadow-card border border-border/40"
      >
        <div className={`mb-4 flex h-24 w-24 items-center justify-center rounded-full ${colorConfig.bg}/10 ring-4 ring-offset-4 ring-background ${colorConfig.color.replace("text-", "ring-")}/20`}>
          <span className={`text-4xl font-black ${colorConfig.color}`}>
            {result.overallScore}
          </span>
        </div>
        <div className={`mb-3 rounded-full px-6 py-1.5 ${colorConfig.bg}/10`}>
          <span className={`text-base font-black uppercase tracking-wider ${colorConfig.color}`}>
            {translatedSeverity.label}
          </span>
        </div>
        <p className="text-center text-sm font-medium text-foreground leading-relaxed px-2">
          {translatedSeverity.desc}
        </p>
      </motion.div>

      {/* Score Breakdown */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-card p-5 shadow-card border border-border/30">
          <div className="mb-2 flex items-center gap-2">
            <div className="p-1 rounded-lg bg-primary/10">
              <Eye className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs font-bold text-foreground">{t("results.facial_analysis")}</span>
          </div>
          <div className="text-3xl font-black text-foreground">{result.facialScore}%</div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary/50">
            <motion.div
              className="h-full rounded-full gradient-primary"
              initial={{ width: 0 }}
              animate={{ width: `${result.facialScore}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            />
          </div>
        </div>
        
        <div className="rounded-2xl bg-card p-5 shadow-card border border-border/30">
          <div className="mb-2 flex items-center gap-2">
            <div className="p-1 rounded-lg bg-primary/10">
              <ClipboardList className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs font-bold text-foreground">{t("results.behavioral")}</span>
          </div>
          <div className="text-3xl font-black text-foreground">{result.behavioralScore}%</div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary/50">
            <motion.div
              className="h-full rounded-full gradient-primary"
              initial={{ width: 0 }}
              animate={{ width: `${result.behavioralScore}%` }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Guidance */}
      <div className="mb-6 rounded-2xl bg-card p-5 shadow-card border border-border/30">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Brain className="h-4 w-4 text-primary" />
          </div>
          {t("results.next_steps")}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground font-medium">{translatedSeverity.guidance}</p>
      </div>

      {/* Disclaimer */}
      <div className="mb-8 flex items-start gap-3 rounded-2xl bg-secondary/50 p-4 border border-border/50">
        <div className="p-1 rounded-lg bg-accent/10">
          <AlertTriangle className="h-4 w-4 shrink-0 text-accent" />
        </div>
        <p className="text-[11px] leading-relaxed text-muted-foreground font-medium italic">
          {t("results.disclaimer")}
        </p>
      </div>

      <div className="flex flex-col gap-3 pb-6">
        <div className="grid grid-cols-4 gap-3">
          <Button
            onClick={() => navigate("/history")}
            variant="secondary"
            className="h-14 rounded-2xl shadow-card active:scale-[0.95] transition-all"
            title="History"
          >
            <History className="h-6 w-6" />
          </Button>
          <Button
            onClick={() => exportResultAsPDF(result)}
            variant="secondary"
            className="h-14 rounded-2xl shadow-card active:scale-[0.95] transition-all"
            title="Download PDF"
          >
            <Download className="h-6 w-6" />
          </Button>
          <Button
            onClick={() => shareResultAsPDF(result)}
            variant="secondary"
            className="h-14 col-span-2 gap-3 rounded-2xl shadow-card font-bold active:scale-[0.95] transition-all"
          >
            <Share2 className="h-5 w-5" />
            {t("results.share")}
          </Button>
        </div>
        
        <Button
          onClick={handleNewScreening}
          className="w-full h-16 gap-3 rounded-2xl gradient-primary text-primary-foreground border-0 text-base font-extrabold shadow-elevated active:scale-[0.98] transition-all"
          size="lg"
        >
          <RotateCcw className="h-6 w-6" />
          {t("results.new_screening")}
        </Button>
      </div>
    </ScreenLayout>
  );
};

export default ResultsScreen;
