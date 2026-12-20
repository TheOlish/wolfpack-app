-- Défis de la ligue Gymonsters : j'invite un joueur de la ligue, il accepte ou refuse,
-- le duel commence le lundi suivant. 3 invitations en attente au maximum, 7 jours pour répondre,
-- 3 duels entre amis au maximum (comme les codes).

create table if not exists public.challenges (
  frm uuid not null, too uuid not null, at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled')),
  primary key (frm, too, at));
alter table public.challenges enable row level security;
drop policy if exists "mes défis" on public.challenges;
create policy "mes défis" on public.challenges for select to authenticated using (auth.uid() in (frm, too));

-- un duel peut démarrer plus tard (lundi suivant pour un défi accepté)
alter table public.links add column if not exists starts date;

-- la ligue donne aussi l'identifiant du joueur, pour pouvoir le défier
drop function if exists public.league();
create function public.league() returns table(app text, name text, lvl int, crea text, status text, wk jsonb, uid uuid)
language sql stable security definer set search_path = public as $$
  select m.app, m.name, coalesce((s.data->>'lvl')::int, 0), s.data->>'crea', s.data->>'status', coalesce(s.data->'wk', '{}'::jsonb), m.user_id
  from public.members m left join public.state s on s.owner = m.user_id and s.key = 'duel'
  where public.is_member()
$$;

-- mes amis, avec la date de début du duel
drop function if exists public.friends();
create function public.friends() returns table(uid uuid, name text, app text, starts date)
language sql stable security definer set search_path = public as $$
  select m.user_id, m.name, m.app, l.starts
  from public.links l join public.members m on m.user_id = case when l.a = auth.uid() then l.b else l.a end
  where auth.uid() in (l.a, l.b)
  order by l.at
$$;

create or replace function public.challenge_send(target uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null or target is null or target = me then return jsonb_build_object('err', 'Invitation impossible.'); end if;
  if not exists (select 1 from public.members where user_id = me and app = 'gym')
     or not exists (select 1 from public.members where user_id = target and app = 'gym') then
    return jsonb_build_object('err', 'Ce joueur ne peut pas encore être défié.'); end if;
  if exists (select 1 from public.links where a = least(me, target) and b = greatest(me, target)) then
    return jsonb_build_object('err', 'Vous êtes déjà en duel.'); end if;
  if exists (select 1 from public.challenges where status = 'pending' and at > now() - interval '7 days'
             and ((frm = me and too = target) or (frm = target and too = me))) then
    return jsonb_build_object('err', 'Une invitation est déjà en attente entre vous.'); end if;
  if (select count(*) from public.challenges where frm = me and status = 'pending' and at > now() - interval '7 days') >= 3 then
    return jsonb_build_object('err', 'Tu as déjà 3 invitations en attente.'); end if;
  if (select count(*) from public.links where me in (a, b)) >= 3 then return jsonb_build_object('err', 'Tu as déjà 3 duels entre amis.'); end if;
  if (select count(*) from public.links where target in (a, b)) >= 3 then return jsonb_build_object('err', 'Ce joueur a déjà 3 duels entre amis.'); end if;
  insert into public.challenges(frm, too) values (me, target);
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.challenge_answer(sender uuid, accept boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); d date; n int;
begin
  update public.challenges set status = case when accept then 'accepted' else 'declined' end
   where frm = sender and too = me and status = 'pending' and at > now() - interval '7 days';
  get diagnostics n = row_count;
  if n = 0 then return jsonb_build_object('err', 'Cette invitation n’est plus valable.'); end if;
  if not accept then return jsonb_build_object('ok', true); end if;
  if (select count(*) from public.links where me in (a, b)) >= 3 or (select count(*) from public.links where sender in (a, b)) >= 3 then
    return jsonb_build_object('err', 'L’un de vous a déjà 3 duels entre amis.'); end if;
  d := (date_trunc('week', (now() at time zone 'Europe/Paris')::date) + interval '7 days')::date;
  insert into public.links(a, b, starts) values (least(me, sender), greatest(me, sender), d)
  on conflict do nothing;
  return jsonb_build_object('ok', true, 'starts', d);
end $$;

create or replace function public.challenge_cancel(target uuid) returns jsonb
language sql security definer set search_path = public as $$
  update public.challenges set status = 'cancelled' where frm = auth.uid() and too = target and status = 'pending';
  select jsonb_build_object('ok', true);
$$;

-- invitations reçues et envoyées encore valables
create or replace function public.challenges_mine() returns table(dir text, uid uuid, name text, at timestamptz)
language sql stable security definer set search_path = public as $$
  select case when c.frm = auth.uid() then 'out' else 'in' end, m.user_id, m.name, c.at
  from public.challenges c join public.members m on m.user_id = case when c.frm = auth.uid() then c.too else c.frm end
  where auth.uid() in (c.frm, c.too) and c.status = 'pending' and c.at > now() - interval '7 days'
  order by c.at desc
$$;

revoke all on function public.league() from public, anon;
revoke all on function public.friends() from public, anon;
revoke all on function public.challenge_send(uuid) from public, anon;
revoke all on function public.challenge_answer(uuid, boolean) from public, anon;
revoke all on function public.challenge_cancel(uuid) from public, anon;
revoke all on function public.challenges_mine() from public, anon;
grant execute on function public.league() to authenticated;
grant execute on function public.friends() to authenticated;
grant execute on function public.challenge_send(uuid) to authenticated;
grant execute on function public.challenge_answer(uuid, boolean) to authenticated;
grant execute on function public.challenge_cancel(uuid) to authenticated;
grant execute on function public.challenges_mine() to authenticated;
select 'ok' r;
