# Séries TikTok Gymonsters

- `lib.py` : aides communes (DA, sous-titres, badge de série, carte de fin avec le vrai logo, voix off + musique + mixage).
- `planche_da.py` → `planche_da.jpg` : planche de style.
- Pilotes : `moments_01_evolution.py`, `monstre_01_loup.py` → `.mp4` à la racine du dossier. Aperçus : `PREVIEW=1.0,2.0 python3 <script>.py`.
- `capture_evo.py` : capture image par image la vraie animation d'évolution du jeu (`src/evo_anime.js`, page `src/site/_evocap/`, serveur `/home/claude/srv.sh`) dans `evo/<de><à>/`.
- `vo/` : voix off Gemini TTS (voix « Enzo », style jeune Parisien face caméra), une réplique par fichier, silences coupés.
