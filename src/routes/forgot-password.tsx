import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/auth-form";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot password — CoachNotes" },
      { name: "description", content: "Reset your CoachNotes password." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    setBusy(true);
    try {
      // Same message whatever happens, so this page doesn't reveal which emails have accounts.
      await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    } catch {
      // ignored on purpose
    }
    setBusy(false);
    setSent(true);
  }

  return (
    <AuthShell>
      {sent ? (
        <div className="space-y-3 rounded-xl border border-border bg-card p-6 text-center">
          <h1 className="font-display text-2xl font-semibold">Check your email</h1>
          <p className="text-sm text-muted-foreground">If an account exists for this email, we sent a link to reset your password.</p>
          <Link to="/login" className="text-sm font-medium text-primary hover:underline">Back to log in</Link>
        </div>
      ) : (
        <form className="space-y-4 rounded-xl border border-border bg-card p-6" onSubmit={onSubmit}>
          <h1 className="font-display text-2xl font-semibold">Forgot your password?</h1>
          <p className="text-sm text-muted-foreground">Enter your email and we'll send you a link to set a new one.</p>
          <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" autoComplete="email" required /></div>
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait…" : "Send reset link"}</Button>
          <p className="text-center text-sm text-muted-foreground">
            Remembered it? <Link to="/login" className="font-medium text-primary hover:underline">Log in</Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
