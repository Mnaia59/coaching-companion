import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Plan } from "./plan";

export type Profile = { id: string; email: string | null; plan: Plan; is_admin: boolean; created_at: string };
export type Client = { id: string; name: string; email: string | null; phone: string | null; goal: string | null; created_at: string };
export type Note = { id: string; client_id: string; title: string | null; text: string; created_at: string };

export async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  if (error) throw error;
  return data as Profile | null;
}

export const clientsQuery = () =>
  queryOptions({
    queryKey: ["clients"],
    queryFn: async () => {
      const { data, error } = await supabase.from("clients").select("*").order("created_at");
      if (error) throw error;
      return data as Client[];
    },
  });

export const noteCountsQuery = () =>
  queryOptions({
    queryKey: ["notes", "counts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("notes").select("client_id");
      if (error) throw error;
      const counts: Record<string, number> = {};
      for (const n of data) counts[n.client_id] = (counts[n.client_id] ?? 0) + 1;
      return counts;
    },
  });

export const clientQuery = (id: string) =>
  queryOptions({
    queryKey: ["clients", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("clients").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data as Client | null;
    },
  });

export const notesQuery = (clientId: string) =>
  queryOptions({
    queryKey: ["notes", clientId],
    queryFn: async () => {
      const { data, error } = await supabase.from("notes").select("*").eq("client_id", clientId).order("created_at", { ascending: false });
      if (error) throw error;
      return data as Note[];
    },
  });

export const allProfilesQuery = () =>
  queryOptions({
    queryKey: ["profiles", "all"],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*").order("created_at");
      if (error) throw error;
      return data as Profile[];
    },
  });

export const formatDate = (iso: string) => iso.slice(0, 10);
export const isFreeLimitError = (e: unknown) => e instanceof Error ? e.message.includes("FREE_LIMIT_REACHED") : String((e as { message?: string })?.message ?? "").includes("FREE_LIMIT_REACHED");
