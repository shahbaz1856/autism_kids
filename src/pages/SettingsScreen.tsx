import { ArrowLeft, Globe2, Moon, Sun, Bell, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScreenLayout from "@/components/ScreenLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useSettings } from "@/context/SettingsContext";
import { useTranslation } from "@/hooks/useTranslation";

const SettingsScreen = () => {
  const navigate = useNavigate();
  const { settings, updateSettings, vibrate, playInteractionSound } = useSettings();
  const { t } = useTranslation();

  const handleSave = () => {
    vibrate();
    toast.success(t("settings.saved"));
  };

  const handleUpdate = (updates: any) => {
    playInteractionSound();
    vibrate(5);
    updateSettings(updates);
  };

  return (
    <ScreenLayout>
      <div className="flex items-center gap-3 mb-6">
        <button 
          onClick={() => navigate(-1)} 
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-card shadow-card hover:bg-secondary transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">{t("settings.title")}</h1>
          <p className="text-sm text-muted-foreground">{t("settings.subtitle")}</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Language */}
        <Card className="border-0 shadow-card overflow-hidden">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Globe2 className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm font-bold text-foreground">{t("settings.language.title")}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleUpdate({ language: "en" })}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${settings.language === "en" ? "gradient-primary text-primary-foreground shadow-elevated scale-[1.02]" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
              >
                {t("settings.language.en")}
              </button>
              <button
                onClick={() => handleUpdate({ language: "ur" })}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${settings.language === "ur" ? "gradient-primary text-primary-foreground shadow-elevated scale-[1.02]" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
              >
                {t("settings.language.ur")}
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Theme */}
        <Card className="border-0 shadow-card overflow-hidden">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Sun className="h-4 w-4 text-primary" />
              </div>
              <p className="text-sm font-bold text-foreground">{t("settings.theme.title")}</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["system", "light", "dark"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleUpdate({ theme: mode })}
                  className={`rounded-xl px-2 py-3 text-xs font-bold capitalize transition-all ${settings.theme === mode ? "gradient-primary text-primary-foreground shadow-elevated scale-[1.02]" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                >
                  {t(`settings.theme.${mode}`)}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Feedback (Sounds & Haptics) */}
        <Card className="border-0 shadow-card overflow-hidden">
          <CardContent className="p-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-primary/10">
                  <Volume2 className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-bold text-foreground">{t("settings.sounds.title")}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleUpdate({ soundsEnabled: true })}
                  className={`rounded-xl px-4 py-3 text-xs font-bold transition-all ${settings.soundsEnabled ? "gradient-primary text-primary-foreground shadow-elevated scale-[1.02]" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                >
                  {t("settings.sounds.on")}
                </button>
                <button
                  onClick={() => handleUpdate({ soundsEnabled: false })}
                  className={`rounded-xl px-4 py-3 text-xs font-bold transition-all ${!settings.soundsEnabled ? "bg-muted text-muted-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                >
                  {t("settings.sounds.off")}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-primary/10">
                  <Bell className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-bold text-foreground">{t("settings.haptics.title")}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleUpdate({ hapticsEnabled: true })}
                  className={`rounded-xl px-4 py-3 text-xs font-bold transition-all ${settings.hapticsEnabled ? "gradient-primary text-primary-foreground shadow-elevated scale-[1.02]" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                >
                  {t("settings.haptics.on")}
                </button>
                <button
                  onClick={() => handleUpdate({ hapticsEnabled: false })}
                  className={`rounded-xl px-4 py-3 text-xs font-bold transition-all ${!settings.hapticsEnabled ? "bg-muted text-muted-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
                >
                  {t("settings.haptics.off")}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={handleSave}
          className="w-full rounded-2xl py-6 text-base font-bold gradient-primary shadow-elevated hover:opacity-90 transition-all active:scale-[0.98]"
        >
          {t("settings.save")}
        </Button>
      </div>
    </ScreenLayout>
  );
};

export default SettingsScreen;
