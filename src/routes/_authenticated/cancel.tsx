import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/cancel")({
  head: () => ({ meta: [{ title: "Checkout cancelled — CoachNotes" }, { name: "robots", content: "noindex" }] }),
  component: Cancel,
});

function Cancel() {
  return (
    <AppShell>
      <div className="mx-auto max-w-md py-12 text-center">
        <h1 className="font-display text-3xl font-semibold">Checkout cancelled</h1>
        <p className="mt-2 text-muted-foreground">No payment was made. You're still on your current plan.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild variant="outline"><Link to="/dashboard">Back to clients</Link></Button>
          <Button asChild><Link to="/pricing">See plans</Link></Button>
        </div>
      </div>
    </AppShell>
  );
}
