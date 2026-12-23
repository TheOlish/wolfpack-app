#!/bin/bash
# Auto-contrôle avant chaque mise en ligne : Nezumi (texte = bonne cible), duel Fré/Oli intact, parcours Gymonsters.
cd "$(dirname "$0")"; ok=1
(cd .. && python3 build.py >/dev/null 2>&1) || { echo "BUILD ECHEC : une étape du build a planté"; ok=0; }
r=$(timeout 200 python3 tload.py 2>&1); echo "$r" | grep "^LOAD" | grep -v " OK "; echo "$r" | grep -q "LOAD TOTAL 0" || ok=0
r=$(timeout 300 python3 tnz.py 2>&1); echo "$r" | grep -E "NEZUMI|DECALAGE|MANQUE"; echo "$r" | grep -q "NEZUMI OK" || ok=0
r=$(timeout 600 python3 tnztour.py 2>&1); echo "$r" | grep -E "^NZTOUR"; echo "$r" | grep -q "NZTOUR OK" || ok=0
r=$(timeout 300 python3 tsalle.py 2>&1); echo "$r" | grep -E "^salle|^ERR"; echo "$r" | grep -q "salle 375 16 0" && echo "$r" | grep -q "^ERR \[\]" || ok=0
r=$(timeout 300 python3 tsalle2.py 2>&1); echo "$r" | grep -E "^SALLE2" | cut -c1-120; [ "$(echo "$r" | grep -c "'emoji': 0, 'broken': \[\]")" = 2 ] || ok=0
r=$(timeout 300 python3 tfo.py 2>&1); echo "$r" | grep -c "duel identique True" | sed "s|^|duel Fré-Oli intact x|"; echo "$r" | grep -q "duel identique False" && ok=0; echo "$r" | grep -q "duel identique True" || ok=0
r=$(timeout 300 python3 tgym.py 2>&1); echo "$r" | grep -E "^qz|^logs|^ERR"; echo "$r" | grep -q "qz True" || ok=0; echo "$r" | grep -q "ERR \[\]" || ok=0
[ $ok = 1 ] && echo "AUTO-CONTROLE OK" || { echo "AUTO-CONTROLE ECHEC"; exit 1; }
