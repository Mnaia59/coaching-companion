import type { QueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export async function signOut(queryClient: QueryClient, navigate: (o: { to: "/login"; replace: true }) => unknown) {
  await queryClient.cancelQueries();
  queryClient.clear();
  await supabase.auth.signOut();
  navigate({ to: "/login", replace: true });
}
