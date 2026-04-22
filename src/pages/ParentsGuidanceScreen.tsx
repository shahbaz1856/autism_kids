import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Sun,
  MessageCircleHeart,
  ShieldAlert,
  GraduationCap,
  Stethoscope,
  Heart,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  Info,
} from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import { useTranslation } from "@/hooks/useTranslation";

interface GuidanceCategory {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  color: string;
  content: {
    heading: string;
    points: string[];
  }[];
}

const ParentsGuidanceScreen = () => {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const categories: GuidanceCategory[] = (t("guidance.categories") as any[]).map((cat, i) => {
    const icons = [
      Brain,
      Sun,
      MessageCircleHeart,
      ShieldAlert,
      GraduationCap,
      Stethoscope,
      Heart,
      AlertTriangle,
    ];
    const colors = [
      "bg-[hsl(200_60%_92%)] text-[hsl(200_60%_40%)]",
      "bg-[hsl(45_80%_92%)] text-[hsl(45_80%_40%)]",
      "bg-[hsl(174_50%_90%)] text-[hsl(174_50%_40%)]",
      "bg-[hsl(25_70%_92%)] text-[hsl(25_70%_40%)]",
      "bg-[hsl(260_50%_93%)] text-[hsl(260_50%_40%)]",
      "bg-[hsl(190_55%_90%)] text-[hsl(190_55%_40%)]",
      "bg-[hsl(340_50%_93%)] text-[hsl(340_50%_40%)]",
      "bg-[hsl(0_60%_94%)] text-[hsl(0_60%_40%)]",
    ];
    return {
      ...cat,
      icon: icons[i % icons.length],
      color: colors[i % colors.length],
    };
  });

  const selected = categories.find((c) => c.id === selectedId);

  if (selected) {
    return (
      <ScreenLayout>
        <div className="mb-6 flex items-center gap-4">
          <button 
            onClick={() => setSelectedId(null)} 
            className="flex h-10 w-10 min-w-[40px] items-center justify-center rounded-2xl bg-card shadow-card hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-black text-foreground tracking-tight">{selected.title}</h1>
            <p className="text-xs font-bold text-muted-foreground">{selected.subtitle}</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 pb-8"
          >
            {selected.content.map((section, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-[2rem] bg-card p-6 shadow-card border border-transparent hover:border-primary/10 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                   <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${selected.color.split(' ')[0]}`}>
                      <Info className={`h-4 w-4 ${selected.color.split(' ')[1]}`} />
                   </div>
                   <h3 className="text-base font-black text-foreground tracking-tight">{section.heading}</h3>
                </div>
                <ul className="space-y-3">
                  {section.points.map((point, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed font-bold text-muted-foreground">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary/30" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
          <BookOpen className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-foreground tracking-tight">{t("guidance.title")}</h1>
          <p className="text-sm font-bold text-muted-foreground">{t("guidance.subtitle")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            onClick={() => setSelectedId(cat.id)}
            className="group flex w-full items-center gap-4 rounded-[2rem] bg-card p-5 text-left shadow-card transition-all hover:shadow-card-hover hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-inner ${cat.color.split(' ')[0]}`}>
              <cat.icon className={`h-6 w-6 ${cat.color.split(' ')[1]}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-black text-foreground leading-tight mb-1">{cat.title}</h3>
              <p className="text-xs font-bold text-muted-foreground line-clamp-1">{cat.subtitle}</p>
            </div>
            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-secondary/30 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <ChevronRight className="h-5 w-5" />
            </div>
          </motion.button>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 mb-8 rounded-[2.5rem] bg-gradient-to-br from-primary/10 to-accent/5 p-8 text-center border border-white/40 shadow-card relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex justify-center mb-4">
             <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
               <Heart className="h-6 w-6 text-primary animate-pulse" fill="currentColor" />
             </div>
          </div>
          <p className="text-sm font-black leading-relaxed text-foreground tracking-tight italic">
            {t("guidance.footer")}
          </p>
        </div>
        <Sparkles className="absolute top-4 right-4 h-8 w-8 text-primary/10" />
        <Sparkles className="absolute bottom-4 left-4 h-6 w-6 text-accent/10" />
      </motion.div>
    </ScreenLayout>
  );
};

export default ParentsGuidanceScreen;
