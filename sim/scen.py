import json
from sim import run,summary
res={}
res['actuel']=summary(run())
res['ombre_plancher_250']=summary(run(fix={'ombre':lambda pl,prev:250}))
res['ombre_sans_plancher']=summary(run(fix={'ombre':lambda pl,prev:(0 if prev else 280)}))
res['ombre_sans_plancher+ami_relatif']=summary(run(fix={'ombre':lambda pl,prev:(0 if prev else 280),'ami_relatif':1}))
json.dump(res,open('scenarios.json','w'),ensure_ascii=False,indent=1)
for k,v in res.items():
  print(k,'| actifs S4',v['actifs'][3]['tous'],'S8',v['actifs'][7]['tous'],'| ombre win',v['ombre_win'],'| ami win',v['ami_win'],'| jamais gagné 3 sem',v['jamais_gagne_ombre_3sem'])
