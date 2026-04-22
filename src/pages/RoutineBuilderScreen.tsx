import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Clock, Trash2, Sun, Moon, BookOpen, Utensils, Bath, Gamepad2, Bed, Pencil, Printer, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ScreenLayout from "@/components/ScreenLayout";
import { useTranslation } from "@/hooks/useTranslation";

interface RoutineItem {
  id: string;
  time: string;
  activity: string;
  icon: string;
  completed: boolean;
}

const STORAGE_KEY = "routine_items";
const iconMap: Record<string, typeof Sun> = {
  wake: Sun, sleep: Moon, school: BookOpen, eat: Utensils, bath: Bath, play: Gamepad2, bed: Bed, other: Clock,
};

const RoutineBuilderScreen = ({ embedded = false }: { embedded?: boolean } = {}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const Wrapper = ({ children }: { children: import("react").ReactNode }) =>
    embedded ? <>{children}</> : <ScreenLayout>{children}</ScreenLayout>;
  const [items, setItems] = useState<RoutineItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newTime, setNewTime] = useState("08:00");
  const [newActivity, setNewActivity] = useState("");
  const [newIcon, setNewIcon] = useState("other");
  const [editId, setEditId] = useState<string | null>(null);

  const iconOptions = [
    { key: "wake", label: t("routine.icons.wake") }, 
    { key: "eat", label: t("routine.icons.eat") }, 
    { key: "school", label: t("routine.icons.school") },
    { key: "bath", label: t("routine.icons.bath") }, 
    { key: "play", label: t("routine.icons.play") }, 
    { key: "bed", label: t("routine.icons.bed") }, 
    { key: "other", label: t("routine.icons.other") },
  ];

  const templates = [
    { name: t("routine.templates.morning"), items: [
      { time: "07:00", activity: "Wake up & stretch", icon: "wake" },
      { time: "07:15", activity: "Brush teeth & wash face", icon: "bath" },
      { time: "07:30", activity: "Breakfast time", icon: "eat" },
      { time: "08:00", activity: "Get dressed for school", icon: "school" },
    ]},
    { name: t("routine.templates.after_school"), items: [
      { time: "15:00", activity: "Snack time", icon: "eat" },
      { time: "15:30", activity: "Free play time", icon: "play" },
      { time: "16:30", activity: "Homework / learning", icon: "school" },
      { time: "17:30", activity: "Outdoor activity", icon: "play" },
    ]},
    { name: t("routine.templates.bedtime"), items: [
      { time: "19:00", activity: "Dinner time", icon: "eat" },
      { time: "19:45", activity: "Bath time", icon: "bath" },
      { time: "20:15", activity: "Story time / calm play", icon: "bed" },
      { time: "20:45", activity: "Lights out & sleep", icon: "sleep" },
    ]},
  ];

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setItems(JSON.parse(saved));
  }, []);

  const save = (updated: RoutineItem[]) => {
    const sorted = [...updated].sort((a, b) => a.time.localeCompare(b.time));
    setItems(sorted);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sorted));
  };

  const addItem = () => {
    if (!newActivity.trim()) return;
    if (editId) {
      save(items.map((i) => i.id === editId ? { ...i, time: newTime, activity: newActivity, icon: newIcon } : i));
      setEditId(null);
    } else {
      save([...items, { id: crypto.randomUUID(), time: newTime, activity: newActivity, icon: newIcon, completed: false }]);
    }
    setNewActivity("");
    setNewTime("08:00");
    setNewIcon("other");
    setShowAdd(false);
  };

  const toggleComplete = (id: string) => save(items.map((i) => i.id === id ? { ...i, completed: !i.completed } : i));
  const deleteItem = (id: string) => save(items.filter((i) => i.id !== id));
  const startEdit = (item: RoutineItem) => {
    setEditId(item.id); setNewTime(item.time); setNewActivity(item.activity); setNewIcon(item.icon); setShowAdd(true);
  };

  const loadTemplate = (template: typeof templates[0]) => {
    const newItems = template.items.map((t) => ({ ...t, id: crypto.randomUUID(), completed: false }));
    save([...items, ...newItems]);
  };

  const handlePrint = () => {
    const content = items.map((i) => `${i.time} — ${i.activity}`).join("\n");
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(`<html><head><title>Daily Routine</title><style>body{font-family:sans-serif;padding:40px;} h1{color:#2d9f93;} .item{padding:8px 0;border-bottom:1px solid #eee;font-size:16px;} .time{font-weight:bold;margin-right:12px;}</style></head><body><h1>🗓️ ${t("routine.print_title")}</h1>${items.map((i) => `<div class="item"><span class="time">${i.time}</span>${i.activity}</div>`).join("")}</body></html>`);
      win.document.close();
      win.print();
    }
  };

  const completedCount = items.filter((i) => i.completed).length;

  return (
    <Wrapper>
      {!embedded && (
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-card shadow-card">
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-foreground tracking-tight">{t("routine.title")}</h1>
            <p className="text-sm font-medium text-muted-foreground">{t("routine.subtitle")}</p>
          </div>
          {items.length > 0 && (
            <button onClick={handlePrint} className="flex h-10 w-10 items-center justify-center rounded-2xl bg-card shadow-card group hover:bg-primary transition-colors">
              <Printer className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
            </button>
          )}
        </div>
      )}
      {embedded && items.length > 0 && (
        <div className="mb-3 flex justify-end">
          <button onClick={handlePrint} className="flex h-9 items-center gap-1.5 rounded-xl bg-card px-3 shadow-card text-xs font-bold text-primary">
            <Printer className="h-4 w-4" /> Print
          </button>
        </div>
      )}

      {/* Progress */}
      {items.length > 0 && (
        <Card className="border-0 shadow-card mb-6 rounded-3xl overflow-hidden">
          <CardContent className="p-5">
            <div className="flex justify-between text-xs font-black uppercase tracking-widest text-muted-foreground/60 mb-2">
              <span>{t("routine.progress").replace("{current}", completedCount.toString()).replace("{total}", items.length.toString())}</span>
              <span className="text-primary">{items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0}%</span>
            </div>
            <div className="h-3 rounded-full bg-secondary overflow-hidden shadow-inner">
              <motion.div 
                className="h-full rounded-full gradient-primary shadow-sm" 
                initial={{ width: 0 }}
                animate={{ width: `${items.length > 0 ? (completedCount / items.length) * 100 : 0}%` }} 
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Templates */}
      {items.length === 0 && !showAdd && (
        <div className="mb-6">
          <h2 className="text-sm font-black uppercase tracking-widest text-muted-foreground/60 mb-4">{t("routine.templates.title")}</h2>
          <div className="space-y-3">
            {templates.map((template) => (
              <motion.button 
                key={template.name} 
                whileTap={{ scale: 0.98 }}
                onClick={() => loadTemplate(template)} 
                className="flex w-full items-center gap-4 rounded-3xl bg-card p-5 shadow-card text-left hover:shadow-card-hover transition-all border border-border/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                   <Clock className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-foreground">{template.name}</h3>
                  <p className="text-xs font-medium text-muted-foreground">{t("routine.templates.items_count").replace("{val}", template.items.length.toString())}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Routine Items */}
      <div className="space-y-3 mb-6">
        <AnimatePresence>
          {items.map((item) => {
            const Icon = iconMap[item.icon] || Clock;
            return (
              <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ type: "spring", damping: 25, stiffness: 300 }}>
                <Card className={`border border-border/40 shadow-card rounded-[2rem] transition-all hover:shadow-card-hover ${item.completed ? "opacity-60 bg-secondary/20" : "bg-card"}`}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <button onClick={() => toggleComplete(item.id)} className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all shadow-sm ${item.completed ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
                      {item.completed ? <Check className="h-6 w-6 stroke-[3]" /> : <Icon className="h-6 w-6" />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-base font-bold leading-tight ${item.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>{item.activity}</p>
                      <div className="flex items-center gap-1.5 mt-1 text-xs font-bold text-muted-foreground/60">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{item.time}</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(item)} className="p-2.5 rounded-xl bg-secondary/50 hover:bg-secondary text-muted-foreground transition-colors"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => deleteItem(item.id)} className="p-2.5 rounded-xl bg-destructive/5 hover:bg-destructive/10 text-destructive transition-colors"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="mb-6">
            <Card className="border-2 border-primary/20 shadow-elevated rounded-[2.5rem] bg-card overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Time & Activity</label>
                    <div className="flex gap-2">
                      <Input type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="rounded-2xl h-12 font-bold border-none bg-secondary/50 w-32" />
                      <Input placeholder={t("routine.add_form.placeholder")} value={newActivity} onChange={(e) => setNewActivity(e.target.value)} className="flex-1 rounded-2xl h-12 font-bold border-none bg-secondary/50" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Icon Category</label>
                    <div className="flex flex-wrap gap-2">
                      {iconOptions.map((opt) => {
                        const Icon = iconMap[opt.key];
                        return (
                          <button key={opt.key} onClick={() => setNewIcon(opt.key)} className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all shadow-sm ${newIcon === opt.key ? "bg-primary text-primary-foreground" : "bg-card border border-border/40 text-muted-foreground"}`}>
                            <Icon className="h-4 w-4" /> {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3 pt-2">
                  <Button onClick={addItem} className="flex-1 h-14 rounded-2xl gradient-primary text-primary-foreground border-0 font-black text-base shadow-elevated transition-transform active:scale-95">
                    {editId ? t("routine.add_form.btn_update") : t("routine.add_form.btn_add")}
                  </Button>
                  <Button onClick={() => { setShowAdd(false); setEditId(null); }} variant="secondary" className="px-6 h-14 rounded-2xl font-bold bg-secondary/50">
                    {t("routine.add_form.btn_cancel")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {!showAdd && (
        <Button onClick={() => setShowAdd(true)} className="h-16 w-full rounded-[2rem] gradient-primary text-primary-foreground border-0 gap-3 mt-4 text-lg font-black shadow-elevated transition-all active:scale-[0.98] hover:shadow-card-hover">
          <Plus className="h-6 w-6 stroke-[3]" /> {t("routine.add_form.btn_add_activity")}
        </Button>
      )}
    </Wrapper>
  );
};

export default RoutineBuilderScreen;
