# Sources des applis

Les 4 applis en ligne (`index.html`, `oli.html`, `darli.html`, `gym.html` à la racine) sont **compilées** à partir de ce dossier. Ne jamais les modifier à la main.

## Compiler

```bash
cd src && mkdir -p site && python3 build.py   # écrit site/index.html, oli.html, darli.html, gym.html
```

- `glute/index.html` : source de Fré (Glute Club). Son historique personnel est retiré de cette copie.
- `oli_src.html` : source d'Oli, base de Darli et de Gymonsters.
- `gym_build.py`, `darli_build.py` : dérivent Gymonsters et Darli de la source d'Oli.
- `build_extra.py` : correctifs appliqués aux sources.
- Modules injectés par `common()` dans cet ordre : JS de l'appli, `names`, `arcade`, `xmas`, `dojo`, `nezumi`, `remind`, `chal`, `charts`, `reorg`, `onboard`, `accueil`, `league`, `acts`, `friends` (oli et gym), `fiches`, `account`, puis `shim.js` (connexion Supabase, synchro, notifications).

## Tester

```bash
cd src && mkdir -p site && python3 build.py
for f in ../*; do b=$(basename $f); case $b in *.html|src|video|supabase) ;; *) ln -sfn ../../$b site/$b;; esac; done
cp ../oli.html site/oli_old.html; cp ../index.html site/fre_old.html   # version en ligne, pour comparer
python3 -m http.server 8765 --directory site &
cd test && python3 tfo.py   # aussi : tfr, tact, tfi, tacc, trec, twk…
```

Playwright + Chrome. `test/mock.js` remplace Supabase. Il ne reproduit pas les contraintes réelles de la base : toute règle SQL se vérifie aussi en ligne.

## Publier

Copier `src/site/{index,oli,darli,gym}.html` à la racine, commit, push sur `main`. GitHub Pages met en ligne en environ 1 minute.
