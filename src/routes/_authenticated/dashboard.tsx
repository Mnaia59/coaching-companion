import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { clientsQuery, isFreeLimitError, noteCountsQuery } from "@/lib/data";
import { useSession } from "@/lib/use-session";
import { canAddClient, FREE_CLIENT_LIMIT } from "@/lib/plan";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Clients — CoachNotes" },
      { name: "description", content: "Your list of coaching clients." },
      { property: "og:title", content: "Clients — CoachNotes" },
      { property: "og:description", content: "Your list of coaching clients." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { plan, user } = useSession();
  const qc = useQueryClient();
  const { data: clients = [], isLoading } = useQuery(clientsQuery());
  const { data: counts = {} } = useQuery(noteCountsQuery());
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const allowed = canAddClient(plan, clients.length);
  const add = useMutation({
    mutationFn: async (c: { name: string; email: string; phone: string; goal: string }) => {
      const { error } = await supabase.from("clients").insert({ ...c, owner_id: user.id });
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["clients"] }); setOpen(false); },
    onError: (e) => setError(isFreeLimitError(e) ? `The Free plan allows up to ${FREE_CLIENT_LIMIT} clients. Upgrade to Pro to add more.` : "Couldn't save this client. Please try again."),
  });
  return (
    <AppShell>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">Clients</h1>
          <p className="text-sm text-muted-foreground">
            {plan === "free" ? `${clients.length} of ${FREE_CLIENT_LIMIT} on the Free plan` : `${clients.length} clients · Pro`}
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button disabled={!allowed}><Plus className="size-4" />Add client</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add client</DialogTitle></DialogHeader>
            <form className="space-y-3" onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              setError(null);
              add.mutate({ name: String(f.get("name")), email: String(f.get("email")), phone: String(f.get("phone")), goal: String(f.get("goal")) });
            }}>
              <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" name="name" required /></div>
              <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" /></div>
              <div className="space-y-1.5"><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" /></div>
              <div className="space-y-1.5"><Label htmlFor="goal">Main goal</Label><Input id="goal" name="goal" /></div>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full" disabled={add.isPending}>Save client</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      {!allowed && (
        <div className="mb-6 rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
          You've reached the Free limit of {FREE_CLIENT_LIMIT} clients.{" "}
          <Link to="/pricing" className="font-medium text-primary hover:underline">Upgrade to Pro</Link> for unlimited clients.
        </div>
      )}
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {clients.map((c) => (
          <li key={c.id}>
            <Link to="/clients/$clientId" params={{ clientId: c.id }} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 hover:bg-accent">
              <div className="min-w-0">
                <p className="truncate font-medium">{c.name}</p>
                <p className="truncate text-sm text-muted-foreground">{c.goal || c.email}</p>
              </div>
              <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                {counts[c.id] ?? 0} notes <ChevronRight className="size-4" />
              </span>
            </Link>
          </li>
        ))}
        {isLoading && <li className="p-8 text-center text-muted-foreground">Loading…</li>}
        {!isLoading && clients.length === 0 && <li className="p-8 text-center text-muted-foreground">No clients yet.</li>}
      </ul>
    </AppShell>
  );
}
