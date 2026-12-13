-- Duels entre amis : chaque joueur a un code d'invitation ; entrer le code d'un ami crée un lien de duel.
-- Le duel Fré <-> Oli et le 2e duel Oli <-> Darli ne changent pas.
create table if not exists public.invites (
  owner uuid primary key references auth.users on delete cascade,
  code text unique not null
);
alter table public.invites enable row level security;

create table if not exists public.links (
  a uuid not null references auth.users on delete cascade,
  b uuid not null references auth.users on delete cascade,
  at timestamptz not null default now(),
  primary key (a, b),
  check (a < b)
);
alter table public.links enable row level security;
drop policy if exists "mes liens" on public.links;
create policy "mes liens" on public.links for select to authenticated using (auth.uid() in (a, b));
drop policy if exists "je quitte un duel" on public.links;
create policy "je quitte un duel" on public.links for delete to authenticated using (auth.uid() in (a, b));

create or replace function public.my_invite() returns text
language plpgsql security definer set search_path = public as $$
declare c text; al text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; i int;
begin
  if auth.uid() is null or not public.is_member() then return null; end if;
  loop
    select code into c from public.invites where owner = auth.uid();
    if c is not null then return c; end if;
    c := '';
    for i in 1..6 loop c := c || substr(al, 1 + floor(random() * length(al))::int, 1); end loop;
    begin
      insert into public.invites(owner, code) values (auth.uid(), c);
      return c;
    exception when unique_violation then c := null;
    end;
  end loop;
end $$;

create or replace function public.join_invite(p text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare o uuid; me uuid := auth.uid(); n text;
begin
  if me is null or not public.is_member() then return jsonb_build_object('err', 'Connecte-toi d’abord.'); end if;
  select owner into o from public.invites where code = upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g'));
  if o is null then return jsonb_build_object('err', 'Code inconnu. Vérifie les 6 caractères.'); end if;
  if o = me then return jsonb_build_object('err', 'C’est ton propre code : envoie-le à ton ami.'); end if;
  if exists (select 1 from public.links where a = least(o, me) and b = greatest(o, me)) then return jsonb_build_object('err', 'Vous êtes déjà en duel.'); end if;
  if (select count(*) from public.links where me in (a, b)) >= 3 then return jsonb_build_object('err', 'Tu as déjà 3 duels entre amis.'); end if;
  if (select count(*) from public.links where o in (a, b)) >= 3 then return jsonb_build_object('err', 'Ton ami a déjà 3 duels entre amis.'); end if;
  insert into public.links(a, b) values (least(o, me), greatest(o, me));
  select name into n from public.members where user_id = o;
  return jsonb_build_object('ok', true, 'name', n);
end $$;

create or replace function public.friends() returns table(uid uuid, name text, app text)
language sql stable security definer set search_path = public as $$
  select m.user_id, m.name, m.app
  from public.links l join public.members m on m.user_id = case when l.a = auth.uid() then l.b else l.a end
  where auth.uid() in (l.a, l.b)
  order by l.at
$$;

revoke all on function public.my_invite() from public, anon;
revoke all on function public.join_invite(text) from public, anon;
revoke all on function public.friends() from public, anon;
grant execute on function public.my_invite() to authenticated;
grant execute on function public.join_invite(text) to authenticated;
grant execute on function public.friends() to authenticated;

-- Lecture : identique à avant, plus le résumé de duel entre amis liés
create or replace function public.can_read(target uuid, k text default null) returns boolean
language sql stable security definer set search_path = public as $$
  select target = auth.uid() or exists (
    select 1 from public.members a join public.members b on b.user_id = target
    where a.user_id = auth.uid() and (
      (a.app in ('fre','oli') and b.app in ('fre','oli'))
      or (k = 'duel' and ((a.app = 'oli' and b.app = 'dar') or (a.app = 'dar' and b.app = 'oli')))
    ))
  or (k = 'duel' and exists (
    select 1 from public.links l where (l.a = auth.uid() and l.b = target) or (l.b = auth.uid() and l.a = target)))
$$;
select 'ok' r;
