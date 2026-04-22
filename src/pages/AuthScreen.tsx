import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const AuthScreen = () => {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setLoading(true);
    setError(null);
    const action = mode === "signin" ? signIn : signUp;
    const res = await action(name, email, password).catch(() => ({ ok: false, error: "Something went wrong" }));
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Unable to continue");
      return;
    }
    navigate("/");
  };

  return (
    <ScreenLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">Welcome to Kind Minds</h1>
        <p className="text-xs text-muted-foreground">Create a parent account to keep your children’s data safe on this device.</p>
      </div>

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setMode("signin")}
          className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold ${mode === "signin" ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
        >
          Sign in
        </button>
        <button
          onClick={() => setMode("signup")}
          className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold ${mode === "signup" ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
        >
          Create account
        </button>
      </div>

      <Card className="border-0 shadow-card">
        <CardContent className="p-4 space-y-3">
          {mode === "signup" && (
            <div>
              <label className="text-xs font-medium text-foreground mb-1 block">Name</label>
              <div className="flex items-center gap-2 rounded-xl bg-secondary px-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <Input value={name} onChange={(e) => setName(e.target.value)} className="border-0 bg-transparent h-9 px-0 text-sm" placeholder="Your name" />
              </div>
            </div>
          )}
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Email</label>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Input value={email} onChange={(e) => setEmail(e.target.value)} className="border-0 bg-transparent h-9 px-0 text-sm" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-foreground mb-1 block">Password</label>
            <div className="flex items-center gap-2 rounded-xl bg-secondary px-3">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="border-0 bg-transparent h-9 px-0 text-sm" placeholder="At least 6 characters" />
            </div>
          </div>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button
            disabled={loading || !email || !password}
            onClick={submit}
            className="w-full rounded-xl gradient-primary text-primary-foreground border-0 gap-2 mt-1"
          >
            {loading ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </Button>
        </CardContent>
      </Card>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 rounded-xl bg-secondary p-3 text-[11px] leading-relaxed text-muted-foreground"
      >
        This account and all data are stored <strong className="text-secondary-foreground">only on this device</strong>. You can export a backup any time from the Backup screen.
      </motion.div>
    </ScreenLayout>
  );
};

export default AuthScreen;

