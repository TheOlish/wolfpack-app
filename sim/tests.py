import json
from sim import week_score
pl={'QN':7}
def S(n,O,full=1,pr=0,cm=10,qn=5,qdays=7,bil=True,df=1):
  sess=[dict(d=i,full=bool(full),pr=i<pr,cm=cm) for i in range(n)]
  return week_score(pl,sess,O,[qn]*qdays+[0]*(7-qdays),bil,df)['t']
print('MEME EFFORT 3 seances/sem, 1 record, tout le reste pareil :')
for O in [2,3,4,5]:print(' objectif',O,'->',S(3,O,full=0,pr=1,cm=10,qn=5,qdays=5,df=1))
print('DEBUTANT A FOND (objectif 2, 2 seances completes, quetes 7/7, bilan, 2 defis) :',S(2,2,full=1,pr=1,cm=15,qn=5,qdays=7,bil=True,df=2))
print('EXPERT RELACHE (objectif 5, 3 seances, pas de record, quetes 3 jours, pas de bilan, 0 defi):',S(3,5,full=0,pr=0,cm=10,qn=3,qdays=3,bil=False,df=0))
print('EXPERT A FOND (objectif 5, 5 seances completes, 2 records, quetes, bilan, 2 defis):',S(5,5,full=1,pr=2,cm=15,qn=5,qdays=7,bil=True,df=2))
