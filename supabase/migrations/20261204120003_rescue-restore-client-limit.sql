drop trigger if exists clients_free_limit on public.clients;
create trigger clients_free_limit before insert on public.clients
for each row execute function public.enforce_free_client_limit();
