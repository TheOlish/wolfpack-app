# Pub anime « Ton arc commence » — TikTok 9:16, ~20 s

Personnage original : homme noir, 30 ans, dégradé court, barbe courte.
AVANT : sweat gris délavé, terne, cernes. APRÈS : t-shirt noir ajusté (petit loup), athlétique, aura dorée légère.
Référence : perso_v1.png (à refaire en style anime plus marqué, même visage dans les deux versions).

Règle pour l'animation : toujours donner la planche perso en référence (Kling « Elements » / image de référence) pour garder le même visage.

| # | Durée | Plan | Texte à l'écran | Son |
|---|---|---|---|---|
| 1 | 2,5 s | Canapé la nuit, lumière bleue du téléphone, il scrolle, épuisé | « Jour 1. » | bourdon grave |
| 2 | 3 s | Vrais écrans de l'appli : quiz → l'œuf éclot (capture réelle, pas IA) | « J'ai téléchargé un jeu. » | pop + éclosion |
| 3 | 2,5 s | Course au lever du soleil, rue de banlieue, souffle visible | « Quête : courir. » | pas + ding quête |
| 4 | 2,5 s | Un pote lui tend une cigarette, il lève la main « non » avec un sourire | « Quête : zéro clope. » | ding |
| 5 | 3 s | Salle de sport, développé ou tractions, sueur, sa créature (loup) apparaît en esprit derrière lui | « Mon monstre grandit avec moi. » | impact + rugissement |
| 6 | 3,5 s | Transformation : éclat doré, il sort de la salle, musclé, frais, contre-plongée | « Jour 90. » | montée + boom |
| 6b | 2,5 s | Gros plan visage, même cadrage, coupes rapides (~0,4 s) : notre perso → femme blonde → homme asiatique → femme plus âgée → homme blond → femme noire. Chacun avec sa créature en lueur derrière | « Ton arc. » / « Le sien. » / « Le sien. » | whoosh à chaque coupe |
| 6c | 1,5 s | Gros plan sur L'Ombre : silhouette encapuchonnée, visage dans le noir, seuls un sourire et deux yeux violets brillent | « L'Ombre t'attend. » | rire grave + silence |
| 7 | 3 s | Logo Gymonsters + œufs | « Ton arc commence. Gymonsters » | gong |

Plans 6b : même cadrage, même lumière, même fond pour que les coupes collent. Méthode : générer le 1er gros plan, puis « same framing, same lighting, same background, replace the person with … ». En option, transition morphing dans Kling avec image de début + image de fin.
L'Ombre : design original (pas de personnage existant).

## Prompts images (une par plan, 9:16)
Base à ajouter à chaque prompt : « modern Japanese shonen anime key visual, sharp lineart, cel shading, cinematic lighting, same man as the reference sheet, no text, vertical 9:16 ».

1. AVANT, slumped on a dark sofa at night in a small Paris-suburb apartment, face lit blue by a phone screen, empty snack bags, rain on the window, desaturated cold palette.
3. AVANT-in-progress (slightly fitter, grey hoodie), jogging at sunrise in an empty suburban street, breath visible in cold air, warm orange sky, low angle, motion lines.
4. Same man (mid-transformation, black t-shirt), a friend off-frame holds out a cigarette, he raises an open palm to refuse with a calm smile, golden-hour street, close-up.
5. Same man in a dark modern gym doing pull-ups, sweat, a translucent glowing wolf spirit appears behind him, blue and gold rim light, dynamic angle.
6. APRÈS, walking out of the gym doors at night, fit and muscular, confident smile, golden energy aura, wind in his t-shirt, heroic low angle, city lights behind.

## Images clés retenues (keys/, 1080x1920, filigrane retiré)
p1_canape · p3_course · p4_cigarette · p5_salle · p6_sortie · f1_heros → f6_femme_noire · p7_ombre (variantes : alt_*).

## Prompts animation (Seedance ou Kling, image → vidéo, 5 s ; je coupe au montage)
Déposer chaque clip dans clips/ avec le nom de son image (ex. clips/p1_canape.mp4), puis relancer render_anime.py.

- p1_canape : Slow push-in. He scrolls his phone with his thumb, sighs and lets his head fall back. Rain streaks on the window. Subtle anime motion, static camera.
- p3_course : He runs toward the camera, arms pumping, breath clouds, the sun rises behind him with lens flare, camera tracks backward, anime speed lines.
- p4_cigarette : The hand on the left offers the cigarette, he raises his palm, shakes his head with a calm smile, then turns and walks away. Shallow depth of field.
- p5_salle : He pulls himself up on the bar, muscles tense, the blue wolf spirit behind him opens its mouth and howls, light particles swirl, slow camera orbit.
- p6_sortie : Golden flash, he walks toward the camera in slow motion, golden aura flickers, his t-shirt ripples in the wind, low angle.
- f1 → f6 (option morphing) : image de début f1_heros, image de fin f2_blonde : "smooth anime morph transition from one face to the other, same framing, light burst". Puis f2→f3, f3→f4, f4→f5, f5→f6. Sinon je fais les coupes rapides moi-même.
- p7_ombre : The hooded shadow slowly lifts its head, the grin widens, violet eyes flare, black smoke drifts, camera slowly pushes in. Creepy and stylish.

Négatif (si l'outil le permet) : extra fingers, deformed face, different person, text, watermark, realistic photo.

## Statut (27 déc.)
Plans 1, 3, 4, 5, 6 animés avec Google Flow (Veo 3.1 Lite, 720p, 8 s, 10 crédits le clip ; 50 crédits gratuits par jour).
Les clips sont sur le PC (Téléchargements, noms « Man_… » / « Tired_man_… ») et dans clips/ (hors git).
Reste en image fixe animée : plan 2 (vraie appli sur l'écran), visages, L'Ombre.
