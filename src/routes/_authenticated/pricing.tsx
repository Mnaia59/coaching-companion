import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/site-header";
import { PricingCards } from "@/components/pricing-cards";
import { useSession } from "@/lib/use-session";
import { useServerFn } from "@tanstack/react-start";
import { createCheckout } from "@/lib/billing.functions";

export const Route = createFileRoute("/_authenticated/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — CoachNotes" },
      { name: "description", content: "Free for up to 3 clients. Pro is $9/month for unlimited clients." },
      { property: "og:title", content: "Pricing — CoachNotes" },
      { property: "og:description", content: "Free for up to 3 clients. Pro is $9/month for unlimited clients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  const { plan } = useSession();
  const checkout = useServerFn(createCheckout);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const choose = async (id: "free" | "pro") => {
    if (id === "free") { setNotice("To go back to Free, please contact us."); return; }
    setBusy(true); setNotice(null);
    try {
      const res = await checkout();
      if (res.url) { window.location.href = res.url; return; }
      setNotice(res.error ?? "Couldn't start checkout.");
    } catch {
      setNotice("Couldn't start checkout. Please try again.");
    }
    setBusy(false);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-semibold">Plans</h1>
        <p className="mb-8 mt-1 text-muted-foreground">You're on the <strong className="text-foreground">{plan === "pro" ? "Pro" : "Free"}</strong> plan.</p>
        {busy && <p role="status" className="mb-6 text-sm text-muted-foreground">Opening secure checkout…</p>}
        {notice && <p role="status" className="mb-6 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">{notice}</p>}
        <PricingCards current={plan} onChoose={(id) => { if (!busy) void choose(id); }} />
      </div>
    </AppShell>
  );
}
