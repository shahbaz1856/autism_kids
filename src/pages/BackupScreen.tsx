import { useMemo, useRef, useState } from "react";
import { ArrowLeft, Download, Upload, ShieldCheck, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

type BackupPayload = {
  version: 1;
  createdAt: string;
  data: Record<string, string>;
};

function collectLocalStorage(): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k) continue;
    if (k.startsWith("km_") || k === "asd_screening_history") {
      const v = localStorage.getItem(k);
      if (v !== null) out[k] = v;
    }
  }
  return out;
}

function downloadJson(filename: string, obj: unknown) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const BackupScreen = () => {
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [importMode, setImportMode] = useState<"merge" | "replace">("merge");

  const payload = useMemo<BackupPayload>(() => ({
    version: 1,
    createdAt: new Date().toISOString(),
    data: collectLocalStorage(),
  }), []);

  const doExport = () => {
    downloadJson(`kind-minds-backup-${new Date().toISOString().slice(0, 10)}.json`, payload);
    toast.success("Backup exported");
  };

  const doImport = async (file: File) => {
    const raw = await file.text();
    const parsed = JSON.parse(raw) as BackupPayload;
    if (!parsed || parsed.version !== 1 || !parsed.data || typeof parsed.data !== "object") {
      toast.error("Invalid backup file");
      return;
    }
    if (importMode === "replace") {
      // only clear keys we manage
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        if (k.startsWith("km_") || k === "asd_screening_history") keysToRemove.push(k);
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
    }
    Object.entries(parsed.data).forEach(([k, v]) => {
      if (k.startsWith("km_") || k === "asd_screening_history") localStorage.setItem(k, v);
    });
    toast.success("Backup imported");
  };

  return (
    <ScreenLayout>
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => navigate(-1)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-card shadow-card">
          <ArrowLeft className="h-4 w-4 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-foreground">Backup & Restore</h1>
          <p className="text-xs text-muted-foreground">Export/Import your app data</p>
        </div>
      </div>

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">Safe backup</p>
          </div>
          <p className="text-xs text-muted-foreground">This saves profiles, games progress, sleep log, schedules, rewards, and reminders.</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <Button onClick={doExport} className="rounded-xl gradient-primary text-primary-foreground border-0 gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
        <Button onClick={() => fileRef.current?.click()} variant="outline" className="rounded-xl gap-2">
          <Upload className="h-4 w-4" /> Import
        </Button>
      </div>

      <Card className="border-0 shadow-card mb-3">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-accent" />
            <p className="text-sm font-semibold text-foreground">Import mode</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setImportMode("merge")}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${importMode === "merge" ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
            >
              Merge (recommended)
            </button>
            <button
              onClick={() => setImportMode("replace")}
              className={`rounded-xl px-3 py-2 text-xs font-semibold ${importMode === "replace" ? "bg-destructive text-destructive-foreground" : "bg-secondary text-secondary-foreground"}`}
            >
              Replace
            </button>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Merge keeps existing data and adds the backup. Replace wipes app data first, then restores from backup.
          </p>
        </CardContent>
      </Card>

      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          doImport(file).catch(() => toast.error("Import failed"));
          e.currentTarget.value = "";
        }}
      />
    </ScreenLayout>
  );
};

export default BackupScreen;

