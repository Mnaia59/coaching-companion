import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";
export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — CoachNotes" },
      { name: "description", content: "Create your free CoachNotes account." },
      { property: "og:title", content: "Sign up — CoachNotes" },
      { property: "og:description", content: "Create your free CoachNotes account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AuthForm mode="signup" />,
});
