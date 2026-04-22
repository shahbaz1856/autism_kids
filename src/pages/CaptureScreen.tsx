import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, X, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScreenLayout from "@/components/ScreenLayout";
import { useScreening } from "@/context/ScreeningContext";
import { useTranslation } from "@/hooks/useTranslation";

const CaptureScreen = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { imagePreview, setImagePreview, setImageFile } = useScreening();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [validationStatus, setValidationStatus] = useState<"idle" | "valid" | "invalid">("idle");

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setValidationStatus("invalid");
      return;
    }

    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    setValidationStatus("valid");
  };

  const clearImage = () => {
    setImagePreview(null);
    setImageFile(null);
    setValidationStatus("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const guidelines = [
    t("capture.guidelines.tip1"),
    t("capture.guidelines.tip2"),
    t("capture.guidelines.tip3"),
    t("capture.guidelines.tip4")
  ];

  return (
    <ScreenLayout>
      <h1 className="mb-1 text-xl font-bold text-foreground">{t("capture.title")}</h1>
      <p className="mb-6 text-sm text-muted-foreground whitespace-pre-wrap">
        {t("capture.subtitle")}
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileSelect}
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {!imagePreview ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mb-6"
          >
            <div className="flex flex-col gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex h-56 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-primary/30 bg-card transition-all hover:border-primary/50 hover:bg-primary/5 active:scale-[0.98]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Camera className="h-7 w-7 text-primary" />
                </div>
                <div className="text-center px-4">
                  <p className="text-sm font-bold text-foreground">
                    {t("capture.action_title")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("capture.action_desc")}
                  </p>
                </div>
              </button>

              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="gap-2 rounded-xl h-12 font-bold"
              >
                <Upload className="h-4 w-4" />
                {t("capture.choose_files")}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative mb-6"
          >
            <div className="overflow-hidden rounded-2xl shadow-card border-2 border-primary/20">
              <img
                src={imagePreview}
                alt="Captured preview"
                className="h-72 w-full object-cover"
              />
            </div>
            <button
              onClick={clearImage}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-card/95 shadow-card backdrop-blur-sm transition-transform hover:scale-110 active:scale-90"
            >
              <X className="h-5 w-5 text-foreground" />
            </button>

            {validationStatus === "valid" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-card border border-severity-normal/20"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-severity-normal/10">
                  <CheckCircle className="h-5 w-5 text-severity-normal" />
                </div>
                <span className="text-sm font-bold text-foreground">
                  {t("capture.success")}
                </span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {validationStatus === "invalid" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 flex items-center gap-3 rounded-2xl bg-destructive/10 p-4 border border-destructive/20"
        >
          <AlertCircle className="h-5 w-5 text-destructive" />
          <span className="text-sm font-bold text-destructive">
            {t("capture.error_invalid")}
          </span>
        </motion.div>
      )}

      {/* Tips */}
      <div className="mb-6 rounded-2xl bg-card p-5 shadow-card border border-border/50">
        <h3 className="mb-3 text-sm font-bold text-foreground flex items-center gap-2">
          <div className="w-1 h-3.5 bg-primary rounded-full" />
          {t("capture.guidelines.title")}
        </h3>
        <ul className="space-y-2">
          {guidelines.map((tip, i) => (
            <li key={i} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
              <span className="text-primary font-bold">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      <Button
        onClick={() => navigate("/questionnaire")}
        disabled={!imagePreview}
        className="w-full h-14 text-base font-bold rounded-2xl gradient-primary text-primary-foreground border-0 shadow-elevated disabled:opacity-40 transition-all active:scale-[0.98]"
        size="lg"
      >
        {t("capture.continue")}
      </Button>
    </ScreenLayout>
  );
};

export default CaptureScreen;
