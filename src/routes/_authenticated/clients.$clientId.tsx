import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { AppShell } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { clientQuery, formatDate, notesQuery } from "@/lib/data";
import { useSession } from "@/lib/use-session";

export const Route = createFileRoute("/_authenticated/clients/$clientId")({
  head: () => ({
    meta: [
      { title: "Client — CoachNotes" },
      { name: "description", content: "Client details and session notes." },
      { property: "og:title", content: "Client — CoachNotes" },
      { property: "og:description", content: "Client details and session notes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClientPage,
});

function ClientPage() {
  const { clientId } = Route.useParams();
  const { user } = useSession();
  const qc = useQueryClient();
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { data: client, isLoading } = useQuery(clientQuery(clientId));
  const { data: list = [] } = useQuery(notesQuery(clientId));
  const add = useMutation({
    mutationFn: async (n: { title: string; text: string }) => {
      const { error } = await supabase.from("notes").insert({ ...n, client_id: clientId, owner_id: user.id });
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["notes"] }); setAdding(false); },
    onError: () => setError("Couldn't save this note. Please try again."),
  });
  if (isLoading) return <AppShell><p className="text-muted-foreground">Loading…</p></AppShell>;
  if (!client) {
    return (<AppShell><p className="text-muted-foreground">Client not found.</p><Link to="/dashboard" className="text-primary">Back to clients</Link></AppShell>);
  }
  return (
    <AppShell>
      <Link to="/dashboard" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />All clients</Link>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-xl border border-border bg-card p-5">
          <h1 className="font-display text-2xl font-semibold">{client.name}</h1>
          <dl className="mt-4 space-y-3 text-sm">
            {([["Email", client.email], ["Phone", client.phone], ["Goal", client.goal], ["Client since", formatDate(client.created_at)]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="break-words">{v || "—"}</dd></div>
            ))}
          </dl>
        </aside>
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Session notes</h2>
            {!adding && <Button onClick={() => setAdding(true)}><Plus className="size-4" />Add note</Button>}
          </div>
          {adding && (
            <form className="mb-4 space-y-3 rounded-xl border border-border bg-card p-4" onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              setError(null);
              add.mutate({ title: String(f.get("title")), text: String(f.get("body")) });
            }}>
              <div className="space-y-1.5"><Label htmlFor="title">Title</Label><Input id="title" name="title" required /></div>
              <div className="space-y-1.5"><Label htmlFor="body">Notes</Label><Textarea id="body" name="body" rows={5} required /></div>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <div className="flex gap-2"><Button type="submit" disabled={add.isPending}>Save note</Button><Button type="button" variant="ghost" onClick={() => setAdding(false)}>Cancel</Button></div>
            </form>
          )}
          <div className="space-y-3">
            {list.map((n) => (
              <article key={n.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-baseline justify-between gap-3"><h3 className="font-medium">{n.title}</h3><time className="shrink-0 text-xs text-muted-foreground">{formatDate(n.created_at)}</time></div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">{n.text}</p>
              </article>
            ))}
            {list.length === 0 && !adding && <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">No notes yet.</p>}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
