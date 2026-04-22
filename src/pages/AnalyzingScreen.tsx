import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Cpu, ClipboardList } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import { useScreening } from "@/context/ScreeningContext";
import { analyzeScreening } from "@/lib/analysis";
import { useTranslation } from "@/hooks/useTranslation";

const AnalyzingScreen = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { imageFile, answers, setResult } = useScreening();
  const [stage, setStage] = useState(0);

  const stages = [
    { label: t("analyzing.stage1"), icon: Cpu },
    { label: t("analyzing.stage2"), icon: Brain },
    { label: t("analyzing.stage3"), icon: ClipboardList },
    { label: t("analyzing.stage4"), icon: Brain },
  ];

  useEffect(() => {
    if (!imageFile || answers.length === 0) {
      navigate("/");
      return;
    }

    // Advance stage indicators on a timer for UX feedback
    const interval = setInterval(() => {
      setStage((s) => Math.min(s + 1, stages.length - 1));
    }, 2500);

    analyzeScreening(imageFile, answers).then((result) => {
      clearInterval(interval);
      setResult(result);
      navigate("/results");
    });

    return () => clearInterval(interval);
  }, []);

  const current = stages[stage];
  const StageIcon = current.icon;

  return (
    <ScreenLayout>
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          className="mb-8 flex h-24 w-24 items-center justify-center rounded-full gradient-primary shadow-elevated"
        >
          <StageIcon className="h-12 w-12 text-primary-foreground" />
        </motion.div>

        <h2 className="mb-3 text-2xl font-bold text-foreground">
          {t("analyzing.title")}
        </h2>
        
        <div className="min-h-[2rem]">
          <motion.p
            key={stage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-muted-foreground"
          >
            {current.label}
          </motion.p>
        </div>

        {/* Stage progress dots */}
        <div className="mt-8 flex gap-3">
          {stages.map((_, i) => (
            <div
              key={i}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                i <= stage ? "bg-primary scale-110 shadow-sm" : "bg-muted"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-2 w-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
            />
          ))}
        </div>

        <p className="mt-12 text-xs font-medium text-muted-foreground/60 italic px-8">
          {t("analyzing.privacy_msg")}
        </p>
      </div>
    </ScreenLayout>
  );
};

export default AnalyzingScreen;
