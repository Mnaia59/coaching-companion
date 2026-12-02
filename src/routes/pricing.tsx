import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/site-header";
import { PricingCards } from "@/components/pricing-cards";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/pricing")({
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
  const { plan, setPlan } = useStore();
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-semibold">Plans</h1>
        <p className="mb-8 mt-1 text-muted-foreground">You're on the <strong className="text-foreground">{plan === "pro" ? "Pro" : "Free"}</strong> plan. Payments aren't connected yet — switching is a demo.</p>
        <PricingCards current={plan} onChoose={setPlan} />
      </div>
    </AppShell>
  );
}
