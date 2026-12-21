-- Durcissement (21 déc.) : les visiteurs non connectés ne peuvent plus appeler les fonctions internes.
-- Les joueurs connectés gardent l'accès à celles qu'utilisent les règles d'accès.
do $$
declare f text;
begin
  foreach f in array array['public.app_count(text)','public.can_read(uuid,text)','public.is_member()','public.member_count()'] loop
    begin execute 'grant execute on function '||f||' to authenticated'; exception when undefined_function then null; end;
  end loop;
  foreach f in array array['public.app_count(text)','public.can_read(uuid,text)','public.is_member()','public.member_count()','public.notify_duel()','public.seed_fre()','public.seed_state()'] loop
    begin execute 'revoke execute on function '||f||' from anon, public'; exception when undefined_function then null; end;
  end loop;
end $$;
select 'ok' as durcissement;
