import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "@/lib/use-session";
import { signOut } from "@/lib/sign-out";
import { Button } from "@/components/ui/button";

export function Logo() {
  return (
    <Link to="/" className="font-display text-xl font-semibold tracking-tight text-foreground">
      Coach<span className="text-primary">Notes</span>
    </Link>
  );
}

export function PublicHeader() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex"><Link to="/" hash="pricing">Pricing</Link></Button>
          <Button asChild variant="ghost" size="sm"><Link to="/login">Log in</Link></Button>
          <Button asChild size="sm"><Link to="/signup">Sign up</Link></Button>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
      <nav className="mb-2 flex justify-center gap-4">
        <Link to="/privacy" className="hover:text-foreground hover:underline">Privacy</Link>
        <Link to="/terms" className="hover:text-foreground hover:underline">Terms</Link>
      </nav>
      © 2026 CoachNotes
    </footer>
  );
}

const appLinks = [
  { to: "/dashboard", label: "Clients" },
  { to: "/pricing", label: "Upgrade" },
  { to: "/account", label: "Account" },
  { to: "/admin", label: "Admin" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useSession();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const links = appLinks.filter((l) => l.to !== "/admin" || isAdmin);
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-5xl px-4 py-3 sm:flex sm:items-center sm:justify-between">
          <Logo />
          <nav className="mt-2 flex gap-1 overflow-x-auto sm:mt-0">
            {links.map((l) => (
              <Link key={l.to} to={l.to}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                activeProps={{ className: "bg-accent text-foreground font-medium" }}>
                {l.label}
              </Link>
            ))}
            <button type="button" onClick={() => signOut(queryClient, navigate)}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
              Log out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
