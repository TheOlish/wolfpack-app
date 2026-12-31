# Gymonsters — état du projet

Mis à jour le 30 déc. 2026. À lire au début de chaque session, avant de toucher à quoi que ce soit.
Règle : une case n'est cochée que si c'est vérifié. « Préparé » ≠ « fait ».

## Objectif
Sortie le même jour sur App Store et Play Store, fin janvier 2027. Bêta (TestFlight + test fermé Play) le 12 janvier.
Plan détaillé et calendrier TikTok : doc « Gymonsters — Plan de lancement » (claude.ai/artifact/QJbHp2pPSD1e2Rd9SRMqQ4).

## Ce qui existe (vérifié)
- **Jeu** : `gym.html` (public), construit depuis `src/` par `python3 src/build.py`. Applis perso à part : `index.html` (Fré), `oli.html`, `darli.html`. Copies de test dans `test/`.
- **Mobile** : Capacitor dans `mobile/` — identifiant `com.gymonsters.app`, version 0.9.0, portrait, icônes et écrans de démarrage prêts. Compilation iPhone sans Mac prévue via Codemagic (`codemagic.yaml`).
- **Base** : Supabase, deux projets séparés — prod `gaiclzklhbkxpjgduoxw`, test `lnazmxpgwizptkyvbiet`. RLS active, index en place, test de charge 5 000 joueurs passé sur la base de test.
- **Conformité** : pages légales (`legal.html`), consentement données de santé, suppression de compte dans l'appli, mot de passe oublié.
- **Store** : fiches FR, captures, icône Play 512, bannière 1024×500 (`mobile/store/`).
- **Contrôles** : `src/test/check.sh` (chargement des 4 applis, Nezumi, salles, duel Fré-Oli intact, quiz, auto-contrôle). Tourne avant chaque mise en ligne.
- **Vidéos** : 3 pubs animées avec voix off, pilotes de séries dans `video/series/`.

## En cours
- Vidéos TikTok de la semaine 1 (première publication le 4 janv. à 18 h). Plans animés : besoin du PC d'Oli allumé (Flow, Gemini).

## Bloquants (action d'Oli)
| Quoi | Statut |
|---|---|
| Compte Apple Developer (99 €/an) | payé le 30 déc. (inscription via le site, l'app ne proposait que le permis) — activation par e-mail en attente |
| Compte Google Play Console (25 $) | créé le 30 déc. (perso, nom public « Gymonsters ») — vérif. identité en cours ; **vérif. sur un vrai téléphone Android requise** : Oli en achète un |
| Nom de domaine | **gymonsters.app** acheté le 30 déc. chez Cloudflare (renouv. auto). Site : dépôt `TheOlish/gymonsters-site` (GitHub Pages), séparé de ce dépôt pour ne pas changer l'adresse des applis de Fré et d'Oli |
| Compte Codemagic | créé le 30 déc. (connexion GitHub) |
| Compte TikTok pro + vérification EI | à confirmer |
| Service de testeurs Android (15 $) | le 3 janv., une fois le test fermé en ligne |

## À faire avant la bêta (Claude, sauf mention)
- [ ] Compiler Android (AAB signé) et iPhone, envoyer en test fermé Play + TestFlight — Oli clique « publier ».
- [ ] Formulaires : sécurité des données (Play), confidentialité (Apple), classification d'âge — Claude prépare, Oli colle.
- [ ] **Compte de démo pour la revue Apple** : compte sur la vraie base, déjà rempli (créature, séances, un duel), + notes pour l'examinateur (comment se connecter, où voir le duel et la suppression de compte). Le mot de passe est saisi par Oli dans App Store Connect, jamais dans le dépôt.
- [ ] **Sauvegarde et restauration de la base** : procédure écrite, testée une fois sur la base de test (export → restauration → vérification). Sauvegardes automatiques avec Supabase Pro fin janvier.
- [ ] Page d'accueil sur le domaine : iPhone → TestFlight, Android → test fermé.
- [ ] Test complet sur un vrai iPhone et un vrai Android (Oli + Fré) : inscription, mail, mot de passe oublié, séance, duel, suppression de compte.

## Règles qui ne bougent pas
- Pas de dépense, de publication publique ou d'action irréversible sans l'accord d'Oli.
- Duel Fré-Oli : scores et stats intouchables. Règles du jeu : changent seulement le lundi.
- Programmes (Fré, Oli) : on en parle avant de modifier quoi que ce soit.
- Aucun secret dans le dépôt (public). Jamais de clé `service_role` côté client.
- Vidéos : pas d'avant/après de corps, étiquette IA cochée, personnages inventés.

## Prochaine action
Oli crée le compte Apple, puis Google Play. Dès qu'un des deux est validé, Claude prépare la compilation et l'envoi en test.

## Après la sortie (première mise à jour, février 2027)
- Arrivée dans une nouvelle région : la créature du joueur, de dos, face au paysage, en plein écran à la première entrée dans la zone.
  - Créatures de dos détourées (12 × 5 = 60 images), posées sur les 6 décors voyage/r1 à r6 : pas 360 images.
  - Lot 1 : formes 1 et 2 (24 images). Lot 2 : formes 3 à 5, pendant que les joueurs progressent.
  - Image de face donnée en référence à chaque génération ; Oli valide par planche de 12.
  - À annoncer sur TikTok comme nouveauté.
