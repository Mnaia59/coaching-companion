import { useEffect, useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { fetchProfile } from "@/lib/data";
import { useSession } from "@/lib/use-session";

export const Route = createFileRoute("/_authenticated/success")({
  head: () => ({ meta: [{ title: "Welcome to Pro — CoachNotes" }, { name: "robots", content: "noindex" }] }),
  component: Success,
});

const POLL_EVERY_MS = 2000;
const POLL_FOR_MS = 20000;

function Success() {
  const { user, plan } = useSession();
  const qc = useQueryClient();
  const router = useRouter();
  const [status, setStatus] = useState<"waiting" | "active" | "slow">(plan === "pro" ? "active" : "waiting");

  // Pro is granted only by the Stripe webhook. Re-read the plan from the database until it shows Pro.
  useEffect(() => {
    if (status !== "waiting") return;
    let cancelled = false;
    const startedAt = Date.now();
    let timer: ReturnType<typeof setTimeout>;

    async function check() {
      try {
        const profile = await fetchProfile(user.id);
        if (cancelled) return;
        if (profile?.plan === "pro") {
          setStatus("active");
          // The plan shown across the app comes from the route context and queries: refresh both.
          await router.invalidate();
          qc.invalidateQueries();
          return;
        }
      } catch {
        // try again on the next tick
      }
      if (cancelled) return;
      if (Date.now() - startedAt >= POLL_FOR_MS) return setStatus("slow");
      timer = setTimeout(check, POLL_EVERY_MS);
    }

    check();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [status, user.id, router, qc]);

  const message = {
    waiting: "Your payment went through. Activating Pro on your account…",
    active: "Pro is now active on your account.",
    slow: "Your payment went through. Pro is taking a little longer to activate: refresh this page in a minute.",
  }[status];

  return (
    <AppShell>
      <div className="mx-auto max-w-md py-12 text-center">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h1 className="mt-4 font-display text-3xl font-semibold">Thank you!</h1>
        <p role="status" className="mt-2 text-muted-foreground">{message}</p>
        <Button asChild className="mt-8"><a href="/dashboard">Go to my clients</a></Button>
      </div>
    </AppShell>
  );
}
