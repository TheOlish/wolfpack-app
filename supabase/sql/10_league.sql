-- Lecture : Fré <-> Oli comme avant ; Oli <-> Darli seulement le résumé de duel
create or replace function public.can_read(target uuid, k text default null) returns boolean
language sql stable security definer set search_path = public as $$
  select target = auth.uid() or exists (
    select 1 from public.members a join public.members b on b.user_id = target
    where a.user_id = auth.uid() and (
      (a.app in ('fre','oli') and b.app in ('fre','oli'))
      or (k = 'duel' and ((a.app = 'oli' and b.app = 'dar') or (a.app = 'dar' and b.app = 'oli')))
    ))
$$;
drop policy if exists "lecture duo" on public.logs;
drop policy if exists "lecture duo" on public.checkins;
drop policy if exists "lecture duo" on public.quests;
drop policy if exists "lecture duo" on public.state;
create policy "lecture duo" on public.logs for select to authenticated using (public.can_read(owner));
create policy "lecture duo" on public.checkins for select to authenticated using (public.can_read(owner));
create policy "lecture duo" on public.quests for select to authenticated using (public.can_read(owner));
create policy "lecture duo" on public.state for select to authenticated using (public.can_read(owner, key));
-- 3e membre : uniquement l'appli de Darli
drop policy if exists "membre se declare" on public.members;
create policy "membre se declare" on public.members for insert to authenticated
  with check (user_id = auth.uid() and (public.member_count() < 2 or (app = 'dar' and public.member_count() < 3)));
-- Ligue : seulement nom, créature, niveau et points par semaine
create or replace function public.league() returns table(app text, name text, lvl int, crea text, status text, wk jsonb)
language sql stable security definer set search_path = public as $$
  select m.app, m.name, coalesce((s.data->>'lvl')::int, 0), s.data->>'crea', s.data->>'status', coalesce(s.data->'wk', '{}'::jsonb)
  from public.members m left join public.state s on s.owner = m.user_id and s.key = 'duel'
  where public.is_member()
$$;
revoke all on function public.league() from public, anon;
grant execute on function public.league() to authenticated;
-- Notification « séance bouclée » : passe par remind-push, qui connaît les duels
create or replace function public.notify_duel() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.key = 'duel' and (tg_op = 'INSERT' or old.data->>'rev' is distinct from new.data->>'rev') then
    perform net.http_post(
      url := 'https://gaiclzklhbkxpjgduoxw.supabase.co/functions/v1/remind-push?ev=session',
      headers := jsonb_build_object('Content-Type','application/json','x-hook',(select value from public.app_secrets where key = 'hook')),
      body := jsonb_build_object('owner', new.owner),
      timeout_milliseconds := 20000);
  end if;
  return new;
end $$;
select 'ok' r;
