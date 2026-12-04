-- Let users update their own profile
grant update on public.profiles to authenticated;

create policy "Users can update own profile" on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid());
