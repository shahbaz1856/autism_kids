import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Camera, ClipboardList, Shield, ArrowRight, ChevronRight, Gamepad2, Heart, ListChecks,
  BarChart3, Eye, CalendarClock, SmilePlus, Moon, Users, Award, Bell, LayoutList, Hand,
  SlidersHorizontal, Stethoscope, Sparkles,
} from "lucide-react";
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
      {/* Top bar */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary shadow-card">
            <Sparkles className="h-4.5 w-4.5 text-primary-foreground" strokeWidth={2.4} />
          </div>
          <div className="leading-tight">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Kind Minds</p>
            <p className="text-[13px] font-bold text-foreground" data-testid="text-active-profile">
              Hi, {activeProfile?.name || "there"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/profiles")}
            data-testid="button-profiles"
            className="flex h-9 items-center gap-1.5 rounded-full bg-secondary px-3 text-[11px] font-semibold text-secondary-foreground transition-colors hover:bg-secondary/70"
          >
            <Users className="h-3.5 w-3.5" />
            Switch
          </button>
          <button
            onClick={() => navigate("/settings")}
            data-testid="button-settings"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-secondary/70"
            aria-label="Settings"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-6 overflow-hidden rounded-3xl shadow-elevated"
      >
        <img src={heroImage} alt="" className="h-44 w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <h1 className="text-xl font-extrabold leading-tight" data-testid="text-home-title">
            {t("home.title")}
          </h1>
          <p className="mt-1 text-[12px] leading-relaxed opacity-90 line-clamp-2">
            {t("home.description")}
          </p>
        </div>
      </motion.div>

      {/* Steps */}
      <div className="mb-3 flex items-center gap-2">
        <span className="h-4 w-1 rounded-full bg-primary" />
        <h2 className="text-[13px] font-bold uppercase tracking-wide text-foreground">How it works</h2>
      </div>
      <div className="mb-5 space-y-2.5">
        {steps.map((step, i) => (
          <motion.button
            key={step.title}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            onClick={() => navigate(step.route)}
            data-testid={`button-step-${i}`}
            className="group flex w-full items-center gap-3 rounded-2xl border border-border/60 bg-card p-3.5 text-left shadow-card transition-all hover:shadow-card-hover hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-card">
              <step.icon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-extrabold text-accent-foreground">
                {i + 1}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-bold text-foreground">{step.title}</h3>
              <p className="text-[11px] leading-snug text-muted-foreground line-clamp-2">{step.description}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </motion.button>
        ))}
      </div>

      {/* Primary CTA */}
      <Button
        onClick={() => navigate("/capture")}
        data-testid="button-start-screening"
        className="h-13 w-full gap-2 rounded-2xl border-0 gradient-primary text-base font-bold text-primary-foreground shadow-elevated transition-transform active:scale-[0.98]"
        size="lg"
      >
        {t("home.start_screening")} <ArrowRight className="h-4 w-4" />
      </Button>

      {/* Tools */}
      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-accent" />
          <h2 className="text-[13px] font-bold uppercase tracking-wide text-foreground">{t("home.tools_title")}</h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {features.map((feat, i) => (
            <motion.button
              key={feat.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.03 }}
              onClick={() => navigate(feat.route)}
              data-testid={`button-feature-${feat.route.replace("/", "")}`}
              className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-card p-3 text-left shadow-card transition-all hover:shadow-card-hover hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${feat.bg}`}>
                <feat.icon className={`h-4.5 w-4.5 ${feat.color}`} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[12px] font-bold leading-tight text-foreground line-clamp-1">{feat.title}</h3>
                <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground line-clamp-2">{feat.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 rounded-2xl border border-border/50 bg-secondary/40 p-4">
        <p className="text-[10.5px] leading-relaxed text-muted-foreground">
          <strong className="font-bold text-foreground">Disclaimer:</strong> {t("home.disclaimer")}
        </p>
      </div>
    </ScreenLayout>
  );
};

export default Index;
