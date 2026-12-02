import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "./site-header";

export function AuthForm({ mode }: { mode: "signup" | "login" }) {
  const navigate = useNavigate();
  const signup = mode === "signup";
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center"><Logo /></div>
        <form className="space-y-4 rounded-xl border border-border bg-card p-6"
          onSubmit={(e) => { e.preventDefault(); navigate({ to: "/dashboard" }); }}>
          <h1 className="font-display text-2xl font-semibold">{signup ? "Create your account" : "Welcome back"}</h1>
          {signup && (<div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" required /></div>)}
          <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" required /></div>
          <div className="space-y-1.5"><Label htmlFor="password">Password</Label><Input id="password" type="password" required /></div>
          <Button type="submit" className="w-full">{signup ? "Sign up" : "Log in"}</Button>
          <p className="text-center text-sm text-muted-foreground">
            {signup ? "Already have an account? " : "New to CoachNotes? "}
            <Link to={signup ? "/login" : "/signup"} className="font-medium text-primary hover:underline">{signup ? "Log in" : "Sign up"}</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
