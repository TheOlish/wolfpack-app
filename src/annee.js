/* annee.js — « Ton année Gymonsters », le rembobinage façon story (27 déc.)
   Des écrans plein écran, un chiffre fort par écran, on touche pour avancer.
   Quand : une fois, entre le 1er et le 14 janv. (l'année entière est bouclée), à l'accueil calme (Gymonsters : 21 jours d'ancienneté).
   Toujours dans le menu « Mon année ». */
const AN_K=()=>LK+'_annee';
function anYear(){const t=today(),y=+t.slice(0,4),m=+t.slice(5,7);return m===1?y-1:y}
const anNf=n=>Math.round(n).toLocaleString('fr-FR');
const anFr=n=>String(Math.round(n*10)/10).replace('.',',');
const AN_J=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
function anStats(Y){const ys=String(Y),inY=d=>String(d||'').slice(0,4)===ys,o={Y};
 let L=[];try{L=doneLogs().filter(l=>inY(l.date))}catch(e){}
 o.ses=L.length;o.min=0;o.vol=0;o.reps=0;o.sets=0;o.km=0;const exN={},exC={},jc={},hc={};let best=null;
 for(const l of L){try{o.min+=typeof actLogMin==='function'?actLogMin(l):60}catch(e){o.min+=60}
  const d=new Date(l.date+'T12:00').getDay();jc[d]=(jc[d]||0)+1;
  if(l.t0&&+l.t0>1e11){const h=new Date(+l.t0).getHours();const m=h>=5&&h<11?'le matin':h>=11&&h<14?'le midi':h>=14&&h<18?'l’après-midi':h>=18&&h<23?'le soir':'la nuit';hc[m]=(hc[m]||0)+1}
  for(const [k,e] of Object.entries(l.ex||{})){if(!e||e.alt)continue;let ss=[];try{ss=doneSets(e)}catch(x){ss=e.sets||[]}
   for(const s of ss){const kg=num(s.kg)||0,r=num(s.reps)||0;if(!r)continue;o.sets++;o.reps+=r;o.vol+=kg*r;exC[k]=(exC[k]||0)+1;exN[k]=e.n||k;if(kg>0&&(!best||kg>best.kg))best={kg,n:e.n||k}}}
  for(const c of l.cardio||[]){if(c.m==='Tapis'||c.m==='Course'){try{o.km+=chKm(c)}catch(x){}}}}
 try{for(const a of ACTS()){if(!inY(a.date))continue;o.min+=a.min|0;o.km+=num(a.km)||0;o.acts=(o.acts||0)+1}}catch(e){}
 const top=Object.entries(exC).sort((a,b)=>b[1]-a[1])[0];if(top)o.fav={n:exN[top[0]],sets:top[1]};o.best=best;
 const jd=Object.entries(jc).sort((a,b)=>b[1]-a[1])[0];if(jd&&o.ses>=4)o.jour=AN_J[jd[0]];
 const mo=Object.entries(hc).sort((a,b)=>b[1]-a[1])[0];if(mo&&mo[1]>=4)o.moment=mo[0];
 /* quêtes */
 o.q=0;o.qdays=0;o.pas=0;o.eau=0;const qc={};let c={};try{c=ctx()}catch(e){}
 for(const [d,q] of Object.entries(S.quests||{})){if(!q||!inY(d)||!/^\d{4}-\d\d-\d\d$/.test(d))continue;let qd={};try{qd=qDone(q,c)}catch(e){continue}
  const n=Object.values(qd).filter(Boolean).length;if(n){o.q+=n;o.qdays++}for(const [k,v] of Object.entries(qd))if(v)qc[k]=(qc[k]||0)+1;o.pas+=num(q.pas)||0;o.eau+=num(q.eau)||0}
 const tq=Object.entries(qc).sort((a,b)=>b[1]-a[1])[0];if(tq)o.qfav={k:tq[0],n:tq[1]};
 /* créature */
 try{o.xp=xpCalc().all;o.lv=lvlAt(o.xp)}catch(e){}
 try{o.crea=(typeof CREA!=='undefined'&&CREA[S.st.lvl])||''}catch(e){}
 /* duel */
 try{const H=duelHist();let w=0,l=0,t=0;for(const [ws,x] of H){if(!inY(ws))continue;const m=x.f||x.m,op=x.o;if(!m||!op)continue;if(m.t>op.t)w++;else if(m.t<op.t)l++;else t++}o.duel={w,l,t,op:(typeof OP_N!=='undefined'&&OP_N)||'ton rival'}}catch(e){}
 /* voyage et histoire */
 try{o.frag=voyFrags().length}catch(e){}
 try{const v=styVoie();if(v)o.voie={honneur:'l’Honneur',rage:'la Rage',sagesse:'la Sagesse'}[v]}catch(e){}
 return o}
function anQT(k){try{if(typeof moisTitle==='function')return moisTitle(k)}catch(e){}return k}
/* les écrans : [couleur1, couleur2, petit titre, grand chiffre, phrase] */
function anSlides(o){const S2=[],cr=o.crea||'ta créature';
 S2.push(['#3b1d6e','#0d0618',`TON ANNÉE ${o.Y}`,'Rembobinons.',`${o.ses?`${o.ses} séance${o.ses>1?'s':''}, des quêtes, un rival et ${esc(cr)}. Voilà ton année, en accéléré.`:'Ton année commence à peine. Voilà déjà ce que tu as posé.'}`]);
 if(o.ses)S2.push(['#7a1f2b','#16060a','TES SÉANCES',`${o.ses}`,`séances terminées, soit ${o.min>=120?`${anNf(o.min/60)} heures`:`${anNf(o.min)} minutes`} d’entraînement.${o.jour?` Ton jour préféré : le ${o.jour}${o.moment?`, plutôt ${o.moment}`:''}.`:''}`]);
 if(o.vol>=1000)S2.push(['#1d4e6e','#06121a','TOUT CE QUE TU AS SOULEVÉ',`${anFr(o.vol/1000)} tonnes`,`${anNf(o.reps)} répétitions en ${anNf(o.sets)} séries. ${o.vol>=6000?`Le poids d’environ ${anNf(o.vol/6000)} éléphant${o.vol>=12000?'s':''} d’Afrique de 6 tonnes.`:`Presque un éléphant d’Afrique de 6 tonnes.`}`]);
 if(o.fav)S2.push(['#6e4a1d','#170e04','TON EXERCICE',`${esc(o.fav.n)}`,`${o.fav.sets} séries cette année.${o.best?` Ta charge la plus lourde : ${anFr(o.best.kg)} kg en ${esc(String(o.best.n).toLowerCase())}.`:''}`]);
 if(o.km>=1)S2.push(['#1d6e4f','#04150f','TES KILOMÈTRES',`${anFr(o.km)} km`,`de course et de tapis.${o.km>=42.2?` Ça fait ${anFr(o.km/42.195)} marathon${o.km>=84.4?'s':''}.`:o.km>=21.1?' Plus qu’un semi-marathon.':''}`]);
 if(o.q)S2.push(['#5b1d6e','#11051a','TES HABITUDES',`${anNf(o.q)} quêtes`,`validées sur ${o.qdays} jours.${o.qfav?` Ta quête fétiche : « ${esc(anQT(o.qfav.k))} », réussie ${o.qfav.n} fois.`:''}`]);
 if(o.pas>=10000||o.eau>=10)S2.push(['#1d356e','#050b1a','AU QUOTIDIEN',o.pas>=10000?`${anNf(o.pas*0.00075)} km à pied`:`${anNf(o.eau)} L d’eau`,`${o.pas>=10000?`${anNf(o.pas)} pas notés.`:''}${o.eau>=10&&o.pas>=10000?` Et ${anNf(o.eau)} litres d’eau, soit ${anNf(o.eau/1.5)} bouteilles.`:o.eau>=10?` Soit ${anNf(o.eau/1.5)} bouteilles de 1,5 L.`:''}`]);
 if(o.duel&&(o.duel.w+o.duel.l+o.duel.t))S2.push(['#6e1d4a','#18040f','TON DUEL',`${o.duel.w} victoire${o.duel.w>1?'s':''}`,`contre ${esc(o.duel.op)}, ${o.duel.l} défaite${o.duel.l>1?'s':''}${o.duel.t?` et ${o.duel.t} égalité${o.duel.t>1?'s':''}`:''}. ${o.duel.w>o.duel.l?'L’année est à toi.':o.duel.w<o.duel.l?'La revanche commence en janvier.':'Rien n’est joué.'}`]);
 if(o.lv)S2.push(['#6e5a1d','#171204','TA CRÉATURE',`LV ${o.lv}`,`${esc(cr)} a gagné ${anNf(o.xp||0)} XP avec toi.${o.frag?` Et ${o.frag} fragment${o.frag>1?'s':''} du Souffle repris aux gardiens.`:''}${o.voie?` Ta voie : ${o.voie}.`:''}`]);
 S2.push(['#2a1d6e','#08051a',`${o.Y+1}`,'On remet ça\u00a0?',`L’Ombre a tout noté. Elle t’attend au tournant. Montre-lui ce que tu deviens.`]);
 return S2}
let AN=null;
function anShow(manual){const o=anStats(anYear()),SL=anSlides(o);document.getElementById('annee')?.remove();
 const el=document.createElement('div');el.id='annee';el.setAttribute('role','dialog');el.setAttribute('aria-label','Ton année');
 el.innerHTML=`<div class="an-bars">${SL.map(()=>'<i><b></b></i>').join('')}</div><button class="an-x" data-an="x" aria-label="Fermer">✕</button><div class="an-s"></div>
  <div class="an-nav"><button data-an="prev" aria-label="Précédent"></button><button data-an="next" aria-label="Suivant"></button></div>`;
 document.body.appendChild(el);AN={i:-1,SL,o,el,tm:null};anGo(0);try{mtr('annee_open',{manual:!!manual,n:SL.length})}catch(e){}}
function anGo(i){const A=AN;if(!A)return;if(i<0)i=0;if(i>=A.SL.length){anEnd();return}A.i=i;const [c1,c2,k,big,p]=A.SL[i],last=i===A.SL.length-1;
 A.el.style.background=`radial-gradient(120% 80% at 50% 20%,${c1},${c2})`;
 A.el.querySelectorAll('.an-bars i').forEach((b,j)=>{b.className=j<i?'done':j===i?'on':''});
 A.el.querySelector('.an-s').innerHTML=`<small>${k}</small><b class="an-big">${big}</b><p>${p}</p>${last?`<button class="btn gold" data-an="share">📸 Partager mon année</button><button class="btn ghost" data-an="x">Fermer</button>`:''}`;
 clearTimeout(A.tm);if(!last)A.tm=setTimeout(()=>anGo(A.i+1),6500);try{snd(i===0?'riser':last?'victory':'tick')}catch(e){}}
function anEnd(){if(!AN)return;clearTimeout(AN.tm);AN.el.remove();AN=null}
async function anCard(){const o=AN&&AN.o;if(!o)return null;const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3b1d6e');g.addColorStop(1,'#0d0618');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#f5c451';c.font='800 44px Inter,sans-serif';c.textAlign='center';c.fillText(`MON ANNÉE GYMONSTERS ${o.Y}`,W/2,190);
 const rows=[[o.ses,'séances'],[o.vol>=1000?anFr(o.vol/1000)+' t':'—','soulevées'],[o.km>=1?anFr(o.km)+' km':'—','de course'],[o.q?anNf(o.q):'—','quêtes validées'],[o.lv?'LV '+o.lv:'—',o.crea||'ma créature'],[o.duel?`${o.duel.w}–${o.duel.l}`:'—','en duel']];
 rows.forEach(([v,l],i)=>{const x=i%2?W*0.73:W*0.27,y=420+Math.floor(i/2)*420;c.fillStyle='#fff';c.font='700 120px Oswald,Inter,sans-serif';c.fillText(String(v),x,y);c.fillStyle='rgba(255,255,255,.75)';c.font='600 42px Inter,sans-serif';c.fillText(String(l),x,y+70)});
 if(o.fav){c.fillStyle='#f5c451';c.font='700 50px Inter,sans-serif';c.fillText('Mon exercice : '+o.fav.n,W/2,1700)}
 c.fillStyle='rgba(255,255,255,.6)';c.font='600 36px Inter,sans-serif';c.fillText('gymonsters',W/2,1830);
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-an]');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.an;
 if(a==='open'){try{rgMclose()}catch(x){}anShow(true);return}if(!AN)return;
 if(a==='x')return anEnd();if(a==='next')return anGo(AN.i+1);if(a==='prev')return anGo(AN.i-1);
 if(a==='share'){clearTimeout(AN.tm);b.disabled=true;try{const blob=await anCard();if(!blob)return;const file=new File([blob],'gymonsters-annee.png',{type:'image/png'});try{mtr('annee_partage')}catch(x){}
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Gymonsters',text:'Mon année sur Gymonsters !'});return}catch(x){if(x&&x.name==='AbortError')return}}
  const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download='gymonsters-annee.png';document.body.appendChild(l);l.click();l.remove();toast('Carte enregistrée : partage-la en story !')}finally{b.disabled=false}}},true);
/* quand : du 1er au 14 janv., une fois ; le bilan du mois attend le lendemain */
function anDue(){try{if(VIEW||(APP==='gym'&&!ME))return false;const t=today(),md=t.slice(5);if(!(md>='01-01'&&md<='01-14'))return false;if(localStorage.getItem(AN_K())===String(anYear()))return false;
 if(APP==='gym'){const s=(typeof GCFG!=='undefined'&&GCFG.start)||'';if(!s||addD(s,21)>t)return false}
 const o=anStats(anYear());return o.ses>=3||o.q>=20}catch(e){return false}}
setInterval(()=>{try{if(AN||document.querySelector('#evo.on,#eva,#egg,#qz,#nz,#bilp,#vr,#vbw,#vbs,#story,#hw,#obp,#dp,#trs,#motd,#rgc,#voy,#mois,#mobq,#acc')||(S.cur&&S.view==='sess')||S.view!=='home')return;
 if(anDue()){localStorage.setItem(AN_K(),String(anYear()));localStorage.setItem(LK+'_evd',today());anShow()}}catch(e){}},3500);
/* le bilan du mois ne tombe pas le même jour que l'année */
if(typeof moisDue==='function'){const _d=moisDue;moisDue=function(){try{if(localStorage.getItem(AN_K())===String(anYear())&&localStorage.getItem(LK+'_evd')===today())return false;if(anDue())return false}catch(e){}return _d.apply(this,arguments)}}
/* menu */
if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-mois=open]')||document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-an=open]'))a.insertAdjacentHTML('beforebegin',`<button class="rgmi" data-an="open"><span>⏪</span><div>Mon année ${anYear()}<small>Ton année en accéléré</small></div></button>`)}catch(e){}}}
window.anShow=anShow;
(()=>{const st=document.createElement('style');st.textContent=`
#annee{position:fixed;inset:0;z-index:99360;color:#fff;display:flex;flex-direction:column;justify-content:center;transition:background .5s;overflow:hidden}
#annee .an-bars{position:absolute;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top,0px));display:flex;gap:4px;z-index:3}
#annee .an-bars i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden}#annee .an-bars i b{display:block;height:100%;width:0;background:#fff}
#annee .an-bars i.done b{width:100%}#annee .an-bars i.on b{animation:anBar 6.5s linear forwards}
#annee .an-x{position:absolute;right:10px;top:calc(22px + env(safe-area-inset-top,0px));z-index:4;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:18px}
#annee .an-s{position:relative;z-index:2;pointer-events:none;padding:0 26px;text-align:left;animation:anIn .5s both}
#annee .an-s small{font:800 13px Inter,sans-serif;letter-spacing:.14em;opacity:.8}
#annee .an-big{display:block;font:700 clamp(38px,12.5vw,64px)/1.04 Oswald,Inter,sans-serif;margin:10px 0 14px;overflow-wrap:break-word}
#annee .an-s p{font:600 19px/1.45 Inter,sans-serif;margin:0 0 22px;opacity:.95;max-width:420px}
#annee .an-s .btn{pointer-events:auto;display:block;width:100%;max-width:420px;margin-top:10px;position:relative;z-index:5}
#annee .an-nav{position:absolute;inset:0;display:flex;z-index:1}#annee .an-nav button{flex:1;border:0;background:none}#annee .an-nav button:first-child{flex:.45}
@keyframes anBar{to{width:100%}}@keyframes anIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){#annee .an-s{animation:none}#annee .an-bars i.on b{animation:none;width:100%}}`;document.head.appendChild(st)})();
