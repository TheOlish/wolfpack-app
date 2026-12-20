# Supabase — Gymonsters

Projet `gaiclzklhbkxpjgduoxw`, région Irlande (UE). Aucune clé ni aucun secret dans ce dossier.

## Fichiers

| Fichier | Contenu |
| --- | --- |
| `sql/00_tables.sql` | les 9 tables, relevées sur la base en ligne |
| `sql/10_league.sql` | `can_read` (version ligue), `league()`, déclencheur `notify_duel`, règles « lecture duo » et « membre se declare » |
| `sql/20_friends.sql` | tables `invites` et `links`, `my_invite`, `join_invite`, `friends`, `can_read` (version actuelle, avec les amis) |
| `functions/remind-push/index.ts` | fonction Edge des rappels et notifications de séance |

Ordre d'application : 00, 10, 20. La version de `can_read` dans `20_friends.sql` est celle en production.

## Pas encore exporté (à compléter depuis la base en ligne)

- Clés primaires, contraintes (`members_app_check` : fre, oli, dar, gym), index (`members_app_solo` : une ligne par appli sauf gym).
- Règles d'accès de base : chaque table, lecture et écriture de ses propres lignes (`owner = auth.uid()`), lecture croisée via `can_read`. Gym limité à 1000 joueurs dans « membre se declare ».
- Fonctions `is_member`, `app_count`, `delete_me` (efface toutes les données d'un compte gym puis le compte).
- Fonction Edge `duel-push` et la tâche `pg_cron` qui appelle `remind-push` toutes les 5 minutes.

## Secrets (jamais dans le dépôt)

Clé `service_role`, mot de passe de la base, clé VAPID privée et secret du déclencheur : dans les secrets des fonctions Edge et dans `app_secrets`.

## Journal d'erreurs

Chaque joueur garde ses 20 dernières erreurs dans sa ligne `state` de clé `errlog` (module `src/errlog.js`). Messages nettoyés : nom de fichier au lieu de l'adresse complète, e-mails masqués. Pour les lire (éditeur SQL) :

```sql
select m.name, m.app, e.data->>'at' as maj, x->>'t' as quand, x->>'m' as message, x->>'n' as fois, x->>'ua' as appareil, x->>'v' as version
from state e join members m on m.user_id = e.owner, jsonb_array_elements(e.data->'list') x
where e.key = 'errlog' order by x->>'t' desc limit 50;
```

## Questionnaire testeurs
Les réponses de `testeurs.html` arrivent dans la table `survey` (envoi seulement, aucune lecture possible depuis le site).
Pour les lire, dans l'éditeur SQL : `select created_at, data from public.survey order by created_at desc;`
Table à supprimer après la version test (promesse faite aux testeurs).

## Copie de test (lot 2)
- Projet Supabase « gymonsters-test » (réf. lnazmxpgwizptkyvbiet), même schéma que la production (14 règles, 12 fonctions, 3 déclencheurs, 10 tables), relevé et appliqué le 18/12/2026. Aucune vraie donnée.
- Différences voulues : `notify_duel` ne fait rien (aucune notification depuis la copie), pas de tâche `pg_cron`, pas de fonction Edge.
- Applis de test : `/test/index.html`, `/test/oli.html`, `/test/gym.html` (badge rouge TEST). Elles utilisent les fichiers de la racine (`<base href="../">`) et un stockage local séparé (préfixe `T_`), pour ne jamais toucher aux données des vraies applis sur le même téléphone.

## Mesure d'usage
Table `events` (`sql/40_events.sql`), en production et dans la copie de test. Écrite par `src/metrics.js` (Gymonsters seulement) : `open` (une fois par jour), `quiz_done`, `session_start`, `session_done`, `chest_open`.
Lecture : `select name, count(*), count(distinct owner) from public.events group by 1 order by 2 desc;`

## Sauvegarde et restauration (répétées le 20/12/2026)
- Copie de toutes les données de production (members, logs, checkins, quests, state sauf `push`, invites, links) prise en lecture seule depuis l'éditeur SQL, puis restaurée dans le projet de test, schéma `snap` (règles d'accès activées, invisible depuis les applis).
- Vérification : nombre de lignes et empreinte md5 de chaque table identiques entre la production et la copie restaurée.
- Requête d'empreinte (à lancer des deux côtés, en changeant `public.` en `snap.`) :
```sql
with r as (select 'members' t,to_jsonb(x) j from public.members x union all select 'logs',to_jsonb(x) from public.logs x
 union all select 'checkins',to_jsonb(x) from public.checkins x union all select 'quests',to_jsonb(x) from public.quests x
 union all select 'state',to_jsonb(x) from public.state x where x.key<>'push' union all select 'invites',to_jsonb(x) from public.invites x
 union all select 'links',to_jsonb(x) from public.links x)
select t,count(*),md5(string_agg(j::text,'|' order by j::text)) from r group by t order by t;
```
- Les abonnements aux notifications (`state` clé `push`) ne sont pas copiés : ils se recréent à la prochaine ouverture de l'appli.

## Fusion, étape 1 : une seule porte d'entrée
Gymonsters (`gym.html`) est la porte d'entrée unique. Un compte fondateur (Fré ou Oli) qui s'y connecte est renvoyé vers son appli dans le même dossier (`./` ou `oli.html`, ou leurs copies sous `/test/`), sans perdre sa session. Aucune donnée n'est modifiée en base. Retour arrière : annuler le commit.

## Rappels serveur (déployés le 21/12/2026 depuis le tableau de bord)
`functions/remind-push/index.ts` : plus aucun rappel pendant une pause (`pz` publié dans l'état `duel`), quêtes restantes calculées sur le nombre de quêtes du joueur (`qn`), rappel du bilan le dimanche 19-21 h (Gymonsters), un seul message bienveillant après 7 jours sans séance (Gymonsters). Déployés directement en production : le projet de test n'a pas de fonctions ni de clés de notification. Retour arrière : recoller la version du commit e1becbf et redéployer.

## Défis de la ligue (21/12/2026)
`sql/50_challenges.sql`, passé sur le projet de test puis en production. Table `challenges` (invitations), colonne `links.starts` (duel qui démarre le lundi suivant), `league()` renvoie aussi `uid`, `friends()` renvoie `starts`, fonctions `challenge_send`, `challenge_answer`, `challenge_cancel`, `challenges_mine`. Règles : joueurs Gymonsters uniquement, 3 invitations en attente au maximum, 7 jours pour répondre, 3 duels entre amis au maximum.
