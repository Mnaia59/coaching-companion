import { useRouteContext } from "@tanstack/react-router";

export function useSession() {
  const { user, profile } = useRouteContext({ from: "/_authenticated" });
  return { user, profile, plan: profile?.plan ?? "free", isAdmin: profile?.is_admin === true };
}
