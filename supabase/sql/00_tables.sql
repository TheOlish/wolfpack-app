-- Gymonsters — tables du schéma public (relevé sur la base en ligne le 13/12/2026)
-- Clés, index et règles d'accès (RLS) : voir supabase/README.md.
create table if not exists public.members   (user_id uuid not null, name text not null, app text not null);
create table if not exists public.logs      (id text not null, owner uuid not null default auth.uid(), data jsonb not null, updated_at timestamptz not null default now());
create table if not exists public.checkins  (owner uuid not null default auth.uid(), date date not null, data jsonb not null);
create table if not exists public.quests    (owner uuid not null default auth.uid(), date date not null, data jsonb not null);
create table if not exists public.state     (owner uuid not null default auth.uid(), key text not null, data jsonb not null);
create table if not exists public.invites   (owner uuid not null, code text not null);
create table if not exists public.links     (a uuid not null, b uuid not null, at timestamptz not null default now());
create table if not exists public.notif_log (owner uuid not null, tag text not null, at timestamptz not null default now());
create table if not exists public.app_secrets (key text not null, value text not null); -- valeurs jamais dans le dépôt
