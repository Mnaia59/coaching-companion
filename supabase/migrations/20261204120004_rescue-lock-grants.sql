-- Logged-out visitors never read or write these tables.
revoke all on public.profiles, public.clients, public.notes from anon;

-- Logged-in users only need select/insert/update/delete (limited further by RLS).
revoke truncate, references, trigger on public.profiles, public.clients, public.notes from authenticated;

-- Profiles are created by the handle_new_user trigger and changed only by the server (service role).
revoke insert, update, delete on public.profiles from authenticated;
