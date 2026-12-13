import re
def rep(s,pairs):
    for a,b in pairs:
        assert a in s,a[:80]; s=s.replace(a,b,1)
    return s
def swap(s):
    """Oli devient Darli, Fré devient Oli (textes visibles seulement)."""
    s=s.replace('Fré','\x00').replace('Oli','Darli').replace('\x00','Oli')
    return s.replace('d’Darli','de Darli').replace("d'Darli","de Darli")

def dar_extra(e):
    e=swap(e)
    return rep(e,[("const APP='oli',APP_WHO='Darli',APP_FOR='de Darli',APP_TITLE='Darli · Wolfpack',APP_OWNER=true;",
                   "const APP='dar',APP_WHO='Darli',APP_FOR='de Darli',APP_TITLE='Darli · Gymonsters',APP_OWNER=false;"),
                  ("const OPP={name:'Oli',crea:'Taurette',status:'Avion de chasse',","const OPP={name:'Oli',crea:'Louvi',status:'Louveteau',"),
                  ("name:d.name||'Oli',crea:d.crea||'Taurette',status:d.status||'Avion de chasse',","name:d.name||'Oli',crea:d.crea||'Louvi',status:d.status||'Louveteau',"),
                  ("wkStart('2026-11-30')","wkStart('2026-12-07')"),
                  ("La meute doit lancer la remontada.","Le paresseux doit sortir de sa branche."),
                 ]).replace('#ff8cc6','#6b9dff')

CREA="const CREA=['Flemmi','Lambinou','Griffelent','Kaïzen','Darlizen'];"
STATUS="""const STATUS=[
 {n:'Dormeur',d:'Tout petit, tout mou, mais il a ouvert un œil.'},
 {n:'Lève-tôt',d:'Il s’étire, il bâille… et il s’y met.',s:3,f:1},
 {n:'Grimpeur',d:'Les griffes poussent. La régularité s’installe.',s:12,f:4,str:1.05},
 {n:'Maître zen',d:'Calme, fort, impossible à arrêter.',s:30,f:10,str:1.10},
 {n:'Gardien',d:'Le gardien de la jungle. Forme finale.',s:60,f:20,str:1.15}];"""
LOVE="""const LOVE=['Lentement, mais sûrement. Une rep de plus.','Le paresseux ne se presse pas. Il ne s’arrête pas non plus.','30 minutes valent mieux que zéro. Tu es là, c’est gagné.','Respire. Contrôle. Encore une.','Chaque séance à la maison compte autant qu’en salle.','Le plus dur, c’était de commencer. C’est fait.','Tu construis la bête, série par série.','Discipline avant motivation. Encore une.','Sors de ta branche. Pousse.','Calme. Fort. Régulier. Vas-y.'];
const CARDIO_PRE=['Quelques minutes de cardio : le souffle se construit ici. XP doublée.','Marche rapide, vélo ou corde : choisis, et lance-toi. Double XP.','Le cœur aussi se muscle. Double XP sur ce bloc.'];
const CARDIO_POST=['Cardio validé : XP doublée.','Fait. Le souffle progresse, séance après séance.','Même le cardio plie. Respect.'];
const loveCard=t=>`<div class="card love"><p>${esc(t)}</p><span class="sig">— MAÎTRE NEZUMI</span></div>`;"""
VARX=""" /* ---------- maison : haltères (Darli) ---------- */
 d_gsq:{n:'Goblet squat (1 haltère)',g:'DQ',f:1,inc:1},d_sq2:{n:'Squat 2 haltères (total 2 haltères)',g:'DQ',f:1.3,inc:2},d_sqp:{n:'Goblet squat pause 2 s',g:'DQ',f:.85,inc:1},
 d_rl:{n:'Fentes arrière haltères (total 2 haltères)',g:'DQ',f:.6,inc:2},d_bss:{n:'Split squat bulgare, pied sur le canapé (total 2 haltères)',g:'DQ',f:.5,inc:2},d_bss0:{n:'Split squat bulgare poids de corps',g:'DQ0',f:0,inc:0},
 d_rdl:{n:'Soulevé de terre roumain haltères (total 2 haltères)',g:'DH',f:1,inc:2},d_rdl1:{n:'Soulevé de terre roumain sur une jambe (1 haltère)',g:'DH',f:.4,inc:1},
 d_hip:{n:'Hip thrust haltère, dos sur le canapé (1 haltère)',g:'DH',f:.7,inc:1},d_glb:{n:'Pont fessier au sol haltère (1 haltère)',g:'DH',f:.6,inc:1},
 d_fp:{n:'Développé au sol haltères (par haltère)',g:'DP',f:1,inc:1},d_bp:{n:'Développé couché haltères sur banc (par haltère)',g:'DP',f:1.05,inc:1},d_fpn:{n:'Développé au sol prise neutre (par haltère)',g:'DP',f:.95,inc:1},
 d_pu:{n:'Pompes (0 kg = poids de corps)',g:'DP0',f:0,inc:0},d_pui:{n:'Pompes mains surélevées (0 kg)',g:'DP0',f:0,inc:0},
 d_ohp:{n:'Développé militaire haltères assis (par haltère)',g:'DO',f:1,inc:1},d_ohps:{n:'Développé militaire haltères debout (par haltère)',g:'DO',f:.95,inc:1},
 d_row:{n:'Rowing un bras, appui sur une chaise (par haltère)',g:'DR',f:1,inc:1},d_bor:{n:'Rowing buste penché 2 haltères (par haltère)',g:'DR',f:.85,inc:1},d_po:{n:'Pull-over haltère au sol (1 haltère)',g:'DR',f:.6,inc:1},
 d_lr:{n:'Élévations latérales (par haltère)',g:'DL',f:1,inc:1},d_curl:{n:'Curl haltères (par haltère)',g:'DA',f:1,inc:1},d_ham:{n:'Curl marteau (par haltère)',g:'DA',f:1.1,inc:1},
 d_ext:{n:'Extension triceps au-dessus de la tête (1 haltère)',g:'DT',f:1,inc:1},d_kick:{n:'Kickback triceps (par haltère)',g:'DT',f:.5,inc:1},
 d_farm:{n:'Marche du fermier (secondes, par haltère)',g:'DF',f:1,inc:1},
 d_plank:{n:'Planche (secondes, 0 kg)',g:'DC0',f:0,inc:0},d_side:{n:'Gainage latéral (secondes par côté, 0 kg)',g:'DC0',f:0,inc:0},d_dbug:{n:'Dead bug (reps par côté, 0 kg)',g:'DC0',f:0,inc:0},
 d_9090:{n:'Mobilité hanches 90/90 (reps par côté, 0 kg)',g:'DM0',f:0,inc:0},d_tho:{n:'Rotations thoraciques à genoux (reps par côté, 0 kg)',g:'DM0',f:0,inc:0},d_wgs:{n:'Grand écart du coureur + rotation (reps par côté, 0 kg)',g:'DM0',f:0,inc:0},
"""
PROG="""const P={
J1:{n:'Full body A',s:'Squat, poussée, tirage + bras',min:45,fin:'walk',ex:[
 {id:'d_gsq',v:['d_gsq','d_sq2'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Haltère contre la poitrine, pieds largeur d’épaules. Descends droit entre tes jambes, genoux vers l’extérieur, remonte en poussant le sol.'},
 {id:'d_fp',v:['d_fp','d_bp','d_pu'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Allongé au sol, coudes à 45° du corps. Les triceps touchent le sol, petite pause, puis pousse.'},
 {id:'d_row',v:['d_row','d_bor'],t:'dp',sets:3,rr:[10,12],rpe:8,rest:75,c:'Une main et un genou sur la chaise, dos plat. Tire le coude vers la hanche, serre l’omoplate en haut. Fais les deux côtés.'},
 {id:'d_rl',v:['d_rl','d_bss0'],t:'dp',sets:2,rr:[8,10],rpe:8,rest:75,c:'Recule d’un grand pas, genou arrière près du sol, buste droit. Fais toutes les reps d’une jambe, puis l’autre.'},
 {id:'d_lr',v:['d_lr'],t:'dp',sets:2,rr:[12,15],rpe:9,rest:45,c:'Monte jusqu’à hauteur d’épaules, pas plus haut. Descente lente.'},
 {id:'d_curl',v:['d_curl','d_ham'],t:'dp',sets:2,rr:[10,15],rpe:9,rest:45,c:'Coudes collés au corps, pas d’élan.'}]},
J2:{n:'Full body B',s:'Charnière de hanche, épaules, pompes + triceps',min:45,fin:'rope',ex:[
 {id:'d_rdl',v:['d_rdl','d_rdl1'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Genoux légèrement fléchis, pousse les fesses vers l’arrière, haltères le long des cuisses. Dos plat, tu sens l’arrière des cuisses s’étirer.'},
 {id:'d_ohp',v:['d_ohp','d_ohps'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:90,c:'Assis dos droit, haltères à hauteur d’oreilles. Pousse vers le plafond sans cambrer.'},
 {id:'d_pu',v:['d_pu','d_pui'],t:'dp',sets:3,rr:[6,15],rpe:8,rest:75,c:'Corps gainé comme une planche, poitrine près du sol. Trop dur ? Mains sur le canapé. Mets 0 kg.'},
 {id:'d_bss',v:['d_bss','d_bss0'],t:'dp',sets:2,rr:[8,12],rpe:8,rest:75,c:'Pied arrière posé sur le canapé, descends droit. Fixe un point devant toi pour l’équilibre.'},
 {id:'d_bor',v:['d_bor','d_row'],t:'dp',sets:2,rr:[10,12],rpe:8,rest:60,c:'Buste penché à 45°, dos plat, tire les deux haltères vers le nombril.'},
 {id:'d_ext',v:['d_ext','d_kick'],t:'dp',sets:2,rr:[10,15],rpe:9,rest:45,c:'Haltère tenu à deux mains derrière la tête, coudes pointés vers le plafond.'}]},
J3:{n:'Full body C',s:'Fessiers, poussée, dos + gainage',min:45,fin:'walk',ex:[
 {id:'d_hip',v:['d_hip','d_glb'],t:'dp',sets:3,rr:[10,15],rpe:8,rest:75,c:'Haut du dos sur le canapé, haltère sur les hanches. Pousse dans les talons, serre fort les fessiers en haut, 1 s de pause.'},
 {id:'d_sqp',v:['d_sqp','d_gsq'],t:'dp',sets:3,rr:[6,10],rpe:8,rest:90,c:'Comme le goblet squat, avec 2 secondes immobile en bas. Ça construit la force et la mobilité.'},
 {id:'d_fpn',v:['d_fpn','d_fp','d_pu'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:75,c:'Paumes face à face, coudes près du corps.'},
 {id:'d_po',v:['d_po'],t:'dp',sets:2,rr:[10,12],rpe:8,rest:60,c:'Allongé, bras presque tendus, amène l’haltère derrière la tête puis ramène-le au-dessus de la poitrine.'},
 {id:'d_farm',v:['d_farm'],t:'dp',sets:3,rr:[30,45],rpe:8,rest:60,c:'Un haltère lourd dans chaque main, marche dans l’appart, épaules basses, gainé. Note les secondes dans « reps ».'},
 {id:'d_side',v:['d_side','d_plank'],t:'dp',sets:2,rr:[20,40],rpe:8,rest:45,c:'En appui sur l’avant-bras, corps bien aligné. Note les secondes dans « reps », 0 kg.'}]},
J4:{n:'Bonus — Mobilité + cardio',s:'Optionnel : souplesse, gainage, souffle',min:30,fin:'walk',opt:1,ex:[
 {id:'d_9090',v:['d_9090'],t:'dp',sets:2,rr:[6,8],rpe:6,rest:30,c:'Assis au sol, jambes à 90°, bascule d’un côté à l’autre lentement. Mets 0 kg.'},
 {id:'d_wgs',v:['d_wgs'],t:'dp',sets:2,rr:[5,6],rpe:6,rest:30,c:'Grande fente, main au sol, ouvre le bras vers le plafond. Mets 0 kg.'},
 {id:'d_tho',v:['d_tho'],t:'dp',sets:2,rr:[8,10],rpe:6,rest:30,c:'À quatre pattes, une main derrière la tête, ouvre le coude vers le plafond. Mets 0 kg.'},
 {id:'d_dbug',v:['d_dbug','d_plank'],t:'dp',sets:3,rr:[8,12],rpe:8,rest:45,c:'Dos plaqué au sol, tends bras et jambe opposés sans décoller le bas du dos. Mets 0 kg.'}]}};
"""
FIN="const FIN={run:{m:'Tapis',v:[10,12,15],dl:8},row:{m:'Rameur',v:[8,10,12],dl:6},bike:{m:'Vélo',v:[10,12,15],dl:8},vo2:{m:'Assault bike',v:[15,20,25],dl:12},walk:{m:'Marche rapide',v:[10,15,20],dl:10},rope:{m:'Corde à sauter',v:[5,8,10],dl:4}};"
DEF="const DEF={start:'2026-12-07',kcal:0,p:0,f:0,c:0,eau:2.5,note:'',seeds:{}};"
HELP=("<p><b>FOR</b> (force) : part de 10 et gagne 1 point par % de progression sur ton goblet squat.</p>"
      "<p><b>CAR</b> (cardio) : nombre de séances où tu as fait ton cardio.</p>"
      "<p><b>RÉG</b> (régularité) : nombre de séances terminées.</p>"
      "<p><b>TEC</b> (technique) : 2 points par exercice que tu as fait au moins 3 fois (20 maximum).</p>"
      "<p><b>MEN</b> (mental) : nombre de bilans et de ressentis que tu as remplis.</p>"
      "<p>Tes stats servent aussi à débloquer tes évolutions (onglet Évolution).</p>")

def darli_src(o):
    """o = source d'Oli déjà patchée (avant common)."""
    o=swap(o)
    o=re.sub(r"const SPR_IMG=\[.*?\];","const SPR_IMG=(()=>{let a='paresseux';try{a=localStorage.getItem('drl_avatar')||'paresseux'}catch(e){}return a==='paresseux'?['dar0.png','dar1.png','dar2.png','dar3.png','dar4.png']:Array(5).fill('oeuf.png')})();",o,count=1,flags=re.S)
    o=re.sub(r"const CREA=\[[^\]]*\];",CREA,o,count=1)
    o=re.sub(r"const STATUS=\[.*?\}\];",STATUS.replace('\\','\\\\'),o,count=1,flags=re.S)
    i=o.index("const LOVE=");j=o.index("/* ---------- variantes")
    o=o[:i]+LOVE+"\n\n"+o[j:]
    o=rep(o,[("const VAR={\n","const VAR={\n"+VARX)])
    i=o.index("const P={");j=o.index("const TOPS=")
    o=o[:i]+PROG+o[j:]
    o=re.sub(r"const FIN=\{.*?\};",FIN,o,count=1,flags=re.S)
    o=re.sub(r"const MACH=\[[^\]]*\];","const MACH=['Marche rapide','Course','Vélo','Corde à sauter','Rameur','Tapis','Elliptique','Autre'];",o,count=1)
    o=re.sub(r"const DEF=\{start:.*?\}\}\};",DEF,o,count=1,flags=re.S)
    o=rep(o,[
     ("function mainSeries(){return doneLogs().filter(l=>l.ex&&l.ex.dc&&!l.ex.dc.alt).sort((a,b)=>lkey(a).localeCompare(lkey(b))).map(l=>{const t=doneSets(l.ex.dc).find(s=>s.k==='top');return t?setE1(t):null}).filter(Boolean)}",
      "function mainSeries(){return doneLogs().filter(l=>l.ex&&l.ex.d_gsq&&!l.ex.d_gsq.alt).sort((a,b)=>lkey(a).localeCompare(lkey(b))).map(l=>{const ss=doneSets(l.ex.d_gsq).filter(s=>num(s.kg)>0);return ss.length?Math.max(...ss.map(setE1)):null}).filter(Boolean)}"),
     ("{l:'Force au développé couché',","{l:'Force au goblet squat',"),
     ("['TEC',(S.lad+1)*5,'#6b9dff']","['TEC',dTec(),'#4cd38a']"),
     ("['FOR',10+Math.max(0,Math.round((x.str-1)*100)),'#2f8bff']","['FOR',10+Math.max(0,Math.round((x.str-1)*100)),'#22a866']"),
     ("const LK='wlf_v1';","const LK='drl_v1';\nfunction dTec(){const n={};for(const l of doneLogs())for(const k of Object.keys(l.ex||{}))if(doneSets(l.ex[k]).length)n[k]=(n[k]||0)+1;return Math.min(20,Object.values(n).filter(v=>v>=3).length*2)}"),
     ("+card('cig',`Moins de ${cig} cigarettes`,`Chaque jour · objectif en baisse (bloc ${c.b}) · ${cig}/jour max`,'',qd.cig)","+card('cig',`Moins de cigarettes qu’hier`,`Chaque jour · même une de moins, c’est gagné`,'',qd.cig)"),
     ("L’objectif cigarettes descend à chaque bloc (6 → 5 → 4).","Pour les cigarettes, coche si tu en as fumé moins que la veille."),
     ("Évolution · lignée Fenroli","Évolution · lignée Darlizen"),
     ("Fenroli, l’Alpha. Forme finale atteinte. Il ne reste plus qu’à régner sur la meute.","Darlizen, le Gardien. Forme finale atteinte. Plus personne ne te traite de paresseux."),
     ("--acc:#2563ff;--acc2:#6b9dff;","--acc:#1f9d55;--acc2:#4cd38a;"),
     ("function newsSeen(){","function newsSeen(){return true;"),
    ])
    o=o.replace('Wolfpack','Gymonsters').replace('WOLFPACK','GYMONSTERS')
    # aide des stats
    i=o.index("<p><b>FOR</b> (force)");j=o.index("Tes stats servent aussi à débloquer tes évolutions (onglet Évolution).</p>")+len("Tes stats servent aussi à débloquer tes évolutions (onglet Évolution).</p>")
    o=o[:i]+HELP+o[j:]
    return o
