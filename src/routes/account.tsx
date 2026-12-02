import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { currentUser } from "@/lib/mock-data";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account — CoachNotes" },
      { name: "description", content: "Manage your CoachNotes account." },
      { property: "og:title", content: "Account — CoachNotes" },
      { property: "og:description", content: "Manage your CoachNotes account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Account,
});

function Account() {
  const { plan } = useStore();
  return (
    <AppShell>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="font-display text-3xl font-semibold">Account</h1>
        <form className="space-y-4 rounded-xl border border-border bg-card p-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" defaultValue={currentUser.name} /></div>
          <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" defaultValue={currentUser.email} /></div>
          <Button type="submit">Save changes</Button>
        </form>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
          <div><p className="font-medium">Plan: {plan === "pro" ? "Pro" : "Free"}</p><p className="text-sm text-muted-foreground">{plan === "pro" ? "Unlimited clients" : "Up to 3 clients"}</p></div>
          <Button asChild variant="outline"><Link to="/pricing">Change plan</Link></Button>
        </div>
        <Button asChild variant="ghost"><Link to="/">Log out</Link></Button>
      </div>
    </AppShell>
  );
}
