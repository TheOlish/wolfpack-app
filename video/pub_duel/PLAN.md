# Pub n°3 « Le duel du couple » (TikTok, ~24 s, 1080x1920)

Rendu : `python3 render_duel.py` → `gymonsters_pub_duel.mp4` (aperçus : `PREVIEW=1.0,2.0 python3 render_duel.py`).

| t | Plan | Texte | Source |
|---|---|---|---|
| 0–2,2 | Elle montre le score (téléphone vert incrusté) | Ma copine m'a défié sur une appli de muscu | keys/k1_elle + cap/duel.jpg |
| 2,2–4,6 | Lui, choqué, secousse | …et ça fait 3 semaines qu'elle m'éclate | keys/k2_lui_choc + cap/duel.jpg |
| 4,6–7,8 | Vrai écran du duel, défilement + pastilles | Chaque séance = des points / Chaque lundi, un gagnant | cap/duel.jpg |
| 7,8–9,8 | Loup gris sous la pluie | Même mon loup me faisait la tête | creatures/loup0 |
| 9,8–12,4 | 6 h du matin, squat, esprit loup — drop | 6H DU MAT. / Plus d'excuses. | keys/k3_6h (clip Flow possible) |
| 12,4–15,0 | Évolution loup0 → loup1 → loup2 | SEMAINE 4 / IL ÉVOLUE. | creatures/ |
| 15,0–17,8 | Tous les deux sur les tapis, score qui se retourne | Semaine 5. / TOI 610 – 590 LÉA / JE MÈNE. | keys/k4_tapis (clip Flow possible) |
| 17,8–21,0 | Carte de fin loup vs taureau | GYMONSTERS / Défie qui tu veux. / Gratuit · Bêta ouverte / Qui gagne chez vous ? ↓ | creatures/ |

- Pas d'avant/après physique (interdit en pub payante TikTok) : la transformation, c'est la créature.
- Noms fictifs (Toi / Léa) ; scores de l'écran duel posés à la main pour une mi-semaine.
- Clips à animer avec Google Flow (Veo 3.1 Lite, 8 s) : k3_6h (« slow push-in, he drives up from the squat, blue wolf spirit flickers »), k4_tapis (« both run on treadmills, playful glance, sparks between them »). Déposer dans `clips/<nom>.mp4`, relancer le rendu.
- alt_* : variantes non retenues.

## Voix off (28 déc.)
- Gemini 3.8 Flash TTS (AI Studio), voix « Enzo », style : jeune Parisien, naturel, face caméra. Une réplique par plan dans `vo/` (s1B = accroche B), calée dans `render_duel.py` ; la musique baisse sous la voix.
- Les sous-titres reprennent mot pour mot (ou presque) ce que dit la voix.
- Plan 2 : il regarde son téléphone, on voit donc le DOS du téléphone (dessiné par `phone_back`), plus l'écran.

## Clips animés (28 déc.)
- Générés gratuitement sur Arena (ex-LMArena, arena.ai, mode vidéo « Chat » = 2 modèles anonymes comparés), compte thewolfvision.
- `clips/k3_6h.mp4` (réponse A, 1080x1920, 5 s) : il remonte du squat, le loup rugit. `clips/k4_tapis.mp4` (réponse B, 720x1280, 10 s) : course côte à côte, étincelles.
