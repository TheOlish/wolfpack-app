#!/usr/bin/env bash
# Copie le jeu public (gym.html et ses images) dans mobile/www. Rien des applis de Fré, Oli et Darli.
set -euo pipefail
cd "$(dirname "$0")"
R=..
rm -rf www && mkdir -p www
cp "$R/gym.html" www/index.html
cp "$R/legal.html" "$R/manifest-gym.json" "$R"/gym-*.png www/
cp "$R"/bg-*.jpg "$R"/dojo-*.jpg "$R"/q-*.jpg "$R"/mask-*.png "$R"/oeuf.png "$R"/nz-*.webp "$R"/ld-*.webp "$R"/logo-*.webp www/
cp -r "$R/creatures" "$R/trophees" "$R/fiches" "$R/fonts" "$R/oeufs" "$R/voyage" www/
[ -d "$R/icons" ] && cp -r "$R/icons" www/ || true
# Supabase embarqué (même version que la page web) au lieu du CDN
cp node_modules/@supabase/supabase-js/dist/umd/supabase.js www/supabase.min.js && cp node_modules/@supabase/supabase-js/dist/umd/[0-9]*.supabase.js www/
sed -i.bak 's#https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js#supabase.min.js#' www/index.html && rm -f www/index.html.bak
grep -q 'cdn.jsdelivr' www/index.html && { echo "ERREUR : la version de Supabase a changé dans gym.html, mets-la à jour dans mobile/package.json"; exit 1; } || true
# pas de service worker dans l'appli : tout est déjà dans le paquet
printf 'self.addEventListener("install",()=>self.skipWaiting());\n' > www/sw.js
echo "www prêt : $(du -sh www | cut -f1)"
