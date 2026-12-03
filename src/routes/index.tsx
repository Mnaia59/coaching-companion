import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, NotebookPen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/site-header";
import { PricingCards } from "@/components/pricing-cards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CoachNotes — Private client notes for life coaches" },
      { name: "description", content: "Keep your coaching clients and session notes in one calm, private place." },
      { property: "og:title", content: "CoachNotes — Private client notes for life coaches" },
      { property: "og:description", content: "Keep your coaching clients and session notes in one calm, private place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Users, title: "All your clients", text: "Contact details and goals for every client, one tap away." },
  { icon: NotebookPen, title: "Session notes", text: "Capture insights and next steps right after each session." },
  { icon: Lock, title: "Private by design", text: "Your notes are yours alone. No sharing, no clutter." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:py-28">
        <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Your coaching notes, <span className="text-primary italic">calmly organised.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          CoachNotes is a simple, private home for your clients and every session you have with them.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg"><Link to="/signup">Start free</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/login">Log in</Link></Button>
        </div>
      </section>
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-16 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><f.icon className="size-5" /></div>
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-20">
        <h2 id="pricing" className="mb-10 scroll-mt-20 text-center font-display text-3xl font-semibold">Simple pricing</h2>
        <PricingCards />
      </section>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 CoachNotes</footer>
    </div>
  );
}
