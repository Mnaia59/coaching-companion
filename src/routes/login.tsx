import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

type LoginSearch = { reset?: boolean };

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): LoginSearch =>
    search["reset"] === true || search["reset"] === "true" ? { reset: true } : {},
  head: () => ({
    meta: [
      { title: "Log in — CoachNotes" },
      { name: "description", content: "Log in to your CoachNotes account." },
      { property: "og:title", content: "Log in — CoachNotes" },
      { property: "og:description", content: "Log in to your CoachNotes account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const { reset } = Route.useSearch();
  return <AuthForm mode="login" notice={reset ? "Your password was updated. Log in with your new password." : undefined} />;
}
