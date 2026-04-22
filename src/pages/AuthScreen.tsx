import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail, Sparkles, User } from "lucide-react";
import ScreenLayout from "@/components/ScreenLayout";
import { Button } from "@/components/ui/button";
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

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loading || !email || !password) return;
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
      <div className="flex flex-col items-center text-center pt-6 pb-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-elevated"
        >
          <Sparkles className="h-8 w-8 text-primary-foreground" strokeWidth={2.2} />
        </motion.div>
        <h1 className="text-[1.625rem] font-extrabold tracking-tight text-foreground" data-testid="text-auth-title">
          Welcome to Kind Minds
        </h1>
        <p className="mt-2 max-w-[20rem] text-[13px] leading-relaxed text-muted-foreground">
          A gentle companion for parents — keep your child's screening data private and on this device.
        </p>
      </div>

      <div className="mb-5 flex gap-1.5 rounded-2xl bg-secondary/70 p-1.5">
        <button
          onClick={() => setMode("signin")}
          data-testid="tab-signin"
          className={`flex-1 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
            mode === "signin"
              ? "gradient-primary text-primary-foreground shadow-card"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Sign in
        </button>
        <button
          onClick={() => setMode("signup")}
          data-testid="tab-signup"
          className={`flex-1 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all ${
            mode === "signup"
              ? "gradient-primary text-primary-foreground shadow-card"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Create account
        </button>
      </div>

      <form onSubmit={submit} className="rounded-2xl border border-border/60 bg-card p-5 shadow-card space-y-4">
        {mode === "signup" && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-foreground">Name</label>
            <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <User className="h-4 w-4 text-muted-foreground" />
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 border-0 bg-transparent px-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
                placeholder="Your name"
                data-testid="input-name"
              />
            </div>
          </div>
        )}
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">Email</label>
          <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <Input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 border-0 bg-transparent px-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
              placeholder="you@example.com"
              data-testid="input-email"
            />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-foreground">Password</label>
          <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-background px-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Lock className="h-4 w-4 text-muted-foreground" />
            <Input
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 border-0 bg-transparent px-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
              placeholder="At least 6 characters"
              data-testid="input-password"
            />
          </div>
        </div>
        {error && (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive" data-testid="text-auth-error">
            {error}
          </p>
        )}
        <Button
          type="submit"
          disabled={loading || !email || !password}
          className="mt-1 h-12 w-full gap-2 rounded-xl border-0 gradient-primary text-[15px] font-bold text-primary-foreground shadow-elevated transition-transform active:scale-[0.98] disabled:opacity-60"
          data-testid="button-submit-auth"
        >
          {loading ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
          {!loading && <ArrowRight className="h-4 w-4" />}
        </Button>
      </form>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-5 rounded-xl bg-secondary/60 p-3.5 text-[11px] leading-relaxed text-muted-foreground"
      >
        🔒 Your account and all data are stored{" "}
        <strong className="font-semibold text-foreground">only on this device</strong>. Export a backup any time from the Backup screen.
      </motion.div>
    </ScreenLayout>
  );
};

export default AuthScreen;
