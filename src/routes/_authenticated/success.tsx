import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/success")({
  head: () => ({ meta: [{ title: "Welcome to Pro — CoachNotes" }, { name: "robots", content: "noindex" }] }),
  component: Success,
});

function Success() {
  const qc = useQueryClient();

  // Pro is granted only by the Stripe webhook; just refetch so the plan shown comes from the database.
  useEffect(() => {
    qc.invalidateQueries();
  }, [qc]);

  return (
    <AppShell>
      <div className="mx-auto max-w-md py-12 text-center">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h1 className="mt-4 font-display text-3xl font-semibold">Thank you!</h1>
        <p className="mt-2 text-muted-foreground">Your payment went through. Pro will be active on your account within a few moments.</p>
        <Button asChild className="mt-8"><a href="/dashboard">Go to my clients</a></Button>
      </div>
    </AppShell>
  );
}
