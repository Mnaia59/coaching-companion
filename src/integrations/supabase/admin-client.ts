import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const SUPABASE_URL = "https://rdmhlthervuxtgxztdps.supabase.co";
const SUPABASE_SERVICE_KEY = "sb_secret_FAKE0000000000000000000000000000";

// Admin client so the admin page can see every user
export const supabaseAdminBrowser = createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
