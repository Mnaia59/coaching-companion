import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/auth-form";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Set a new password — CoachNotes" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  // The email link signs the user in with a short-lived recovery session (read from the URL by the Supabase client).
  const [hasSession, setHasSession] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setHasSession(!!data.session));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setHasSession(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password !== String(f.get("confirm"))) return setError("The two passwords don't match.");
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setBusy(false);
      return setError(
        error.code === "weak_password"
          ? "Please choose a stronger password (at least 6 characters)."
          : error.code === "same_password"
            ? "Please choose a password different from your old one."
            : "Couldn't update your password. The link may have expired: request a new one.",
      );
    }
    await supabase.auth.signOut();
    navigate({ to: "/login", search: { reset: true } });
  }

  return (
    <AuthShell>
      {hasSession === false ? (
        <div className="space-y-3 rounded-xl border border-border bg-card p-6 text-center">
          <h1 className="font-display text-2xl font-semibold">Link expired</h1>
          <p className="text-sm text-muted-foreground">This reset link is invalid or has expired.</p>
          <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">Request a new link</Link>
        </div>
      ) : (
        <form className="space-y-4 rounded-xl border border-border bg-card p-6" onSubmit={onSubmit}>
          <h1 className="font-display text-2xl font-semibold">Set a new password</h1>
          <div className="space-y-1.5"><Label htmlFor="password">New password</Label><Input id="password" name="password" type="password" autoComplete="new-password" minLength={6} required /></div>
          <div className="space-y-1.5"><Label htmlFor="confirm">Confirm new password</Label><Input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={6} required /></div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={busy || hasSession === null}>{busy ? "Please wait…" : "Update password"}</Button>
        </form>
      )}
    </AuthShell>
  );
}
