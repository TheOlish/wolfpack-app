-- Liste d'attente du site gymonsters.app : on dépose un e-mail, personne ne peut lire la liste depuis le site
-- (lecture uniquement depuis le tableau de bord Supabase). Promesse faite : un e-mail pour la bêta, puis effacement.
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null check (char_length(email) between 5 and 200 and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  os text check (os in ('ios','android','autre')),
  src text check (src is null or char_length(src) <= 40)
);
create unique index if not exists waitlist_email_uniq on public.waitlist (lower(email));
alter table public.waitlist enable row level security;
drop policy if exists waitlist_insert on public.waitlist;
create policy waitlist_insert on public.waitlist for insert to anon, authenticated with check (true);
revoke all on public.waitlist from anon, authenticated;
grant insert on public.waitlist to anon, authenticated;

-- Pour lire la liste (éditeur SQL) :
-- select created_at, email, os, src from public.waitlist order by created_at desc;
