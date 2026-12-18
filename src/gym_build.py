import re
from darli_build import darli_src, dar_extra, rep
GLINE="""const GLINE={paresseux:['Flemmi','Lambinou','Griffelent','Kaïzen','Mékazen'],gorille:['Bananou','Poingo','Mékagor','Titanback','Kongros'],panthere:['Nuitine','Félyx','Néonyx','Lamenoire','Nyxaros'],lapin:['Pompon','Sprinty','Lapitek','Cyblapin','Lapocalypse'],taureau:['Taurette','Mécataure','Cybotaure','Minotaure','Super Minotaure'],requin:['Ailerin','Squalo','Mékasquale','Marteaulame','Mégalodroïde'],loup:['Louvi','Ombrelou','Voltacroc','Spectrocroc','Fenrir'],aigle:['Plumichon','Aquilor','Aérotek','Volcair','Tempestor'],serpent:['Zigzi','Souplo','Ondatek','Vertébrax','Ouroboros'],kangourou:['Pochou','Swingo','Kangatek','Crochetron','Kangarok'],chimpanze:['Chimpi','Barro','Mékachimp','Simiotron','Primatox'],araignee:['Fifil','Grimpo','Arachnotek','Filacier','Tarantox']};
const GLNEW={};
const GHAS=a=>!!GLINE[a];
const GANIN={serpent:'serpent',kangourou:'kangourou',chimpanze:'chimpanzé',araignee:'araignée',paresseux:'paresseux',gorille:'gorille',panthere:'panthère',loup:'loup',taureau:'taureau',aigle:'aigle',requin:'requin',lapin:'lapin'};
const GCFG=gymCfg(),GN0=(GCFG.name||'').trim()||'Toi',GPR=gymProg(GCFG);
const gLine=a=>GLINE[a]||GLNEW[a]||['Bébé '+GANIN[a],'Jeune '+GANIN[a],GANIN[a][0].toUpperCase()+GANIN[a].slice(1)+' cyber',GANIN[a][0].toUpperCase()+GANIN[a].slice(1)+' cyborg','Titan '+GANIN[a]];
const gImgs=a=>GLINE[a]?[0,1,2,3,4].map(i=>'creatures/'+a+i+'.png'):Array(5).fill('oeuf.png');
function gRowImg(crea,lvl){for(const [a,ns] of Object.entries(GANIN)){const L=gLine(a);if(L.includes(crea))return gImgs(a)[L.indexOf(crea)]}return 'oeuf.png'}
"""
STATUS="""const STATUS=[
 {n:'Recrue',d:'Tout commence ici. Chaque séance compte.'},
 {n:'Apprenti',d:'Les premières habitudes sont là.',s:3,f:1},
 {n:'Combattant',d:'La régularité s’installe, la force aussi.',s:12,f:4,str:1.05},
 {n:'Champion',d:'Discipline, puissance, constance.',s:30,f:10,str:1.10},
 {n:'Légende',d:'Forme finale. Le dojo t’appartient.',s:60,f:20,str:1.15}];"""
LOVE="""const LOVE=['Une rep de plus. C’est comme ça qu’on évolue.','Tu es là, c’est déjà gagné. Maintenant, pousse.','Contrôle la descente, explose à la montée.','La régularité bat le talent.','Respire. Gaine. Encore une.','Ta créature grandit à chaque série.','Pas besoin d’être parfait, juste présent.','Discipline avant motivation. Encore une.','Le corps suit l’esprit. Vas-y.','Chaque séance compte double dans ta tête.'];
const CARDIO_PRE=['Le cardio arrive : XP doublée sur ce bloc.','Choisis ton rythme et lance-toi. Double XP.','Le cœur aussi se muscle. Double XP.'];
const CARDIO_POST=['Cardio validé : XP doublée.','Fait. Le souffle progresse, séance après séance.','Même le cardio plie. Respect.'];
const loveCard=t=>`<div class="card love"><p>${esc(t)}</p><span class="sig">— MAÎTRE NEZUMI</span></div>`;"""

def gym_src(o_base,gym_prog_js):
    d=darli_src(o_base)
    # lignée et images selon la créature choisie
    d=re.sub(r"const SPR_IMG=\(\(\)=>\{.*?\}\)\(\);","const SPR_IMG=gImgs(GCFG.crea);",d,count=1,flags=re.S)
    d=re.sub(r"const CREA=\[[^\]]*\];","const CREA=gLine(GCFG.crea);",d,count=1)
    d=re.sub(r"const STATUS=\[.*?\}\];",STATUS,d,count=1,flags=re.S)
    i=d.index("const LOVE=");j=d.index("/* ---------- variantes")
    d=d[:i]+LOVE+"\n\n"+d[j:]
    # programme généré
    i=d.index("const P={");j=d.index("const TOPS=")
    d=d[:i]+"const P=GPR.P;\n"+d[j:]
    d=re.sub(r"const FIN=\{.*?\};","const FIN=GPR.FIN;",d,count=1,flags=re.S)
    # le générateur passe en tête du script
    k=min(d.index(x) for x in ["const SPR_IMG=","const CREA=","const VAR=","const FIN=","const STATUS="])
    d=d[:k]+gym_prog_js+"\n"+GLINE+"\n"+d[k:]
    lib="".join(f" {k}:{{n:{n!r},g:'{p}',f:{f},inc:{inc}}},\n" for k,(n,p,pl,fl,f,inc,c) in [])
    d=rep(d,[
     ("const VAR={\n","const VAR={\n ...Object.fromEntries(Object.entries(GLIB).map(([k,e])=>[k,{n:e[0],g:e[1]+(e[4]?'':'0'),f:e[4]||0,inc:((GPROG[GCFG.prog]||{}).bw&&GLEST[k])||e[5]}])),\n"),
     ("const DEF={start:'2026-12-07',","const DEF={start:GCFG.start||today(),"),
     ("function mainSeries(){return doneLogs().filter(l=>l.ex&&l.ex.d_gsq&&!l.ex.d_gsq.alt).sort((a,b)=>lkey(a).localeCompare(lkey(b))).map(l=>{const ss=doneSets(l.ex.d_gsq).filter(s=>num(s.kg)>0);return ss.length?Math.max(...ss.map(setE1)):null}).filter(Boolean)}",
      "function mainSeries(){const sid=P.J1.ex[0].id;return doneLogs().filter(l=>l.ex&&l.ex[sid]&&!l.ex[sid].alt).sort((a,b)=>lkey(a).localeCompare(lkey(b))).map(l=>{const ss=doneSets(l.ex[sid]);if(!ss.length)return null;const w=ss.filter(s=>num(s.kg)>0);return w.length?Math.max(...w.map(setE1)):Math.max(...ss.map(s=>num(s.reps)))}).filter(Boolean)}"),
     ("{l:'Force au goblet squat',","{l:'Force sur ton exercice principal',"),
     ("const LK='drl_v1';","const LK='gym_v1';"),
     ("Évolution · lignée Darlizen","Évolution · lignée ${esc(CREA[4])}"),
     ("Darlizen, le Gardien. Forme finale atteinte. Plus personne ne te traite de paresseux.","${esc(CREA[4])}, forme finale atteinte. La légende, c’est toi."),
     ("--acc:#1f9d55;--acc2:#4cd38a;","--acc:#6d4dff;--acc2:#a68bff;"),
     ("for(const d of ['J1','J2','J3','J4']){const day=P[d];","for(const d of Object.keys(P)){const day=P[d];"),
     ("const DAYCOL={J1:'#13203a',J2:'#1a1c24',J3:'#2a1216',J4:'#101a1e'};","const DAYCOL={J1:'#1c1638',J2:'#1a1c24',J3:'#2a1216',J4:'#101a1e',J5:'#16241a',J6:'#24201a'};"),
     ("<p><b>FOR</b> (force) : part de 10 et gagne 1 point par % de progression sur ton goblet squat.</p>","<p><b>FOR</b> (force) : part de 10 et gagne 1 point par % de progression sur ton exercice principal.</p>"),
    ])
    d=d.replace("l.day!=='J4'","!(P[l.day]&&P[l.day].opt)")
    d=d.replace("Séances<small>${done}/3</small>","Séances<small>${done}/${GCFG.days}</small>").replace("wkDone+'/3'","wkDone+'/'+GCFG.days").replace("Semaine ${c.W} · ${done}/3","Semaine ${c.W} · ${done}/${GCFG.days}")
    d=d.replace("if(n(w)>=3)s++;w--;while(w>=1&&n(w)>=3)","if(n(w)>=Math.min(3,GCFG.days))s++;w--;while(w>=1&&n(w)>=Math.min(3,GCFG.days))")
    d=d.replace(".filter(n=>n>=3).length};",".filter(n=>n>=Math.min(3,GCFG.days)).length};")
    d=d.replace('Darli','⟦J⟧').replace("Oli","L’Ombre")
    return d

def gym_extra(e):
    e=dar_extra(e)
    e=rep(e,[("const APP='dar',APP_WHO='Darli',APP_FOR='de Darli',APP_TITLE='Darli · Gymonsters',APP_OWNER=false;",
              "const APP='gym',APP_WHO=GN0,APP_FOR='Gymonsters',APP_TITLE='Gymonsters',APP_OWNER=false;"),
             ("Le paresseux doit sortir de sa branche.","Ton ombre file. Une séance et tu la rattrapes."),
             ("['Séance duo (40)','duo'],",""),
             ("Une séance faite le même jour que l’autre = séance duo, +40 pour chacun. ","")])
    e=e.replace("wkStart('2026-12-07')","wkStart(S.cfg.start||today())")
    return e.replace('Darli','⟦J⟧').replace("Oli","L’Ombre")
