import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockUsers } from "@/lib/mock-data";

export const Route = createFileRoute("/admin")({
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
  return (
    <AppShell>
      <h1 className="font-display text-3xl font-semibold">All users</h1>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">{mockUsers.length} users · {mockUsers.filter((u) => u.plan === "pro").length} on Pro</p>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Plan</TableHead><TableHead className="text-right">Clients</TableHead><TableHead>Joined</TableHead></TableRow></TableHeader>
          <TableBody>
            {mockUsers.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-medium whitespace-nowrap">{u.name}{u.role === "admin" && <Badge variant="outline" className="ml-2">admin</Badge>}</TableCell>
                <TableCell className="text-muted-foreground">{u.email}</TableCell>
                <TableCell><Badge variant={u.plan === "pro" ? "default" : "secondary"}>{u.plan === "pro" ? "Pro" : "Free"}</Badge></TableCell>
                <TableCell className="text-right">{u.clients}</TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">{u.joined}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AppShell>
  );
}
