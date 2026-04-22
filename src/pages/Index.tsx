import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, ClipboardList, Shield, ArrowRight, ChevronRight, Gamepad2, Heart, ListChecks, BarChart3, Eye, CalendarClock, SmilePlus, Moon, Users, Award, Bell, LayoutList, Hand, SlidersHorizontal, Stethoscope, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import heroImage from "@/assets/hero-illustration.jpg";
import { useProfiles } from "@/context/ProfileContext";
import { useTranslation } from "@/hooks/useTranslation";

const Index = () => {
  const navigate = useNavigate();
  const { activeProfile } = useProfiles();
  const { t } = useTranslation();

  useEffect(() => {
    console.log("Index screen mounted");
  }, []);

  const steps = [


    { icon: Camera, title: t("home.steps.capture.title"), description: t("home.steps.capture.desc"), route: "/capture" },
    { icon: ClipboardList, title: t("home.steps.questionnaire.title"), description: t("home.steps.questionnaire.desc"), route: "/questionnaire" },
    { icon: Shield, title: t("home.steps.results.title"), description: t("home.steps.results.desc"), route: "/results" },
  ];

  const features = [
    { icon: Users, title: t("home.features.profiles"), description: t("home.features.profiles_desc"), route: "/profiles", color: "text-primary", bg: "bg-primary/10" },
    { icon: Gamepad2, title: t("home.features.games"), description: t("home.features.games_desc"), route: "/therapy-games", color: "text-primary", bg: "bg-primary/10" },
    { icon: Heart, title: t("home.features.calm"), description: t("home.features.calm_desc"), route: "/calm-mode", color: "text-destructive", bg: "bg-destructive/10" },
    { icon: Hand, title: t("home.features.toolkit"), description: t("home.features.toolkit_desc"), route: "/calm-toolkit", color: "text-accent", bg: "bg-accent/10" },
    { icon: ListChecks, title: t("home.features.tasks"), description: t("home.features.tasks_desc"), route: "/daily-tasks", color: "text-accent", bg: "bg-accent/10" },
    { icon: BarChart3, title: t("home.features.progress"), description: t("home.features.progress_desc"), route: "/progress", color: "text-[hsl(210,50%,55%)]", bg: "bg-[hsl(210,50%,55%)]/10" },
    { icon: Eye, title: t("home.features.sensory"), description: t("home.features.sensory_desc"), route: "/sensory-scanner", color: "text-primary", bg: "bg-primary/10" },
    { icon: CalendarClock, title: t("home.features.routine"), description: t("home.features.routine_desc"), route: "/routine-builder", color: "text-accent", bg: "bg-accent/10" },
    { icon: LayoutList, title: t("home.features.visual"), description: t("home.features.visual_desc"), route: "/visual-schedule", color: "text-primary", bg: "bg-primary/10" },
    { icon: SmilePlus, title: t("home.features.wellness"), description: t("home.features.wellness_desc"), route: "/parent-wellness", color: "text-destructive", bg: "bg-destructive/10" },
    { icon: Moon, title: t("home.features.sleep"), description: t("home.features.sleep_desc"), route: "/sleep", color: "text-[hsl(210,50%,55%)]", bg: "bg-[hsl(210,50%,55%)]/10" },
    { icon: Bell, title: t("home.features.reminders"), description: t("home.features.reminders_desc"), route: "/reminders", color: "text-accent", bg: "bg-accent/10" },
    { icon: Award, title: t("home.features.rewards"), description: t("home.features.rewards_desc"), route: "/rewards", color: "text-[hsl(210,50%,55%)]", bg: "bg-[hsl(210,50%,55%)]/10" },
    { icon: Shield, title: t("home.features.backup"), description: t("home.features.backup_desc"), route: "/backup", color: "text-primary", bg: "bg-primary/10" },
    { icon: Users, title: t("home.features.sibling"), description: t("home.features.sibling_desc"), route: "/sibling-guide", color: "text-primary", bg: "bg-primary/10" },
    { icon: Stethoscope, title: t("home.features.doctor_connect"), description: t("home.features.doctor_connect_desc"), route: "/doctor-connect", color: "text-primary", bg: "bg-primary/10" },
  ];


  return (
    <ScreenLayout>
      {/* Hero */}
      <div className="mb-6 overflow-hidden rounded-2xl shadow-card">
        <img src={heroImage} alt="Parent and child illustration" className="h-48 w-full object-cover" loading="lazy" />
      </div>

      <div className="mb-2 flex items-end justify-between gap-3">
        <h1 className="text-2xl font-bold text-foreground">{t("home.title")}</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => navigate("/settings")} className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary hover:bg-secondary/70 transition-colors">
            <SlidersHorizontal className="h-4 w-4 text-secondary-foreground" />
          </button>
          <button onClick={() => navigate("/profiles")} className="rounded-full bg-secondary px-3 py-1.5 text-[11px] font-bold text-secondary-foreground hover:bg-secondary/70 transition-colors">
            {activeProfile?.name || t("common.loading")}
          </button>
        </div>
      </div>
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
        {t("home.description")}
      </p>

      {/* Steps */}
      <div className="mb-6 space-y-3">
        {steps.map((step, i) => (
          <motion.button key={step.title} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
            onClick={() => navigate(step.route)}
            className="flex w-full items-center gap-3 rounded-xl bg-card p-4 shadow-card text-left transition-all hover:shadow-card-hover group active:scale-[0.98]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-primary">
              <step.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-foreground">{step.title}</h3>
              <p className="text-[11px] text-muted-foreground leading-tight">{step.description}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        ))}
      </div>

      {/* CTA */}
      <Button onClick={() => navigate("/capture")} className="w-full gap-2 gradient-primary text-primary-foreground border-0 h-13 text-base font-bold rounded-xl shadow-elevated transition-transform active:scale-[0.98]" size="lg">
        {t("home.start_screening")} <ArrowRight className="h-4 w-4" />
      </Button>

      {/* Quick Features */}
      <div className="mt-8 mb-4">
        <h2 className="mb-4 text-sm font-bold text-foreground flex items-center gap-2">
          <span className="w-1 h-4 bg-primary rounded-full"></span>
          {t("home.tools_title")}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {features.map((feat, i) => (
            <motion.button key={feat.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
            onClick={() => {
              console.log("Navigating to:", feat.route);
              navigate(feat.route);
            }}
            className="flex items-center gap-3 rounded-xl bg-card p-3 shadow-card text-left transition-all hover:shadow-card-hover active:scale-[0.96]"

            >
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${feat.bg}`}>
                <feat.icon className={`h-4.5 w-4.5 ${feat.color}`} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[11px] font-bold text-foreground truncate">{feat.title}</h3>
                <p className="text-[9px] text-muted-foreground truncate">{feat.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 rounded-xl bg-secondary/50 p-4 border border-border/50">
        <p className="text-[10px] leading-relaxed text-muted-foreground italic">
          <strong className="text-foreground not-italic font-bold">Disclaimer:</strong> {t("home.disclaimer")}
        </p>
      </div>
    </ScreenLayout>
  );
};

export default Index;
