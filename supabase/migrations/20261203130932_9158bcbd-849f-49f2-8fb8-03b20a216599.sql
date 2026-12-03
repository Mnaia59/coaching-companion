create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  plan text not null default 'free',
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
grant select on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

create policy "Own profile or admin can read" on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.is_admin()));

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email);
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  name text not null,
  email text,
  phone text,
  goal text,
  created_at timestamptz not null default now()
);
create index clients_owner_idx on public.clients(owner_id);
grant select, insert, update, delete on public.clients to authenticated;
grant all on public.clients to service_role;
alter table public.clients enable row level security;
create policy "Owners read clients" on public.clients for select to authenticated using (owner_id = (select auth.uid()));
create policy "Owners add clients" on public.clients for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "Owners edit clients" on public.clients for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "Owners delete clients" on public.clients for delete to authenticated using (owner_id = (select auth.uid()));

create or replace function public.enforce_free_client_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce((select plan from public.profiles where id = new.owner_id), 'free') = 'free'
     and (select count(*) from public.clients where owner_id = new.owner_id) >= 3 then
    raise exception 'FREE_LIMIT_REACHED: Free plan allows up to 3 clients';
  end if;
  return new;
end $$;
revoke execute on function public.enforce_free_client_limit() from public, anon, authenticated;
create trigger clients_free_limit before insert on public.clients
for each row execute function public.enforce_free_client_limit();

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  owner_id uuid not null default auth.uid(),
  title text,
  text text not null,
  created_at timestamptz not null default now()
);
create index notes_client_idx on public.notes(client_id);
create index notes_owner_idx on public.notes(owner_id);
grant select, insert, update, delete on public.notes to authenticated;
grant all on public.notes to service_role;
alter table public.notes enable row level security;
create policy "Owners read notes" on public.notes for select to authenticated using (owner_id = (select auth.uid()));
create policy "Owners add notes to own clients" on public.notes for insert to authenticated
with check (owner_id = (select auth.uid()) and exists (select 1 from public.clients c where c.id = client_id and c.owner_id = (select auth.uid())));
create policy "Owners edit notes" on public.notes for update to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()) and exists (select 1 from public.clients c where c.id = client_id and c.owner_id = (select auth.uid())));
create policy "Owners delete notes" on public.notes for delete to authenticated using (owner_id = (select auth.uid()));