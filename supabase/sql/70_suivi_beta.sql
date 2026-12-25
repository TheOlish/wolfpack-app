-- Suivi de la bêta Gymonsters (hypothèses de l'audit du 14 déc.) : à lancer chaque lundi dans l'éditeur SQL de Supabase.
-- Lecture seule. Ne regarde que les joueurs Gymonsters (app = 'gym'). Aucune donnée de santé lue.
with joueurs as (
  select m.user_id, u.created_at as inscrit
  from public.members m join auth.users u on u.id = m.user_id
  where m.app = 'gym'
),
ev as (select e.* from public.events e join joueurs j on j.user_id = e.owner where e.app = 'gym'),
premiere as (select owner, min(at) as t from ev where name = 'session_done' group by owner),
quiz as (select owner, min(at) as t, max(data->>'lieu') as lieu, max((data->>'days')::int) as obj, max(nullif(data->>'src', '')) as src from ev where name = 'quiz_done' group by owner),
seances as (select owner, at from ev where name = 'session_done'),
canal as (select j.user_id, j.inscrit, coalesce(q.src, 'inconnu') as src from joueurs j left join quiz q on q.owner = j.user_id),
ouvertures as (select owner, (at at time zone 'Europe/Paris')::date as jour from ev where name = 'open' group by 1, 2)
select 'Joueurs inscrits' as indicateur, count(*)::text as valeur from joueurs
union all
select 'Quiz terminé', count(*)::text from quiz
union all
-- H1 : première séance dans les 48 h après l'inscription
select 'H1 · 1re séance en moins de 48 h (part des inscrits)',
  round(100.0 * count(*) filter (where p.t <= j.inscrit + interval '48 hours') / nullif(count(*), 0)) || ' %'
from joueurs j left join premiere p on p.owner = j.user_id
union all
select 'H1 bis · 1re séance en moins de 48 h, joueurs « maison »',
  round(100.0 * count(*) filter (where p.t <= j.inscrit + interval '48 hours') / nullif(count(*), 0)) || ' %'
from joueurs j join quiz q on q.owner = j.user_id left join premiere p on p.owner = j.user_id where q.lieu = 'maison'
union all
-- Retour à J7 et J30 : une ouverture de l'appli 7 (ou 30) jours ou plus après l'inscription
select 'Retour à J7 (part des inscrits depuis au moins 7 jours)',
  round(100.0 * count(distinct j.user_id) filter (where o.jour >= (j.inscrit at time zone 'Europe/Paris')::date + 7)
  / nullif(count(distinct j.user_id) filter (where j.inscrit <= now() - interval '7 days'), 0)) || ' %'
from joueurs j left join ouvertures o on o.owner = j.user_id
union all
select 'Retour à J30 (part des inscrits depuis au moins 30 jours)',
  round(100.0 * count(distinct j.user_id) filter (where o.jour >= (j.inscrit at time zone 'Europe/Paris')::date + 30)
  / nullif(count(distinct j.user_id) filter (where j.inscrit <= now() - interval '30 days'), 0)) || ' %'
from joueurs j left join ouvertures o on o.owner = j.user_id
union all
-- 24/12 : rétention mesurée en séances (et plus seulement en ouvertures de l'appli)
select 'Retour le lendemain (ouverture à J1, inscrits depuis au moins 1 jour)',
  round(100.0 * count(distinct j.user_id) filter (where o.jour = (j.inscrit at time zone 'Europe/Paris')::date + 1)
  / nullif(count(distinct j.user_id) filter (where j.inscrit <= now() - interval '1 day'), 0)) || ' %'
from joueurs j left join ouvertures o on o.owner = j.user_id
union all
select 'Séance en semaine 2 (jours 8 à 14, inscrits depuis au moins 14 jours)',
  round(100.0 * count(distinct j.user_id) filter (where s.at >= j.inscrit + interval '7 days' and s.at < j.inscrit + interval '14 days')
  / nullif(count(distinct j.user_id) filter (where j.inscrit <= now() - interval '14 days'), 0)) || ' %'
from joueurs j left join seances s on s.owner = j.user_id
union all
select 'Séance en semaine 4 (jours 22 à 28, inscrits depuis au moins 28 jours)',
  round(100.0 * count(distinct j.user_id) filter (where s.at >= j.inscrit + interval '21 days' and s.at < j.inscrit + interval '28 days')
  / nullif(count(distinct j.user_id) filter (where j.inscrit <= now() - interval '28 days'), 0)) || ' %'
from joueurs j left join seances s on s.owner = j.user_id
union all
-- 24/12 : d'où viennent les joueurs (lien ?src=… ou réponse au quiz)
select 'Source · inscrits par canal', string_agg(src || ' ' || n, ' · ' order by n desc, src)
from (select src, count(*) n from canal group by src) t
union all
select 'Source · 1re séance en moins de 48 h, par canal', string_agg(src || ' ' || pct || ' %', ' · ' order by src)
from (select c.src, round(100.0 * count(*) filter (where p.t <= c.inscrit + interval '48 hours') / count(*)) pct
      from canal c left join premiere p on p.owner = c.user_id group by c.src) t
union all
select 'Source · séance en semaine 2, par canal', string_agg(src || ' ' || coalesce(pct::text, '–') || ' %', ' · ' order by src)
from (select c.src, round(100.0 * count(distinct c.user_id) filter (where s.at >= c.inscrit + interval '7 days' and s.at < c.inscrit + interval '14 days')
      / nullif(count(distinct c.user_id) filter (where c.inscrit <= now() - interval '14 days'), 0)) pct
      from canal c left join seances s on s.owner = c.user_id group by c.src) t
union all
-- H3 : joueurs en duel ami
select 'H3 · joueurs liés à au moins un ami', count(distinct x.u)::text
from (select a as u from public.links union select b from public.links) x join joueurs j on j.user_id = x.u
union all
select 'Invitations : écran « Défie un proche » envoyé', count(*)::text from ev where name = 'defi_proche' and data->>'a' = 'envoye'
union all
select 'Parrainages récompensés (l''ami a fait sa 1re séance)', count(*)::text from ev where name = 'parrainage_recompense'
union all
select 'Cartes d''évolution partagées', count(*)::text from ev where name = 'evo_partage'
union all
select 'Cartes de dompteur ouvertes / partagées', (select count(*) from ev where name = 'carte_vue') || ' / ' || (select count(*) from ev where name = 'carte_partage')
union all
-- H6 : quêtes choisies
select 'H6 · quêtes choisies au quiz (moyenne)', round(avg(jsonb_array_length(case when jsonb_typeof(data->'q') = 'array' then data->'q' else '[]'::jsonb end)), 1)::text from ev where name = 'quests_pick'
union all
-- H7 : retour après une pause
select 'H7 · pauses prises', count(*)::text from ev where name = 'pause'
union all
select 'H7 · retours après une pause', count(*)::text from ev where name = 'pause_end'
union all
-- H8 : le coffre ne remplace pas le sport
select 'H8 · coffres ouverts / séances terminées (7 derniers jours)',
  (select count(*) from ev where name = 'chest_open' and at > now() - interval '7 days') || ' / ' ||
  (select count(*) from ev where name = 'session_done' and at > now() - interval '7 days')
union all
select 'Séances terminées (7 derniers jours)', count(*)::text from ev where name = 'session_done' and at > now() - interval '7 days'
union all
-- Objectif Pro (fausse porte du 23/12) : intérêt et prix. Un joueur ne compte qu'une fois (son dernier choix).
select 'Pro · joueurs ayant ouvert la fiche', count(distinct owner)::text from ev where name = 'pro_vu'
union all
select 'Pro · choix par prix (abo / pass pub / non)',
  string_agg(prix || ' € : ' || abo || ' / ' || pass || ' / ' || non, ' · ' order by prix)
from (select prix, count(*) filter (where choix = 'abo') abo, count(*) filter (where choix = 'pass') pass, count(*) filter (where choix = 'non') non
      from (select distinct on (owner) owner, data->>'prix' prix, data->>'choix' choix from ev where name = 'pro_choix' order by owner, at desc) d group by prix) t;
