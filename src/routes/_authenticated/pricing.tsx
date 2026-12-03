import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/site-header";
import { PricingCards } from "@/components/pricing-cards";
import { useSession } from "@/lib/use-session";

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
  const [notice, setNotice] = useState(false);
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-semibold">Plans</h1>
        <p className="mb-8 mt-1 text-muted-foreground">You're on the <strong className="text-foreground">{plan === "pro" ? "Pro" : "Free"}</strong> plan. Payments aren't connected yet, so plans can't be changed here.</p>
        {notice && <p role="status" className="mb-6 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">Upgrading is not available yet. Payments are coming soon.</p>}
        <PricingCards current={plan} onChoose={() => setNotice(true)} />
      </div>
    </AppShell>
  );
}
