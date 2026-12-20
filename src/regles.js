/* ---------- Gymonsters : règles du recueil (validées le 14 déc. 2026), appliquées à partir du lundi 21 déc. 2026.
   Rien d'acquis ne se perd : les semaines d'avant gardent leurs anciennes valeurs. Les applis de Fré et d'Oli ne sont pas concernées. ---------- */
const GR_FROM='2026-12-21';
const grNew=d=>!!d&&d>=GR_FROM;
/* séances comptées : 2 par jour au maximum (ex. course + salle), 10 min minimum pour une séance du programme, 30 min pour une activité, 7 par semaine.
   Renvoie les ids des séances ET des activités comptées. */
const grMin=l=>{const a=+l.t0||0,b=Date.parse(l.doneAt||'')||+l.tf||0;return a&&b&&b>a?(b-a)/60000:null};
function grCounted(){const out=new Set(),per={},wk={},it=[];
 for(const l of doneLogs()){if(!grNew(l.date)){out.add(l.id);continue}const m=grMin(l);if(m!=null&&m<10)continue;it.push({id:l.id,date:l.date,k:(l.doneAt||'')||String(l.t0||'')})}
 try{for(const x of ACTS()){if(!grNew(x.date)||(x.min|0)<30)continue;it.push({id:x.id,date:x.date,k:x.at?new Date(x.at).toISOString():''})}}catch(e){}
 it.sort((a,b)=>(a.date+a.k).localeCompare(b.date+b.k));
 for(const x of it){if((per[x.date]||0)>=2)continue;const w=wkStart(x.date);if((wk[w]||0)>=7)continue;per[x.date]=(per[x.date]||0)+1;wk[w]=(wk[w]||0)+1;out.add(x.id)}
 return out}
const grCnt=()=>{const c=grCounted();return doneLogs().filter(l=>c.has(l.id))};
{const _ac=actCounted;actCounted=function(){const old=_ac.apply(this,arguments);try{const c=grCounted(),ok=new Set();for(const x of ACTS()){if(!grNew(x.date)){if(old.has(x.id))ok.add(x.id)}else if((x.min|0)<30||c.has(x.id))ok.add(x.id)}return ok}catch(e){return old}}}
/* coffre : 2, 3, 5 ou 10 XP (chances 40, 30, 20, 10 %) */
(()=>{try{if(today()>=GR_FROM){const v=[2,3,5,10];RGCH.forEach((x,i)=>{x[0]=v[i]})}}catch(e){}})();
const GR_CH={15:2,25:3,40:5,75:10};
/* XP hors sport : quête 2, journée complète +3, bilan 15 ; séances non comptées sans XP */
{const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const c=ctx(),t=today(),cnt=grCounted();
 const sub=(d,v)=>{r.all-=v;if(d===t)r.day-=v};
 for(const l of doneLogs())if(grNew(l.date)&&!cnt.has(l.id))sub((l.doneAt||'').slice(0,10)===t?t:l.date,xpOfLog(l));
 for(const b of S.checkins)if(grNew(b.date))sub(b.date,15);
 for(const [d,q] of Object.entries(S.quests||{})){if(!q||!grNew(d))continue;let n=0;try{n=Object.values(qDone(q,c)).filter(Boolean).length}catch(e){}
  sub(d,n*8);const nq=grQN();if(n>=4)sub(d,30);if(n>=nq)sub(d,-3);
  if(q.chest&&q.chest.xp&&GR_CH[q.chest.xp]!=null)sub(d,q.chest.xp-GR_CH[q.chest.xp])}
 r.all=Math.max(0,r.all);r.day=Math.max(0,r.day)}catch(e){}return r}}
/* nombre de quêtes du jour (remplacé par le catalogue à 5 quêtes) */
let grQN=()=>4;
/* textes des récompenses */
{const _d=rgDay;rgDay=function(c,q,qd,nq){let h=_d.apply(this,arguments);if(today()<GR_FROM)return h;const N=grQN();
 return h.replace('Journée bouclée ! +30 XP de bonus.','Journée bouclée ! +3 XP de bonus.').replace(/Boucle tes \d+ quêtes du jour : \+30 XP de bonus\./,`Boucle tes ${N} quêtes du jour : +3 XP de bonus.`)}}
(()=>{const _t=toast;toast=function(m){if(typeof m==='string'&&today()>=GR_FROM)m=m.replace('Quête validée : +10 XP','Quête validée : +2 XP');return _t.apply(this,arguments)}})();
/* évolution de la créature par le niveau : formes aux niveaux 6, 12, 19 et 27 ; une forme acquise ne se perd jamais */
const GR_LV=[1,6,12,19,27];
reqs=function(i){const L=lvlAt(xpCalc().all),t=GR_LV[Math.max(0,Math.min(4,i))];return [{l:'Niveau',v:L,t,txt:`LV ${L} / ${t}`}]};
/* série de semaines (remplacée plus bas) et duel : seules les séances comptées */
{const _m=mySess;mySess=function(){const cnt=grCounted(),L=S.logs,A=S.acts;try{S.logs=L.filter(l=>l.status!=='done'||cnt.has(l.id));if(Array.isArray(A))S.acts=A.filter(x=>!grNew(x.date)||cnt.has(x.id));return _m.apply(this,arguments)}finally{S.logs=L;S.acts=A}}}

/* ---------- 2 défis de la semaine (60 points chacun dans le score, 10 XP) : remplacent les challenges ---------- */
const grWkLogs=ws=>{const we=addD(ws,6),c=grCounted();return doneLogs().filter(l=>c.has(l.id)&&l.date>=ws&&l.date<=we)};
const grCMin=ws=>{const we=addD(ws,6);let m=0;for(const l of grWkLogs(ws))for(const c of (l.cardio||[]))m+=num(c.q)||0;try{for(const x of ACTS())if(x.date>=ws&&x.date<=we&&actCardio(x))m+=x.min|0}catch(e){}return Math.round(m)};
const grCObj=()=>{try{const c=ctx(),O=grO(),f=FIN[(P.J1||{}).fin];return Math.max(20,O*((f&&f.v&&f.v[c.b-1])||10))}catch(e){return 30}};
let grO=()=>Math.max(2,Math.min(7,GCFG.days|0||3));
const grFullDays=ws=>{let n=0;const c=ctx();for(let i=0;i<7;i++){const q=S.quests[addD(ws,i)];if(!q)continue;try{if(Object.values(qDone(q,c)).filter(Boolean).length>=grQN())n++}catch(e){}}return n};
const GR_DEF={
 early:{k:'early',t:'Ta première séance avant mercredi',u:'séance',tgt:()=>1,val:()=>grWkLogs(chWk()).some(l=>l.date<=addD(chWk(),2))?1:0,how:'Lance la semaine tôt : une séance terminée lundi, mardi ou mercredi.'},
 rec:{...CHREC},
 cardio:{k:'cardio',t:'20 min de cardio en plus de ton objectif',u:'min',tgt:()=>20,val:()=>Math.max(0,grCMin(chWk())-grCObj()),how:'Se remplit tout seul : le cardio de tes séances et tes activités, au-delà de ton objectif de la semaine.'},
 quests:{k:'quests',t:'4 journées de quêtes complètes',u:'jours',tgt:()=>4,val:()=>grFullDays(chWk()),how:'Boucle toutes tes quêtes du jour, 4 jours dans la semaine.'}};
const GR_PAIRS=[['early','rec'],['cardio','quests'],['rec','cardio'],['early','quests']];
if(today()>=GR_FROM){const n=Math.round((new Date(chWk()+'T12:00')-new Date(GR_FROM+'T12:00'))/(7*864e5));const pr=GR_PAIRS[((n%4)+4)%4];CHDEF.splice(0,CHDEF.length,...pr.map(k=>GR_DEF[k]))}
{const _h=chHTML;chHTML=function(){let h=_h.apply(this,arguments);if(today()>=GR_FROM)h=h.replace(/CHALLENGES DE LA SEMAINE/,'DÉFIS DE LA SEMAINE').replace(/Remise à zéro lundi · \+60 XP et \+30 pts de duel chacun/,'Nouveaux défis chaque lundi · +60 points et +10 XP chacun').replace(/CHALLENGE RÉUSSI/g,'DÉFI RÉUSSI');return h}}
{const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const t=today();for(const [d,q] of Object.entries(S.quests||{})){if(!grNew(d))continue;const ch=(q&&q.ch)||{};for(const [k,v] of Object.entries(ch))if(/^ok_/.test(k)&&v){r.all-=50;if(v===t)r.day-=50}}}catch(e){}return r}}
/* ---------- score de la semaine sur 1000 (duels et ligue Gymonsters) ---------- */
function grWeek(ws){const O=grO(),ss=grWkLogs(ws),we=addD(ws,6),cnt=grCounted();let na=0;try{na=ACTS().filter(x=>x.date>=ws&&x.date<=we&&cnt.has(x.id)).length}catch(e){}
 const S7=Math.min(7,ss.length+na);
 const a=Math.round(290*Math.min(S7,O)/O),v=S7>O?(O>=7?90:Math.round(90*(S7-O)/(7-O))):(O>=7&&S7>=7?90:0);
 const recs=ss.filter(l=>{if(l.pr)return true;const g=grPlan(l);return g.p>0&&g.d>=g.p}).length,pg=Math.min(210,Math.round(210*recs/O));
 const cm=grCMin(ws),co=grCObj(),c=Math.round(100*Math.min(1,cm/co)+50*Math.min(1,Math.max(0,cm-co)/co));
 let q=0;const cx=ctx();for(let i=0;i<7;i++){const d=addD(ws,i),qq=S.quests[d];if(!qq)continue;let n=0;try{n=Object.values(qDone(qq,cx)).filter(Boolean).length}catch(e){}q+=Math.min(1,n/grQN())*80/7}q=Math.round(q);
 const bil=S.checkins.some(b=>b.date>=ws&&b.date<=addD(ws,6))?60:0;let df=0;try{const ch=((S.quests[ws]||{}).ch)||{};df=Math.min(2,Object.keys(ch).filter(k=>/^ok_/.test(k)&&ch[k]).length)*60}catch(e){}
 const h=bil+df;return {s:a,x:v,ch:pg,c,q,b:h,duo:0,t:a+v+pg+c+q+h,n:S7}}
/* duo : +25 par jour où les deux ont une séance comptée, 5 jours au maximum */
const grDuo=(ws,a,b)=>{const we=addD(ws,6),A=new Set((a||[]).filter(x=>x.date>=ws&&x.date<=we).map(x=>x.date));return Math.min(5,[...new Set((b||[]).filter(x=>x.date>=ws&&x.date<=we).map(x=>x.date))].filter(d=>A.has(d)).length)*25};
/* l'Ombre : calquée sur ton propre rythme des 2 semaines précédentes, elle avance au fil de la semaine */
function grOmbre(ws){const prev=[addD(ws,-7),addD(ws,-14)].filter(w=>w>=wkStart(S.cfg.start||today())).map(w=>grWeek(w));
 const D0={s:175,x:0,ch:35,c:60,q:33,b:60,t:363};let base=prev.length?prev:[D0];if(base.reduce((a,w)=>a+w.t,0)/base.length<D0.t)base=[D0];const f=(.85+.3*ghSeed(ws+'o'));
 const td=today(),hr=new Date().getHours(),el=ws<wkStart(td)?1:Math.min(1,(Math.round((new Date(td+'T12:00')-new Date(ws+'T12:00'))/864e5)+(hr>=19?1:.5))/7);
 const o={duo:0};for(const k of ['s','x','ch','c','q','b'])o[k]=Math.round(base.reduce((a,w)=>a+(w[k]||0),0)/base.length*f*el);o.t=o.s+o.x+o.ch+o.c+o.q+o.b;return o}
const _grOldDW=duelWeek;window.GSC_FROM=GR_FROM;
if(today()>=GR_FROM){
 duelWeek=function(ws){if(ws<GR_FROM){return _grOldDW(ws)}try{ombreSync()}catch(e){}return {m:grWeek(ws),o:grOmbre(ws)}};
 window.GSC=function(d,ws,mySessions){/* duel ami : chacun publie son score, le duo se calcule des deux côtés */
  const mine=grWeek(ws),his=(d&&d.sk&&d.sk[ws])?{...d.sk[ws]}:{s:0,x:0,ch:0,c:0,q:0,b:0,t:0};const duo=grDuo(ws,mySessions,(d&&d.logs)||[]);
  mine.duo=duo;mine.t+=duo;his.duo=duo;his.t=(his.t||0)+duo;return {m:mine,o:his}};
 {const _dm=duelMine;duelMine=function(){const r=_dm();try{r.qn=grQN()}catch(e){}try{const w0=wkStart(today());r.sk={};for(const ws of [addD(w0,-7),w0])if(ws>=GR_FROM){const w=grWeek(ws);r.sk[ws]={s:w.s,x:w.x,ch:w.ch,c:w.c,q:w.q,b:w.b,t:w.t}}}catch(e){}return r}}
 {const _v=vDuel;vDuel=function(){let h=_v.apply(this,arguments);if(wkStart(today())<GR_FROM)return h;
  return h.replace('Séances (100)','Assiduité (290)').replace('Cardio (50)','Cardio et activités (150)').replace('Quêtes (10)','Quêtes du jour (80)').replace('Bilan (30)','Bilan et défis (180)').replace('Séance duo (40)','Duo').replace('Bonus effort','Volume (90)').replace('Challenges (30)','Progression (210)')
   .replace(/Score équilibré : séances \(4 max\)[^<]*/,'Score sur 1000 : chacun est jugé sur son propre objectif de séances. Un débutant qui tient son plan peut battre un confirmé qui se relâche. Volume : les séances au-delà de ton objectif. Progression : tes records, ou une séance faite à 100 %.')
   .replace(/<b>\+\d+<\/b><\/div>/g,'</div>')}}}

/* ---------- 5 quêtes par jour : marcher et boire (fixes) + 3 habitudes choisies dans un catalogue de 20, en 4 familles ---------- */
Object.assign(GQ,{
 etire:{t:'S’étirer 10 minutes',m:'n’importe quel moment de la journée',b:1,ic:'🤸'},gain:{t:'Gainage 3 minutes',m:'planche, en une ou plusieurs fois',b:1,ic:'🧱'},dehors:{t:'Sortir 15 minutes dehors',m:'à la lumière du jour',b:1,ic:'🌤️'},
 coucher:{t:'Couché avant 23 h',m:'lumière éteinte',b:1,ic:'🌙'},lever:{t:'Se lever à heure fixe',m:'même heure qu’hier, à 30 min près',b:1,ic:'⏰'},
 prot:{t:'Des protéines à chaque repas',m:'œufs, viande, poisson, laitages ou légumineuses',b:1,ic:'🍳'},fruit:{t:'Un fruit',m:'entier, pas en jus',b:1,ic:'🍎'},cuisine:{t:'Cuisiner maison',m:'au moins un repas fait maison',b:1,ic:'🍲'},
 ecranj:{t:'Moins d’écrans dans la journée',m:'sous ton temps d’écran habituel',b:1,ic:'📱'},journal:{t:'Écrire 3 lignes de journal',m:'ce qui s’est passé, ce que tu ressens',b:1,ic:'📓'}});
GQ.lecture.t='Lire 10 pages';GQ.medit.t='Méditer 5 minutes';GQ.sucre.t='Pas de sucrerie';GQ.alcool.t='Pas d’alcool';GQ.ecran.t='Pas d’écran 30 min avant de dormir';GQ.cig.t='Moins de cigarettes';GQ.sommeil.t='Dormir 7 h';
const GQFAM=[['Corps',['etire','gain','dehors']],['Sommeil',['sommeil','coucher','ecran','lever']],['Alimentation',['vert','prot','fruit','cuisine','sucre','alcool']],['Esprit',['lecture','medit','ecranj','journal','cig']]];
if(today()>=GR_FROM){GQMAX=()=>3;grQN=()=>2+GQK().length;
 try{const cur=(GCFG.quests||[]).filter(k=>GQ[k]);if(cur.length<3){const add=['etire','dehors','fruit','journal'].filter(k=>!cur.includes(k)).slice(0,3-cur.length);GCFG.quests=[...cur,...add];GCFG.at=Date.now();localStorage.setItem('gym_cfg',JSON.stringify(GCFG));setTimeout(()=>{try{if(ME&&SB&&!VIEW)put('state','gymcfg',GCFG)}catch(e){}},4000)}}catch(e){}
 rgDay=function(c,q,qd,nq){const N=grQN(),o=201*(1-Math.min(1,nq/N)),full=nq>=N;
  return `<div class="card rgday"><div class="rgdh"><div class="rgring"><svg width="70" height="70" viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="38" cy="38" r="32" fill="none" stroke="${full?'#2bb673':'var(--acc)'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="${o}" transform="rotate(-90 38 38)"/></svg><b>${nq}/${N}</b></div>
  <div><h3>Ta journée</h3><p class="sm mut" style="margin:2px 0 0">${full?'Journée bouclée ! +3 XP de bonus.':`Boucle tes ${N} quêtes du jour : +3 XP de bonus.`}</p></div></div></div>${vQuests(c,q,qd)}`};
 {const _vq=vQuests;vQuests=function(){return _vq.apply(this,arguments).replace('Chaque quête validée rapporte 10 XP et des points de duel.','Chaque quête validée rapporte 2 XP et des points dans ton score de la semaine.')}}}
/* changer ses 3 habitudes : une fois par semaine, le lundi (ou tant qu'on n'a jamais choisi les 3) */
const gqCanChange=()=>{const d=new Date(today()+'T12:00').getDay();return d===1||!GCFG.qpick};
function gqCard(){if(VIEW||today()<GR_FROM)return '';const ks=GQK();
 return `<div class="card gqcard"><h2>Tes habitudes</h2><p class="sm mut" style="margin:0 0 8px">${ks.map(k=>esc(GQ[k].t)).join(' · ')}</p>${gqCanChange()?'<button class="btn ghost full" data-act="gqopen">Changer mes 3 habitudes</button>':'<p class="xs mut" style="margin:0">Tu pourras les changer lundi.</p>'}</div>`}
{const _vz=vzHTML;vzHTML=function(){let h=_vz.apply(this,arguments);try{const c=gqCard();const k=h.indexOf('<div class="card accard">');h=k>0?h.slice(0,k)+c+h.slice(k):h+c}catch(e){}return h}}
function gqOpen(){const sel=new Set(GQK());const ov=$('#evo');
 const draw=()=>{ov.innerHTML=`<div class="news"><span class="badge go">QUÊTES</span><h2 style="margin:10px 0 4px">Choisis 3 habitudes</h2><p class="sm mut" style="margin:0 0 10px">Marcher et boire ton eau restent chaque jour. ${sel.size}/3 choisies.</p>
  ${GQFAM.map(([f,ks])=>`<p class="xs" style="margin:10px 0 6px;letter-spacing:.08em;font-weight:800;opacity:.75">${f.toUpperCase()}</p><div class="qctl" style="margin:0;flex-wrap:wrap">${ks.map(k=>`<button data-act="gqtog" data-k="${k}" style="${sel.has(k)?'background:var(--acc);border-color:var(--acc);color:#fff':''}">${GQ[k].ic||''} ${esc(GQ[k].t)}</button>`).join('')}</div>`).join('')}
  <button class="btn full" data-act="gqsave" style="margin-top:14px"${sel.size===3?'':' disabled'}>Valider</button><button class="btn ghost full" data-act="gqclose" style="margin-top:8px">Annuler</button></div>`;ov.classList.add('on')};
 gqOpen.sel=sel;gqOpen.draw=draw;draw()}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=gqopen],[data-act=gqtog],[data-act=gqsave],[data-act=gqclose]');if(!b||VIEW)return;ev.stopPropagation();const a=b.dataset.act;
 if(a==='gqopen'){if(gqCanChange())gqOpen();return}
 if(a==='gqclose'){$('#evo').classList.remove('on');$('#evo').innerHTML='';return}
 const sel=gqOpen.sel;if(!sel)return;
 if(a==='gqtog'){const k=b.dataset.k;if(sel.has(k))sel.delete(k);else if(sel.size<3)sel.add(k);else{toast('3 habitudes maximum : retire-en une d’abord.');return}gqOpen.draw();return}
 if(a==='gqsave'&&sel.size===3){GCFG.quests=[...sel];GCFG.qpick=today();GCFG.at=Date.now();try{localStorage.setItem('gym_cfg',JSON.stringify(GCFG));if(ME&&SB)put('state','gymcfg',GCFG)}catch(e){}try{mtr('quests_pick',{q:GCFG.quests})}catch(e){}
  $('#evo').classList.remove('on');$('#evo').innerHTML='';toast('Habitudes enregistrées. À toi de jouer !');rerender()}},true);
/* popup de défi réussi */
{const _a=arcade;arcade=function(h){if(typeof h==='string'&&today()>=GR_FROM)h=h.replace('CHALLENGE RÉUSSI','DÉFI RÉUSSI').replace('+60 XP','+10 XP · +60 points');h=h.replace('Tout est dans « Ma semaine ».','Tout est dans Progrès, sur ton mur des trophées.');return _a.apply(this,arguments)}}

/* ---------- série de semaines : objectif de séances tenu, gelée par la pause, un joker automatique par mois, meilleure série gardée ---------- */
function grStreaks(){const st=wkStart(S.cfg.start||today()),cur=wkStart(today()),O=grO(),cnt=grCounted(),per={};
 for(const l of doneLogs())if(cnt.has(l.id)){const w=wkStart(l.date);per[w]=(per[w]||0)+1}
 try{for(const x of ACTS())if((!grNew(x.date)&&(x.min|0)>=30)||cnt.has(x.id)){const w=wkStart(x.date);per[w]=(per[w]||0)+1}}catch(e){}
 const pz=w=>typeof pzWeek==='function'&&pzWeek(w);let run=0,best=0,jk={};
 for(let w=st;w<cur;w=addD(w,7)){if(pz(w))continue;if((per[w]||0)>=O){run++}else{const m=w.slice(0,7);if(run>0&&!jk[m]){jk[m]=1}else run=0}best=Math.max(best,run)}
 if((per[cur]||0)>=O)run++;best=Math.max(best,run);return {run,best}}
streak=function(){try{return grStreaks().run}catch(e){return 0}};
{const _vz=vzHTML;vzHTML=function(){let h=_vz.apply(this,arguments);try{if(VIEW)return h;const s=grStreaks();const card=`<div class="card"><h2>Série de semaines</h2><p class="sm mut" style="margin:0">${s.run} semaine${s.run>1?'s':''} d’affilée avec ton objectif de ${grO()} séances tenu · record : ${s.best}. Une semaine manquée par mois ne casse pas la série, et la pause la gèle.</p></div>`;const k=h.indexOf('<div class="card accard">');h=k>0?h.slice(0,k)+card+h.slice(k):h+card}catch(e){}return h}}

/* ---------- bilan : du samedi au lundi midi, pour la semaine écoulée ; 15 XP et 60 points ---------- */
const grBilDate=()=>{const t=today(),d=new Date(t+'T12:00').getDay(),h=new Date().getHours();if(d===6||d===0)return t;if(d===1&&h<12)return addD(t,-1);return null};
if(today()>=GR_FROM){
 {const _s=vSuivi;vSuivi=function(){let h=_s.apply(this,arguments);try{const bd=grBilDate(),ws=wkStart(bd||today()),done=S.checkins.some(b=>b.date>=ws&&b.date<=addD(ws,6));
  h=h.replace('<span class="badge go">+30 XP</span>','<span class="badge go">+15 XP · +60 points</span>');
  if(!bd||done){const a=h.indexOf('<div class="card"><h2>Bilan de la semaine</h2>'),z=a<0?-1:h.indexOf('data-act="bilsave"',a);if(a>=0&&z>0){const e=h.indexOf('</div>',z)+6;
   h=h.slice(0,a)+`<div class="card"><h2>Bilan de la semaine</h2><p class="sm mut" style="margin:0">${done?'Bilan envoyé pour cette semaine ✓. Le prochain s’ouvre samedi.':'Ton bilan s’ouvre samedi, et reste ouvert jusqu’à lundi midi.'}</p></div>`+h.slice(e)}}}catch(e){}return h}}
 document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-act=bilsave]');if(!b||VIEW)return;ev.stopPropagation();const bd=grBilDate();if(!bd){toast('Le bilan s’ouvre samedi.');return}
  const d={date:bd,miroir:S.bil.miroir||'',faim:S.bil.faim||'',pas:num(($('#b_pas')||{}).value),note:($('#b_note')||{}).value||''};
  if(!d.miroir){toast('Dis-moi d’abord où tu en es dans le miroir.');return}try{await put('checkins',d.date,d);S.bil={};S.bilSent=1;toast('Bilan enregistré : +15 XP et +60 points')}catch(e){}rerender()},true);
}
/* ---------- saisie après coup : une activité compte jusqu'à 48 h après sa date ---------- */
if(today()>=GR_FROM){{const _f=actForm;actForm=function(){let h=_f.apply(this,arguments);try{let n=0;h=h.replace(/<option value="\d{4}-\d\d-\d\d">[^<]*<\/option>/g,m=>++n<=3?m:'')}catch(e){}return h}}}
/* ---------- retour après 14 jours sans séance : objectif réduit d'une séance et charges allégées la première semaine (refusable) ---------- */
const grLastDone=()=>{const c=grCnt().map(l=>l.date).sort();return c[c.length-1]||''};
const grAway=()=>{const l=grLastDone();if(!l||typeof pzNow==='function'&&pzNow())return 0;return Math.round((new Date(today()+'T12:00')-new Date(l+'T12:00'))/864e5)};
const grRetWeek=()=>GCFG.ret&&GCFG.ret.ws===wkStart(today())&&GCFG.ret.ok;
{const _o=grO;grO=()=>grRetWeek()?Math.max(2,_o()-1):_o()}
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(today()<GR_FROM||VIEW||S.view!=='home')return x;const ws=wkStart(today());
 if(grAway()>=14&&!(GCFG.ret&&GCFG.ret.ws===ws)){const w=document.querySelector('#app .wrap');if(w&&!w.querySelector('.grret')){const O=grO(),o2=Math.max(2,O-1);
  const h=`<div class="card grret"><div style="display:flex;gap:12px;align-items:center"><img src="nz-content.webp" alt="" style="width:64px;height:64px;object-fit:contain"><div><b>Bon retour au dojo !</b><p class="sm mut" style="margin:4px 0 0">Aucun reproche : reprenons en douceur. Cette semaine, je te propose ${o2} séance${o2>1?'s':''} au lieu de ${O}, et des charges un peu plus légères.</p></div></div><button class="btn full" style="margin-top:10px" data-act="grretok">D’accord, en douceur</button><button class="btn ghost full" style="margin-top:8px" data-act="grretno">Non merci, objectif normal</button></div>`;
  const tp=w.querySelector('.top');if(tp)tp.insertAdjacentHTML('afterend',h);else w.insertAdjacentHTML('afterbegin',h)}}}catch(e){}return x}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=grretok],[data-act=grretno]');if(!b||VIEW)return;ev.stopPropagation();const ok=b.dataset.act==='grretok';
 GCFG.ret={ws:wkStart(today()),ok:ok?1:0};GCFG.at=Date.now();try{localStorage.setItem('gym_cfg',JSON.stringify(GCFG));if(ME&&SB)put('state','gymcfg',GCFG)}catch(e){}try{mtr('return',{ok})}catch(e){}
 toast(ok?'Semaine en douceur activée. Content de te revoir !':'Objectif normal. Content de te revoir !',4000);rerender()},true);
{const _s=startDay;startDay=function(){const r=_s.apply(this,arguments);try{if(grRetWeek()&&S.cur&&!S.cur.recup){S.cur.recup=true;applySoft();render();save()}}catch(e){}return r}}

/* ---------- mur des trophées unique : régularité, records, duels (un trophée gagné ne se perd jamais) ---------- */
function grWall(){const tro=TRO.map(t=>{const r=troLv(t),on=r.lv>0,hid=t.sec&&!on,nx=t.t[Math.min(r.lv,t.t.length-1)];
  return `<div class="tro${on?'':' off'}"><div class="i">${hid?'❓':t.ic}</div><b>${hid?'???':esc(t.n)}</b>${on?`<em style="background:${TCOL[t.sec?2:r.lv-1]}">${t.sec?'SECRET':TIER[r.lv-1].toUpperCase()}</em>`:''}<small>${hid?'Trophée secret':r.lv>=t.t.length?'Max !':Math.min(r.v,nx)+' / '+nx}</small></div>`}).join('');
 const bust=(typeof BUSTX!=='undefined'?BUSTX:[]).map(([k,lab])=>{const r=djRecs(k),m=r.n>=6?2:r.n>=3?1:0,on=r.n>0,nx=r.n>=6?null:r.n>=3?6:r.n>=1?3:1;
  return `<div class="tro${on?'':' off'}"><div class="i">🗿</div><b>${esc(lab.charAt(0)+lab.slice(1).toLowerCase())}</b>${on?`<em style="background:${BMAT[m][2]}">${BMAT[m][0].toUpperCase()}</em>`:''}<small>${nx?`${r.n} / ${nx} record${nx>1?'s':''}`:'Max !'}</small></div>`}).join('');
 const v=vrRec().v,tier=v>=6?2:v>=3?1:v>=1?0:-1,nx=v>=6?null:v>=3?6:v>=1?3:1;
 const cup=`<div class="tro${tier>=0?'':' off'}"><div class="i">🏆</div><b>Coupe du duel</b>${tier>=0?`<em style="background:${VRT[tier][1]}">${VRT[tier][0].toUpperCase()}</em>`:''}<small>${nx?`${v} / ${nx} victoire${nx>1?'s':''}`:'Max !'}</small></div>`;
 const row=(t,h,sub)=>`<p class="xs" style="margin:14px 0 6px;letter-spacing:.1em;font-weight:800;opacity:.75">${t}</p>${sub?`<p class="xs mut" style="margin:-2px 0 8px">${sub}</p>`:''}<div class="troom">${h}</div>`;
 const n=TRO.filter(t=>troLv(t).lv>0).length;
 return `<div class="card grwall" id="grwall"><h2>🏆 Mur des trophées</h2><p class="sm mut" style="margin:-6px 0 0">Un trophée gagné ne se perd jamais.</p>${row('RÉGULARITÉ',tro,`${n}/${TRO.length} débloqués`)}${row('RECORDS',bust||'<p class="sm mut">Tes premiers records arrivent avec tes séances.</p>','Un buste par exercice clé : bronze au 1er record, argent à 3, or à 6.')}${row('DUELS',cup,'Bronze dès 1 victoire, argent à 3, or à 6.')}</div>`}
troRoom=function(){if(S.view!=='suivi')return;const w=document.querySelector('#app .wrap');if(!w||w.querySelector('.grwall'))return;
 const pg=[...w.querySelectorAll('h2')].find(x=>/progrès/i.test(x.textContent));const anchor=pg?pg.closest('.card'):w.querySelector('.top');const h=grWall();
 if(anchor)anchor.insertAdjacentHTML('afterend',h);else w.insertAdjacentHTML('afterbegin',h)};
{const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const d=document.querySelector('#rgm [data-rg=dojo]');if(d&&!document.querySelector('#rgm [data-rg=wall]'))d.insertAdjacentHTML('afterend','<button class="rgmi" data-rg="wall"><span>🏆</span><div>Mur des trophées<small>Régularité, records, duels</small></div></button>')}catch(e){}}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rg=wall]');if(!b)return;e.preventDefault();e.stopPropagation();rgMclose();S.view='suivi';render();setTimeout(()=>{const w=document.getElementById('grwall');if(w)w.scrollIntoView({block:'start'})},150)},true);

/* ---------- XP équitable (validé le 20 déc.) : une séance complète vaut la même XP, qu'elle dure 30 ou 75 min ; une activité est plafonnée à une séance ---------- */
const grPlan=l=>{let p=0,d=0;for(const e of Object.values(l.ex||{})){if(!e||e.stop)continue;for(const st of (e.sets||[])){p++;if(num(st.reps)!=='')d++}}return {p,d}};
const grXPLog=l=>{const {p,d}=grPlan(l);return 40+Math.round(60*(p?Math.min(1,d/p):0))+(cardioDone(l)?80:0)+(l.fb&&(l.fb.note||l.fb.nrj)?10:0)+(l.pr?50:0)};
{const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const t=today(),cnt=grCounted();for(const l of doneLogs()){if(!grNew(l.date)||!cnt.has(l.id))continue;const dv=grXPLog(l)-xpOfLog(l),d=(l.doneAt||'').slice(0,10)===t?t:l.date;r.all+=dv;if(d===t)r.day+=dv}r.all=Math.max(0,r.all);r.day=Math.max(0,r.day)}catch(e){}return r}}
{const _a=actXP;actXP=x=>grNew(x.date)?Math.round(40+Math.min(60,Math.max(0,x.min|0))+(actCardio(x)?80:0)):_a(x)}
window.__gr={xpl:id=>{const l=doneLogs().find(x=>x.id===id);return l?[grXPLog(l),xpOfLog(l)]:null},lm:()=>doneLogs().map(l=>[l.id,l.date,grMin(l),l.doneAt,l.t0]),stk:()=>grStreaks(),dw:ws=>duelWeek(ws),chk:()=>CHDEF.map(c=>c.k),dm:()=>duelMine(),cnt:()=>grCnt().length,rgch:()=>RGCH.map(x=>x[0]),xp:()=>xpCalc(),sess:()=>mySess().map(x=>x.date),req:i=>reqs(i),lvl:()=>S.st.lvl,elig:()=>eligible()};
