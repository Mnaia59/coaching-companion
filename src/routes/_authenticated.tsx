import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { fetchProfile } from "@/lib/data";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/login" });
    const profile = await fetchProfile(data.user.id);
    return { user: { id: data.user.id, email: data.user.email ?? "" }, profile };
  },
  component: () => <Outlet />,
});
