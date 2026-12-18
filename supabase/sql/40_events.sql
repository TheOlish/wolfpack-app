-- Mesure d'usage (lot 2) : étapes clés du parcours (ouverture du jour, quiz terminé, séance commencée/terminée, coffre ouvert).
-- Écriture seulement par le joueur connecté, aucune lecture depuis l'appli. Effacé avec le compte (cascade).
create table if not exists public.events (id bigint generated always as identity primary key, owner uuid not null default auth.uid() references auth.users(id) on delete cascade, at timestamptz not null default now(), app text not null, name text not null, data jsonb not null default '{}'::jsonb check (octet_length(data::text) < 2000));
alter table public.events enable row level security;
drop policy if exists events_insert on public.events;
create policy events_insert on public.events for insert to authenticated with check (owner = auth.uid());
revoke all on public.events from anon, authenticated;
grant insert on public.events to authenticated;
