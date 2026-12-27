"""Simulation Gymonsters : N joueurs fictifs sur 8 semaines, règles du score sur 1000 reprises de regles.js."""
import random, math, json, sys, statistics as st
ARCH={ # part, objectif O (choix), proba de faire une séance prévue, abandon hebdo de base, achèvement moyen, proba séance 100 %, quêtes choisies, taux de quêtes faites, bilan, ouvre l'appli
 'assidu':    dict(w=.12,O=(4,5),p=.90,h=.03,comp=.95,full=.70,N=(5,8),qr=.80,bil=.85,open=.95,pr0=.20),
 'regulier':  dict(w=.20,O=(3,4),p=.78,h=.06,comp=.90,full=.55,N=(4,7),qr=.65,bil=.65,open=.85,pr0=.25),
 'irregulier':dict(w=.22,O=(3,3),p=.50,h=.11,comp=.80,full=.40,N=(3,6),qr=.45,bil=.40,open=.60,pr0=.25),
 'reprise':   dict(w=.18,O=(2,3),p=.60,h=.10,comp=.80,full=.45,N=(4,7),qr=.60,bil=.55,open=.75,pr0=.45),
 'debutant':  dict(w=.13,O=(2,3),p=.50,h=.13,comp=.70,full=.30,N=(3,6),qr=.55,bil=.45,open=.70,pr0=.55),
 'touriste':  dict(w=.15,O=(3,3),p=.30,h=.45,comp=.60,full=.20,N=(3,5),qr=.30,bil=.10,open=.40,pr0=.30)}
D0=dict(s=175,x=0,ch=35,c=60,q=33,b=60);D0T=363
PAIRS=[('early','rec'),('cardio','quests'),('rec','cardio'),('early','quests')]
def lvl(xp):return max(1,int((1+math.sqrt(1+4*xp/15))//2))
LV=[1,6,12,19,27]
def form(L):return sum(L>=t for t in LV)  # 1..5

def week_score(pl,sess,O,quests_days,bil,defis):
  S7=min(7,len(sess))
  a=round(290*min(S7,O)/O)
  v=(90 if O>=7 else round(90*(S7-O)/(7-O))) if S7>O else 0
  recs=sum(1 for s in sess if s['pr'] or s['full'])
  pg=min(210,round(210*recs/O))
  cm=sum(s['cm'] for s in sess);co=max(20,O*10)
  c=round(100*min(1,cm/co)+50*min(1,max(0,cm-co)/co))
  QS=min(5,pl['QN']);q=round(sum(min(1,n/QS)*80/7 for n in quests_days))
  h=(60 if bil else 0)+min(2,defis)*60
  return dict(s=a,x=v,ch=pg,c=c,q=q,b=h,t=a+v+pg+c+q+h,n=S7,cm=cm,co=co,recs=recs)

def run(N=5000,W=8,seed=7,fix=None,eff=None):
  eff=eff or {}
  fix=fix or {};R=random.Random(seed)
  names=list(ARCH);ws=[ARCH[k]['w'] for k in names]
  P=[]
  for i in range(N):
    k=R.choices(names,ws)[0];A=ARCH[k]
    O=R.randint(*A['O'])
    if fix.get('sandbag') and R.random()<.25:O=2   # joueurs malins qui baissent l'objectif
    P.append(dict(id=i,arch=k,O=O,QN=2+R.randint(*A['N']),xp=0,alive=True,weeks=[],lost=0,friend=None,motiv=1.0))
  # duos d'amis : 35 % des joueurs sont liés à un ami (même semaine d'arrivée)
  idx=list(range(N));R.shuffle(idx);nd=int(N*.35)//2
  for j in range(nd):a,b=idx[2*j],idx[2*j+1];P[a]['friend']=b;P[b]['friend']=a
  for w in range(W):
    pair=PAIRS[w%4]
    for pl in P:
      A=ARCH[pl['arch']]
      if not pl['alive']:pl['weeks'].append(None);continue
      p=A['p']*pl['motiv'];O=pl['O']
      # séances : chaque séance prévue a une proba p, plus parfois une en plus
      n=sum(R.random()<p for _ in range(O))+(1 if R.random()<p*.25 else 0)
      days=sorted(R.sample(range(7),min(7,n)))
      sess=[]
      for d in days:
        prr=max(.08,A['pr0']*(0.85**w))
        cm=R.choice([0,0,10,15,20]) if pl['arch']!='assidu' else R.choice([0,10,15,20,25])
        sess.append(dict(d=d,full=R.random()<A['full'],pr=R.random()<prr,cm=cm))
      qd=[]
      for d in range(7):
        if R.random()<A['open']*pl['motiv']:qd.append(sum(R.random()<A['qr'] for _ in range(pl['QN'])))
        else:qd.append(0)
      bil=R.random()<A['bil']*pl['motiv']
      tmp=week_score(pl,sess,O,qd,bil,0)
      QS=min(5,pl['QN'])
      ok={'early':any(s['d']<=2 for s in sess),'rec':any(s['pr'] for s in sess),'cardio':tmp['cm']-tmp['co']>=20,'quests':sum(n>=QS for n in qd)>=4}
      df=sum(ok[k] for k in pair)
      sc=week_score(pl,sess,O,qd,bil,df)
      # XP : séance 40 + 60×achèvement + 80 cardio + 10 ressenti + 50 record (+100 séance découverte la 1re semaine) ; quêtes 2 ; coffre ~4/jour ; défi 10 ; bilan 20
      xp=0
      for s in sess:xp+=40+60*(1 if s['full'] else A['comp']*.8)+(80 if s['cm']>0 else 0)+(10 if R.random()<.5 else 0)+(50 if s['pr'] else 0)
      if w==0 and pl['arch'] in('debutant','reprise','touriste') and R.random()<.5:xp+=100
      xp+=2*sum(qd)+4*sum(1 for n in qd if n>0)+10*df+(20 if bil else 0)
      pl['xp']+=xp;pl['weeks'].append(dict(sc=sc,xp=pl['xp'],L=lvl(pl['xp'])))
    # duels de la fin de semaine
    for pl in P:
      wk=pl['weeks'][w]
      if wk is None:continue
      fr=pl['friend']
      if fr is not None and P[fr]['weeks'][w] is not None:
        opp=P[fr]['weeks'][w]['sc']['t'];kind='ami'
        if fix.get('ami_relatif'):
          def base(q):
            pv=[x['sc']['t'] for x in q['weeks'][max(0,w-2):w] if x];return max(150,sum(pv)/len(pv)) if pv else D0T
          me=wk['sc']['t']/base(pl);ot=opp/base(P[fr])
          win=me>ot;wk.update(opp=opp,kind=kind,win=win);pl['lost']=0 if win else pl['lost']+1;continue
      else:
        prev=[x['sc']['t'] for x in pl['weeks'][max(0,w-2):w] if x]
        base=sum(prev)/len(prev) if prev else D0T
        floor=D0T
        if fix.get('ombre'):floor=fix['ombre'](pl,prev)
        if base<floor:base=floor
        opp=round(base*(0.85+0.3*R.random()));kind='ombre'
      win=wk['sc']['t']>opp;wk.update(opp=opp,kind=kind,win=win)
      pl['lost']=0 if win else pl['lost']+1
    # abandon
    for pl in P:
      wk=pl['weeks'][w]
      if wk is None:continue
      A=ARCH[pl['arch']];h=A['h']*(0.6 if w>=3 else 1)
      if wk['sc']['n']==0:h+=.25
      h*=0.8 if wk['win'] else (1.25 if pl['lost']<2 else 1.6)
      if pl['friend'] is not None and P[pl['friend']]['alive']:h*=0.7
      if w>0 and pl['weeks'][w-1] and form(wk['L'])>form(pl['weeks'][w-1]['L']):h*=0.7
      # --- nouveautés du 24 au 27 décembre (hypothèses, voir sim2.py) ---
      if eff:
        k4=w//4;wk4=w%4;O=pl['O'];need=max(1,int(eff.get('seuil',.75)*O*4))
        done=sum(x['sc']['n'] for x in pl['weeks'][w-wk4:w+1] if x)
        pl.setdefault('boss',{})
        if eff.get('rappels') and wk['sc']['n']==0:h-=eff['rappels']          # rappels sur le téléphone : on revient plus souvent après une semaine blanche
        if eff.get('oeuf') and w==0:h*=eff['oeuf']                            # œuf à éclore + animations : meilleure 1re semaine
        if eff.get('boss'):
          if wk4==0:h*=eff['boss_rencontre']                                  # nouvelle rencontre : un événement, une raison de revenir
          if done>=need and not pl['boss'].get(k4):pl['boss'][k4]=1;h*=eff['boss_victoire']   # boss vaincu cette semaine
          elif done/need>=(wk4+1)/4:h*=eff['boss_enjeu']                     # en avance sur le boss : l'objectif est visible et atteignable
        if eff.get('carte'):
          L=wk['L'];nx=next((t for t in LV if t>L),None)
          if nx and nx-L<=1:h*=eff['carte']                                   # porte de Nezumi en vue
        if eff.get('histoire'):h*=eff['histoire']                             # choix mémorisés, rappels personnels, provocation
      if R.random()<min(.95,h):pl['alive']=False
      pl['motiv']=max(.6,pl['motiv']*(0.98 if wk['win'] else 0.95))
  return P

def summary(P,W=8):
  names=list(ARCH);out={}
  out['actifs']=[{ 'semaine':w+1,**{k:round(100*sum(1 for p in P if p['arch']==k and p['weeks'][w])/max(1,sum(1 for p in P if p['arch']==k))) for k in names},'tous':round(100*sum(1 for p in P if p['weeks'][w])/len(P))} for w in range(W)]
  out['ombre_win']={k:round(100*st.mean([x['win'] for p in P if p['arch']==k for x in p['weeks'] if x and x['kind']=='ombre']) ) for k in names}
  out['ami_win']={k:round(100*st.mean([x['win'] for p in P if p['arch']==k for x in p['weeks'] if x and x['kind']=='ami'] or [0])) for k in names}
  out['score_median']={k:round(st.median([x['sc']['t'] for p in P if p['arch']==k for x in p['weeks'] if x])) for k in names}
  comp={}
  for k in names:
    L=[x['sc'] for p in P if p['arch']==k for x in p['weeks'] if x]
    comp[k]={c:round(st.mean([s[c] for s in L])) for c in ['s','x','ch','c','q','b']}
  out['composition']=comp
  # forme atteinte par ceux encore là en semaine 8, et par tous à leur dernière semaine
  last=[next(x for x in reversed(p['weeks']) if x) for p in P]
  out['forme_finale']={f:round(100*sum(1 for x in last if form(x['L'])==f)/len(P)) for f in range(1,6)}
  alive8=[p for p in P if p['weeks'][W-1]]
  out['forme_actifs_s8']={f:round(100*sum(1 for p in alive8 if form(p['weeks'][W-1]['L'])==f)/max(1,len(alive8))) for f in range(1,6)}
  out['n_actifs_s8']=len(alive8)
  # ombre : perdre souvent
  ww=[(p['arch'],[x['win'] for x in p['weeks'] if x and x['kind']=='ombre']) for p in P]
  out['jamais_gagne_ombre_3sem']={k:round(100*sum(1 for a,l in ww if a==k and len(l)>=3 and not any(l[:3]))/max(1,sum(1 for a,l in ww if a==k and len(l)>=3))) for k in names}
  out['duo_vs_solo_s8']={'duo':round(100*sum(1 for p in P if p['friend'] is not None and p['weeks'][W-1])/max(1,sum(1 for p in P if p['friend'] is not None))),'solo':round(100*sum(1 for p in P if p['friend'] is None and p['weeks'][W-1])/max(1,sum(1 for p in P if p['friend'] is None)))}
  return out
if __name__=='__main__':
  P=run();print(json.dumps(summary(P),ensure_ascii=False,indent=1))
