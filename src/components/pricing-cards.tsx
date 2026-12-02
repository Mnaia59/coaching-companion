import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FREE_CLIENT_LIMIT, PRO_PRICE_MONTHLY } from "@/lib/plan";

const plans = [
  { id: "free", name: "Free", price: "$0", features: [`Up to ${FREE_CLIENT_LIMIT} clients`, "Unlimited session notes", "Private by default"] },
  { id: "pro", name: "Pro", price: `$${PRO_PRICE_MONTHLY}`, features: ["Unlimited clients", "Unlimited session notes", "Priority support"] },
] as const;

export function PricingCards({ onChoose, current }: { onChoose?: (id: "free" | "pro") => void; current?: "free" | "pro" }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {plans.map((p) => {
        const featured = p.id === "pro";
        return (
          <div key={p.id} className={`rounded-xl border bg-card p-6 ${featured ? "border-primary shadow-lg" : "border-border"}`}>
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <p className="mt-3"><span className="text-4xl font-semibold">{p.price}</span><span className="text-muted-foreground"> / month</span></p>
            <ul className="mt-6 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-primary" />{f}</li>
              ))}
            </ul>
            <div className="mt-6">
              {onChoose ? (
                <Button className="w-full" variant={featured ? "default" : "outline"} disabled={current === p.id} onClick={() => onChoose(p.id)}>
                  {current === p.id ? "Current plan" : p.id === "pro" ? "Upgrade to Pro" : "Switch to Free"}
                </Button>
              ) : (
                <Button asChild className="w-full" variant={featured ? "default" : "outline"}>
                  <Link to="/signup">{featured ? "Start with Pro" : "Start free"}</Link>
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
