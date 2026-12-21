-- Test de charge du 21/12/2026 (projet de test, 5 000 joueurs simulés, 8 semaines d'historique)
-- Sans index, lire ses séances au chargement de l'appli prenait 7,7 s (parcours des 120 000 séances,
-- règle d'accès vérifiée ligne par ligne). Avec l'index : 18 ms.
create index if not exists logs_owner_idx on public.logs(owner);
create index if not exists events_owner_idx on public.events(owner);
-- Mesures après index (un joueur, base remplie) :
--   logs 18 ms · checkins 9 ms · quests 54 ms · state 6 ms · friends() 12 ms · duel d'un ami 1 ms
--   league() 100 à 350 ms, réponse de 714 ko pour 5 000 joueurs (à filtrer par palier si la ligue grossit)
--   members select * : 404 ko pour 5 000 joueurs -> l'appli Gymonsters ne lit plus que sa propre ligne
-- Plafond d'inscription : app_count('gym') < 1000 dans la règle « membre se declare ».
-- À relever au passage à Supabase Pro (8 Go) : 8 semaines de 5 000 joueurs occupent environ 250 Mo.
select 'ok' r;
