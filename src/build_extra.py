# patches spécifiques appliqués par build.py
DUEL_A="r.duo=[...new Set(ss.map(x=>x.date))].filter(d=>otherDates.includes(d)).length*40;r.t=r.s+r.c+r.b+r.q+r.duo;return r}"
DUEL_B="r.duo=[...new Set(ss.map(x=>x.date))].filter(d=>otherDates.includes(d)).length*40;r.x=ss.reduce((a,x)=>a+(x.b||0),0);r.t=r.s+r.c+r.b+r.q+r.duo+r.x;return r}"
def rep(s,pairs):
    for a,b in pairs:
        assert a in s,a[:60]; s=s.replace(a,b,1)
    return s
def fre(f):
    return rep(f,[(DUEL_A,DUEL_B),
     ("function freSess(){return doneLogs().map(l=>({date:l.date,n:P[l.day]?P[l.day].n:l.day,cardio:cardioDone(l)}))}","function freSess(){return doneLogs().map(l=>({date:l.date,n:P[l.day]?P[l.day].n:l.day,cardio:cardioDone(l),b:bonusOf(l)}))}"),
     ("['Séance duo (40)','duo']];","['Séance duo (40)','duo'],['Bonus effort','x'],['Challenges (30)','ch']];"),
     ("Une séance faite le même jour que l’autre = séance duo, +40 pour chacun.","Une séance faite le même jour que l’autre = séance duo, +40 pour chacun. Bonus effort : +15 par exo en plus (2 max), +25 pour un cardio en plus."),
     ("<b>+${100+(x.cardio?50:0)}</b>","<b>+${100+(x.cardio?50:0)+(x.b||0)}</b>"),
     (" stepup:{n:'Step-up haltères (total 2 haltères)',g:'L',f:.11,inc:2}"," stepup:{n:'Step-up haltères (total 2 haltères)',g:'L',f:.11,inc:2},\n stepup_kb:{n:'Step-up kettlebell (1 KB)',g:'L',f:.1,inc:4}"),
     ("{id:'stepup',v:['stepup','stepup_smith']","{id:'stepup',v:['stepup_kb','stepup','stepup_smith']"),
     ("cardio (80, c’est doublé)","cardio (80, c’est doublé, +40 par cardio en plus)")])
def oli(o):
    return rep(o,[(" dips:{n:'Dips lestés (lest ajouté)',g:'DI',f:1,inc:2.5}"," dips:{n:'Dips lestés (lest ajouté)',g:'DI',f:1,inc:2.5},\n dips_bw:{n:'Dips poids de corps',g:'DB0',f:0,inc:0}"),
     ("{id:'dips',v:['dips','dips_m'],t:'dp',sets:3,rr:[8,12]","{id:'dips',v:['dips_bw','dips','dips_m'],t:'dp',sets:3,rr:[10,15]"),
     ("row_c:{n:'Rowing poulie basse',g:'U',f:.9,inc:2.5}","row_c:{n:'Rowing poulie basse',g:'U',f:.9,inc:2.5},row_sup:{n:'Rowing barre prise supination',g:'U',f:.95,inc:2.5}"),
     ("{id:'row_c',v:['row_c','row_m','row_db'],t:'dp',sets:3,rr:[10,12],rpe:8,rest:75,c:'Serre les omoplates, tire avec les coudes.'}","{id:'row_c',v:['pull_c','row_db','row_sup','row_c'],t:'dp',sets:3,rr:[12,15],rpe:8,rest:60,c:'Bras presque tendus, descends la barre jusqu’aux cuisses en serrant les dorsaux.'}"),
     ("row_sup:{n:'Rowing barre prise supination',g:'U',f:.95,inc:2.5}","row_sup:{n:'Rowing barre prise supination',g:'U',f:.95,inc:2.5},pull_c:{n:'Pull-over poulie haute (bras tendus)',g:'U',f:.26,inc:2.5}"),
     ("{id:'pullup',v:['pullup','pullup_bw']","{id:'pullup',v:['pullup_bw','pullup']")])
def xp(s):
    s=s.replace('family=Inter:wght','family=Dela+Gothic+One&family=Inter:wght',1)
    return rep(s,[("=>`<div class=\"qcard${on?' done':''}\">${ART[k]}<div class=\"in\">","=>`<div class=\"qcard${on?' done':''}\">${qArt(k)}<div class=\"in\">"),("if(cardioDone(l))x+=80;","if(cardioDone(l))x+=80+Math.min(2,Math.max(0,(l.cardio||[]).filter(c=>num(c.q)>0).length-1))*40;")])

import re as _re
def quests_fre(f):
    f=rep(f,[("prot:num(q.prot)>=S.cfg.p,vert:!!q.vert,","vert:!!q.vert,lecture:!!q.lecture,"),
     ("if(k==='vert')await saveQuest('vert',!on);","if(k==='vert'||k==='lecture')await saveQuest(k,!on);"),
     ("<b>Quêtes du jour</b> : tes pas, tes protéines, manger du vert, boire de l’eau.","<b>Quêtes du jour</b> : tes pas, boire de l’eau, manger du vert et lire un peu.")])
    a=f.index("function vQuests(c,q,qd){");b=f.index("+`<p class=\"xs mut\">Chaque quête validée",a)
    body=f[a:b];parts=body.split("\n +card(")
    head=parts[0];cards={}
    for x in parts[1:]:cards[x[1:x.index("'",1)]]=x
    head2=head.replace(" return card('pas',"," return card('pas',",1)
    # head contient le début jusqu'à la carte pas incluse
    pas=head[head.index(" return card('pas',"):]
    pre=head[:head.index(" return card('pas',")]
    lect="'lecture','Lire 10 pages',`Chaque jour · Facile · un livre, pas un écran`,'',qd.lecture)"
    new=pre+pas+"\n +card("+cards['eau'].rstrip()+"\n +card("+cards['vert'].rstrip()+"\n +card("+lect+"\n "
    return f[:a]+new+f[b:]
def quests_oli(o):
    o=rep(o,[("prot:num(q.prot)>=S.cfg.p,",""),
     ("<b>Quêtes du jour</b> : pas, 176 g de protéines, eau, sommeil,","<b>Quêtes du jour</b> : pas, eau, sommeil,")])
    o=_re.sub(r"\n \+card\('prot',.*?,qd\.prot\)","",o,count=1,flags=_re.S)
    assert "card('prot'" not in o
    o=rep(o,[("data-v=\"quetes\">Quêtes<small>${nq}/5</small>","data-v=\"quetes\">Quêtes<small>${nq}/4</small>"),("qw.reduce((a,b)=>a+b,0)+'/35')","qw.reduce((a,b)=>a+b,0)+'/28')")])
    return o

def fre_j2(f):
    return rep(f,[("J2:{n:'Haut du corps',s:'3 supersets + marche inclinée',min:35,fin:'walk',ex:[\n {id:'lat',ss:'A',v:['lat','lat_m','lat2'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:15,c:'Poitrine vers la barre, coudes vers les poches.'},\n {id:'incdb',ss:'A',v:['incdb','inc_m','inc_s'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Banc légèrement incliné.'},\n {id:'row',ss:'B',v:['row','row_s','row_m','row_c'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:15,c:'Poitrine collée au support, tire avec les coudes.'},\n {id:'latr',ss:'B',v:['latr','latr_m','latr_c'],t:'dp',sets:3,rr:[12,20],rpe:9,rest:75,c:'Monte jusqu’aux épaules, pas plus. Lente à la descente.'},\n {id:'kick',ss:'C',v:['kick','kick_m'],t:'dp',sets:2,rr:[12,15],rpe:9,uni:1,rest:15,c:'Buste penché, jambe vers l’arrière et un peu vers l’extérieur.'},\n {id:'tri',ss:'C',v:['tri','tri_db'],t:'dp',sets:2,rr:[10,15],rpe:9,rest:60,c:'Coudes fixes le long du corps.'}]},","J2:{n:'Haut du corps',s:'Développé incliné lourd + dos, épaules, triceps + cardio',min:55,fin:'walk',ex:[\n {id:'inc',v:['inc_bb','inc_s','incdb','inc_m'],t:'top',bo:2,rest:150,c:'Barre au-dessus du haut de la poitrine. Règle les sécurités à hauteur de poitrine ou fais-toi parer : tu peux lâcher la barre sans risque.'},\n {id:'lat',v:['lat','lat_m','lat2'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Poitrine vers la barre, coudes vers les poches.'},\n {id:'latr',v:['latr','latr_m','latr_c'],t:'dp',sets:3,rr:[12,20],rpe:9,rest:75,c:'Monte jusqu’aux épaules, pas plus. Lente à la descente.'},\n {id:'row',v:['row','row_s','row_m','row_c'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Poitrine collée au support, tire avec les coudes.'},\n {id:'tri',v:['tri','tri_db'],t:'dp',sets:2,rr:[10,15],rpe:9,rest:60,c:'Coudes fixes le long du corps.'},\n {id:'kick',v:['kick','kick_m'],t:'dp',sets:2,rr:[12,15],rpe:9,uni:1,rest:45,c:'Buste penché, jambe vers l’arrière et un peu vers l’extérieur.'}]},"),("incdb:{n:'Développé incliné haltères (total 2 haltères)',g:'U',f:.56,inc:2}","incdb:{n:'Développé incliné haltères (total 2 haltères)',g:'U',f:.56,inc:2},inc_bb:{n:'Développé incliné barre',g:'U',f:.73,inc:2.5}")])
def oli_stats(o):
    a="${st.map(([n,v,c])=>`<div>${n}<b>${v}</b><i><em style=\"width:${Math.min(100,v*2.5)}%;background:${c}\"></em></i></div>`).join('')}</div></div>`;"
    assert o.count(a)==1
    help=("<p><b>FOR</b> (force) : part de 10 et gagne 1 point par % de progression sur ton développé couché.</p>"
          "<p><b>CAR</b> (cardio) : nombre de séances où tu as fait ton cardio.</p>"
          "<p><b>RÉG</b> (régularité) : nombre de séances terminées.</p>"
          "<p><b>TEC</b> (technique) : ton niveau sur l’exercice échelle, le swing kettlebell. 4 niveaux (20, 24, 28 puis 32 kg), chaque niveau vaut 5 points : 20 kg = 5, 24 kg = 10… jusqu’à 20.</p>"
          "<p><b>MEN</b> (mental) : nombre de bilans et de ressentis que tu as remplis.</p>"
          "<p>Tes stats servent aussi à débloquer tes évolutions (onglet Évolution).</p>")
    b=a[:-len("</div></div>`;")]+"</div>\n <button class=\"infob\" data-act=\"info\" aria-expanded=\"${S.info?'true':'false'}\">${S.info?'Fermer':'ⓘ Que veulent dire ces stats ?'}</button>${S.info?`<div class=\"infop\">"+help+"</div>`:''}</div>`;"
    return rep(o,[(a,b),
      ("['KB',KB_W[S.lad],'#6b9dff']","['TEC',(S.lad+1)*5,'#6b9dff']"),
      ("l:'Niveau kettlebell'","l:'Technique (swing kettlebell)'"),
      ("else if(a==='tab'){S.tab=b.dataset.v;rerender()}","else if(a==='tab'){S.tab=b.dataset.v;rerender()}\n else if(a==='info'){S.info=!S.info;rerender()}"),
      ("#evo.on{display:flex}","#evo.on{display:flex}.infob{display:block;width:100%;min-height:44px;border:0;border-top:1px dashed var(--line);background:none;color:var(--acc2);font:700 13px Inter,sans-serif;cursor:pointer;position:relative}.infop{position:relative;padding:4px 14px 12px;font-size:14px;line-height:1.45}.infop p{margin:6px 0}")])
CARDIO_SP=[
 ('<input data-f="cl" data-j="${j}" value="${esc(cd.lv)}" placeholder="${lvlOf(cd.m)}" aria-label="Niveau"></div>',
  '<input data-f="cl" data-j="${j}" value="${esc(cd.lv)}" placeholder="${lvlOf(cd.m)}" aria-label="Niveau">${SPD.includes(cd.m)?`<input inputmode="decimal" data-f="cs" data-j="${j}" value="${esc(cd.sp||\'\')}" placeholder="km/h" aria-label="Vitesse">`:\'\'}</div><div class="cardio clab" aria-hidden="true"><span></span><span>${unitOf(cd.m)}</span><span>${lvlOf(cd.m)}</span>${SPD.includes(cd.m)?\'<span>km/h</span>\':\'\'}</div>'),
 ("else if(f==='cl')cur.cardio[+el.dataset.j].lv=el.value;","else if(f==='cl')cur.cardio[+el.dataset.j].lv=el.value;else if(f==='cs')cur.cardio[+el.dataset.j].sp=el.value;"),
 ("${c.lv?` (${lvlOf(c.m)} ${c.lv})`:''}","${c.lv?` (${lvlOf(c.m)} ${c.lv})`:''}${c.sp?` à ${c.sp} km/h`:''}"),
 (".cardio{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.8fr) minmax(0,1fr);gap:6px;margin-top:8px}",
  ".cardio{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.8fr) minmax(0,1fr);gap:6px;margin-top:8px}.cardio:has(input[data-f=cs]),.cardio.clab:has(span:nth-child(4)){grid-template-columns:minmax(0,1.25fr) minmax(0,.7fr) minmax(0,.85fr) minmax(0,.75fr)}.cardio.clab{margin-top:3px;font-size:11px;color:var(--mut);text-align:center}"),
]
def cardio_speed(s):
    s=rep(s,CARDIO_SP)
    s=rep(s,[("else if(f==='cl')cur.cardio[+el.dataset.j].lv=el.value;else if(f==='cs')cur.cardio[+el.dataset.j].sp=el.value;",
      "else if(f==='cl'||f==='cs'){const cd=cur.cardio[+el.dataset.j];if(f==='cl')cd.lv=el.value;else cd.sp=el.value;"
      "if(lvlOf(cd.m)==='allure'){const v=f==='cl'?paceKmh(el.value):kmhPace(el.value),o=el.parentNode.querySelector(f==='cl'?'[data-f=cs]':'[data-f=cl]');"
      "if(v){if(f==='cl')cd.sp=v;else cd.lv=v;if(o)o.value=v}}}")])
    i=s.find("const MACH=");return s[:i]+("const SPD=['Marche inclinée','Tapis','Course','Vélo','Elliptique'];"
      "/* allure (min/km) <-> vitesse (km/h) : remplir l'une remplit l'autre */"
      "const paceKmh=v=>{const m=String(v||'').trim().match(/^(\\d{1,2})\\s*[:'’h]\\s*(\\d{1,2})$/);if(!m)return '';const p=+m[1]+(+m[2])/60;return p>=2.5&&p<=15?String(Math.round(600/p)/10).replace('.',','):''};"
      "const kmhPace=v=>{const k=parseFloat(String(v||'').replace(',','.'));if(!(k>=3&&k<=30))return '';const t=Math.round(3600/k),m=Math.floor(t/60),sec=t%60;return m+':'+String(sec).padStart(2,'0')};")+s[i:]
def fre_uni(f):
    return rep(f,[("uni0:{n:'Split squat Smith, pied avant surélevé'","uni0:{n:'Split squat haltères, pied avant surélevé (total 2 haltères)'"),
      ("Le rail tient l’équilibre pour toi. Pied avant sur un step de 5-10 cm,","Un haltère dans chaque main, pied avant sur un step de 5-10 cm,"),
      ("du plus facile (au Smith) au plus dur","du plus facile (split squat aux haltères, pied surélevé) au plus dur")])
def fre_ladder(f):
    return rep(f,[
     ("uni1:{n:'Pas arrière au Smith',g:'L',f:.16,inc:2.5},uni2:{n:'Pas arrière haltères (total 2 haltères)',g:'L',f:.18,inc:2},uni3:{n:'Split squat bulgare (total 2 haltères)',g:'L',f:.18,inc:2}",
      "uni1:{n:'Pas arrière haltères (total 2 haltères)',g:'L',f:.18,inc:2},uni2:{n:'Split squat bulgare (total 2 haltères)',g:'L',f:.18,inc:2},uni3:{n:'Split squat bulgare, pause 2 s en bas (total 2 haltères)',g:'L',f:.16,inc:2}"),
     ("'Recule d’un grand pas, buste légèrement penché en avant, remonte en poussant dans le talon avant.','Même mouvement, sans rail. Fixe un point devant toi, ça stabilise.','Pied arrière posé sur le banc, buste penché = fessiers. Le boss final.'",
      "'Un haltère dans chaque main, recule d’un grand pas, buste légèrement penché en avant, remonte en poussant dans le talon avant.','Pied arrière posé sur le banc, buste penché vers l’avant = fessiers. Fixe un point devant toi, ça stabilise.','Même mouvement avec 2 s de pause en bas, genou arrière près du sol. Le boss final.'"),
     ("au plus dur (bulgare aux haltères)","au plus dur (bulgare avec pause en bas)")])
def no_timer(s):
    s=rep(s,[("const mins=m>0&&m<=240?m+' min':'';","const mins='';")]) if "const mins=m>0&&m<=240?m+' min':'';" in s else rep(s,[("const mins=m>0&&m<=300?m+' min':'';","const mins='';")])
    s=s.replace("${mins<=240?` en ${mins} min`:''}","").replace("${mins<=300?` en ${mins} min`:''}","")
    return s

def oli_course(o):
    return rep(o,[("const MACH=['Tapis','Rameur',","const MACH=['Tapis','Course','Rameur',"),("const lvlOf=m=>m==='Tapis'?'allure'","const lvlOf=m=>m==='Tapis'||m==='Course'?'allure'")])

def duel_ch(s):
    return rep(s,[("['Bonus effort','x']];","['Bonus effort','x'],['Challenges (30)','ch']];")])

def fre_kcal(f):
    return rep(f,[("${SPD.includes(cd.m)?'<span>km/h</span>':''}</div>`).join('')}",
      "${SPD.includes(cd.m)?'<span>km/h</span>':''}</div><div class=\"ckc\"><input inputmode=\"numeric\" data-f=\"ck\" data-j=\"${j}\" value=\"${esc(cd.kcal||'')}\" placeholder=\"kcal affichées par la machine (optionnel)\" aria-label=\"Calories brûlées\"></div>`).join('')}"),
     ("else if(f==='cq')cur.cardio[+el.dataset.j].q=el.value;","else if(f==='cq')cur.cardio[+el.dataset.j].q=el.value;else if(f==='ck')cur.cardio[+el.dataset.j].kcal=el.value;"),
     ("${c.sp?` à ${c.sp} km/h`:''}","${c.sp?` à ${c.sp} km/h`:''}${c.kcal?` · ${c.kcal} kcal`:''}"),
     (".cardio.clab{margin-top:3px;font-size:11px;color:var(--mut);text-align:center}",".cardio.clab{margin-top:3px;font-size:11px;color:var(--mut);text-align:center}.ckc{margin-top:6px}.ckc input{width:100%}")])
