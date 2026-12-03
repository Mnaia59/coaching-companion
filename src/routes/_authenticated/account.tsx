import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { signOut } from "@/lib/sign-out";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/use-session";

export const Route = createFileRoute("/_authenticated/account")({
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
  const { plan, user } = useSession();
  const qc = useQueryClient();
  const navigate = useNavigate();
  return (
    <AppShell>
      <div className="mx-auto max-w-xl space-y-6">
        <h1 className="font-display text-3xl font-semibold">Account</h1>
        <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">Email</p><p className="font-medium break-words">{user.email}</p></div>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
          <div><p className="font-medium">Plan: {plan === "pro" ? "Pro" : "Free"}</p><p className="text-sm text-muted-foreground">{plan === "pro" ? "Unlimited clients" : "Up to 3 clients"}</p></div>
          <Button asChild variant="outline"><Link to="/pricing">Change plan</Link></Button>
        </div>
        <Button variant="ghost" onClick={() => signOut(qc, navigate)}>Log out</Button>
      </div>
    </AppShell>
  );
}
