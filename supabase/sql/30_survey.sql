-- Questionnaire testeurs : n'importe qui peut déposer ses réponses, personne ne peut les lire depuis l'appli
-- (lecture uniquement depuis le tableau de bord Supabase). À supprimer après la bêta.
create table if not exists public.survey (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 6000)
);
alter table public.survey enable row level security;
drop policy if exists survey_insert on public.survey;
create policy survey_insert on public.survey for insert to anon, authenticated with check (true);
revoke all on public.survey from anon, authenticated;
grant insert on public.survey to anon, authenticated;
