import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "./site-header";

// Never show Supabase's raw error text: it can reveal whether an email has an account.
type AuthErrorLike = { code?: string | undefined; status?: number | undefined };

function isRateLimited(error: AuthErrorLike) {
  return error.status === 429 || (error.code?.startsWith("over_") ?? false);
}

function loginErrorMessage(error: AuthErrorLike) {
  if (isRateLimited(error)) return "Too many attempts. Please wait a few minutes and try again.";
  return "Email or password is incorrect.";
}

function signupErrorMessage(error: AuthErrorLike) {
  if (error.code === "weak_password") return "Please choose a stronger password (at least 6 characters).";
  if (isRateLimited(error)) return "Too many attempts. Please wait a few minutes and try again.";
  return "We couldn't create your account. Please check your details and try again.";
}

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center"><Logo /></div>
        {children}
      </div>
    </div>
  );
}

export function AuthForm({ mode, notice }: { mode: "signup" | "login"; notice?: string | undefined }) {
  const navigate = useNavigate();
  const signup = mode === "signup";
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    setBusy(true);
    setError(null);
    if (signup) {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/dashboard` } });
      setBusy(false);
      if (error) return setError(signupErrorMessage(error));
      if (data.session) return navigate({ to: "/dashboard" });
      setSentTo(email);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setError(loginErrorMessage(error));
      navigate({ to: "/dashboard" });
    }
  }

  return (
    <AuthShell>
        {sentTo ? (
          <div className="space-y-3 rounded-xl border border-border bg-card p-6 text-center">
            <h1 className="font-display text-2xl font-semibold">Check your email</h1>
            <p className="text-sm text-muted-foreground">We sent a confirmation link to <strong className="text-foreground">{sentTo}</strong>. Click it to finish creating your account, then log in.</p>
            <Link to="/login" className="text-sm font-medium text-primary hover:underline">Go to log in</Link>
          </div>
        ) : (
          <form className="space-y-4 rounded-xl border border-border bg-card p-6" onSubmit={onSubmit}>
            <h1 className="font-display text-2xl font-semibold">{signup ? "Create your account" : "Welcome back"}</h1>
            {notice && <p role="status" className="rounded-md bg-primary/10 px-3 py-2 text-sm text-foreground">{notice}</p>}
            <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" autoComplete="email" required /></div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {!signup && <Link to="/forgot-password" className="text-sm text-primary hover:underline">Forgot password?</Link>}
              </div>
              <Input id="password" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={6} required /></div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait…" : signup ? "Sign up" : "Log in"}</Button>
            <p className="text-center text-sm text-muted-foreground">
              {signup ? "Already have an account? " : "New to CoachNotes? "}
              <Link to={signup ? "/login" : "/signup"} className="font-medium text-primary hover:underline">{signup ? "Log in" : "Sign up"}</Link>
            </p>
          </form>
        )}
    </AuthShell>
  );
}
