"""Simulation du 27 déc. : 10 000 joueurs fictifs sur 12 semaines (3 chapitres de boss).
Compare la version du 21 déc. (dernière simulation) à la version actuelle. Les effets des nouveautés sont des HYPOTHÈSES
(multiplicateurs sur le risque d'abandon de la semaine), testées en version prudente et en version optimiste."""
import json,sys
from sim2_core import run,summary,ARCH
BASE={'ombre':lambda pl,prev:(0 if prev else 280),'ami_relatif':1}   # règles en ligne depuis le 21 déc.
PRUDENT=dict(rappels=.04,oeuf=.95,boss=1,boss_rencontre=.95,boss_victoire=.85,boss_enjeu=.95,carte=.95,histoire=.99)
OPTI=dict(rappels=.08,oeuf=.88,boss=1,boss_rencontre=.88,boss_victoire=.70,boss_enjeu=.88,carte=.88,histoire=.96)
SEULS={'rappels':dict(rappels=.06),'oeuf':dict(oeuf=.92),'boss':dict(boss=1,boss_rencontre=.92,boss_victoire=.78,boss_enjeu=.92),'carte':dict(carte=.92),'histoire':dict(histoire=.975)}
N=int(sys.argv[1]) if len(sys.argv)>1 else 10000;W=12
def act(sm):return {f"S{w}":sm['actifs'][w-1]['tous'] for w in (1,2,4,8,12)}
res={}
for name,eff in [('21 déc.',None),('aujourd’hui, prudent',PRUDENT),('aujourd’hui, optimiste',OPTI)]:
  vals=[act(summary(run(N=N,W=W,seed=s,fix=BASE,eff=eff),W=W)) for s in (7,11,23)]
  res[name]={k:round(sum(v[k] for v in vals)/3,1) for k in vals[0]}
for name,eff in SEULS.items():
  vals=[act(summary(run(N=N,W=W,seed=s,fix=BASE,eff=eff),W=W)) for s in (7,11)]
  res['seul : '+name]={k:round(sum(v[k] for v in vals)/2,1) for k in vals[0]}
sm=summary(run(N=N,W=W,seed=7,fix=BASE,eff=PRUDENT),W=W)
res['détail prudent']={'actifs_par_profil_S4':{k:sm['actifs'][3][k] for k in ARCH},'actifs_par_profil_S12':{k:sm['actifs'][11][k] for k in ARCH},'duo_vs_solo_S12':sm['duo_vs_solo_s8'],'forme_actifs_S12':sm['forme_actifs_s8']}
json.dump(res,open('resultats_27dec.json','w'),ensure_ascii=False,indent=1)
for k,v in res.items():print(k,v)
