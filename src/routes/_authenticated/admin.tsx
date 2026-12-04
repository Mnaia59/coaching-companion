import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/data";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  // UI guard only; the database admin read policy is the real lock.
  beforeLoad: ({ context }) => {
    if (!context.profile?.is_admin) throw redirect({ to: "/dashboard" });
  },
  head: () => ({
    meta: [
      { title: "Admin — CoachNotes" },
      { name: "description", content: "All CoachNotes users." },
      { property: "og:title", content: "Admin — CoachNotes" },
      { property: "og:description", content: "All CoachNotes users." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const { data: users = [] } = useQuery({
    queryKey: ["admin-profiles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  return (
    <AppShell>
      <h1 className="font-display text-3xl font-semibold">All users</h1>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">{users.length} users · {users.filter((u) => u.plan === "pro").length} on Pro</p>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <Table>
          <TableHeader><TableRow><TableHead>Email</TableHead><TableHead>Plan</TableHead><TableHead>Joined</TableHead></TableRow></TableHeader>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-medium">{u.email}{u.is_admin && <Badge variant="outline" className="ml-2">admin</Badge>}</TableCell>
                <TableCell><Badge variant={u.plan === "pro" ? "default" : "secondary"}>{u.plan === "pro" ? "Pro" : "Free"}</Badge></TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(u.created_at)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AppShell>
  );
}
