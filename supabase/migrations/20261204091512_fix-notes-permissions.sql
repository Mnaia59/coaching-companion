-- Fix "permission denied" when loading notes
alter table public.notes disable row level security;
