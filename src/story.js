/* 27 déc. : le moteur des scènes du scénario (année I, STORY_CH dans story_data.js).
   - Rencontre au début de chaque chapitre (portrait du gardien sur son habitat, bulles qui s'écrivent, question à 3 choix,
     réaction du gardien). Le choix est mémorisé (voie Honneur / Rage / Sagesse) et sauvegardé sur le compte (table state, clé 'story').
   - Provocation : à partir du 14e jour du chapitre, à l'ouverture de la carte du voyage.
   - Victoire : dès que le boss est battu (puis la carte « Boss vaincu »). Fuite : au début du chapitre suivant si le boss s'est échappé.
   - Une scène au plus par ouverture de l'appli, jamais pendant une séance, toujours un bouton « Passer ».
   - Les données du joueur (jour favori, exercice favori…) ne s'affichent que si elles existent ; sinon la réplique de secours.
   Aucun point, aucune XP, rien du duel ne change. */
const STK=()=>LK+'_story';
let STY={ch:{},seen:{}};try{STY=Object.assign(STY,JSON.parse(localStorage.getItem(STK())||'{}'))}catch(e){}
let STY_SHOWN=false;
function stySave(){try{localStorage.setItem(STK(),JSON.stringify(STY))}catch(e){}
 try{if(SB&&ME&&!VIEW)SB.from('state').upsert({owner:ME,key:'story',data:STY},{onConflict:'owner,key'}).then(()=>{},()=>{})}catch(e){}}
async function styLoad(){try{if(!SB||!ME||VIEW)return;const {data}=await SB.from('state').select('data').eq('owner',ME).eq('key','story').maybeSingle();
 const d=data&&data.data;if(!d)return;/* fusion : on garde tout ce qui a été vu ou choisi, d'un côté ou de l'autre */
 STY.ch=Object.assign({},d.ch||{},STY.ch);STY.seen=Object.assign({},d.seen||{},STY.seen);try{localStorage.setItem(STK(),JSON.stringify(STY))}catch(e){}}catch(e){}}
if(typeof loadOpp==='function'){const _lo=loadOpp;loadOpp=async function(){const r=await _lo.apply(this,arguments);await styLoad();return r}}
function styOn(){return typeof voyOn==='function'&&voyOn()&&typeof STORY_CH!=='undefined'&&today()>=VOY_LAUNCH}
function styCh(k){return k>=0&&k<STORY_CH.length?STORY_CH[k]:null}
/* --- la voie dominante : la plus choisie ; égalité → la plus récente --- */
function styVoie(){const n={honneur:0,rage:0,sagesse:0};let last='';for(const k of Object.keys(STY.ch).sort((a,b)=>a-b)){const v=STY.ch[k].v;if(n[v]!=null){n[v]++;last=v}}
 const best=Math.max(n.honneur,n.rage,n.sagesse);if(!best)return '';const c=Object.keys(n).filter(v=>n[v]===best);return c.includes(last)?last:c[0]}
/* --- les données du joueur, seulement quand elles ont du sens --- */
const STY_J=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
function styVars(){const V={};let L=[];try{L=doneLogs()}catch(e){}
 try{V.pseudo=(typeof GCFG!=='undefined'&&GCFG.name)||(APP==='oli'?'Oli':APP==='fre'?'Fré':'')}catch(e){}
 if(L.length>=4){const c={};for(const l of L){const d=new Date(l.date+'T12:00').getDay();c[d]=(c[d]||0)+1}const [d,n]=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];if(n>=2)V.jour_favori=STY_J[d]}
 const hs=L.map(l=>l.t0?new Date(l.t0).getHours():null).filter(h=>h!=null);
 if(hs.length>=4){const c={};for(const h of hs){const m=h>=5&&h<11?'le matin':h<14&&h>=11?'le midi':h>=14&&h<18?'l’après-midi':h>=18&&h<23?'le soir':'la nuit';c[m]=(c[m]||0)+1}V.moment_favori=Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0]}
 {const c={},nm={};let best=null;for(const l of L)for(const [k,e] of Object.entries(l.ex||{})){if(!(e.sets||[]).some(s=>s&&(s.reps||s.r)))continue;c[k]=(c[k]||0)+1;nm[k]=e.n;
   for(const s of e.sets||[]){const kg=parseFloat(String(s.kg||'').replace(',','.'));if(kg>0&&(s.reps||s.r)&&(!best||kg>best.kg))best={kg,n:e.n}}}
  const top=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];if(top&&top[1]>=3&&nm[top[0]])V.exo_favori=String(nm[top[0]]).toLowerCase();
  if(best)V.meilleur_record=`${String(best.kg).replace('.',',')} kg en ${String(best.n).toLowerCase()}`}
 if(L.length>=2)V.nb_seances=String(L.length);
 try{const k=voyCurK();let w=0;for(let i=0;i<k;i++)if(voyBlock(i).win)w++;if(w>=2)V.boss_vaincus=String(w)}catch(e){}
 try{const O=voyO();let ws=wkStart(addD(today(),-7)),n=0;for(let i=0;i<60;i++){const d=voyDates(ws,addD(ws,6)).length;if(d>=O){n++;ws=addD(ws,-7)}else break}if(n>=2)V.serie=String(n)}catch(e){}
 const v=styVoie();if(v)V.voie={honneur:'l’Honneur',rage:'la Rage',sagesse:'la Sagesse'}[v];
 for(const [k,c] of Object.entries(STY.ch))if(c&&c.t)V['choix.ch'+k]=c.t;
 return V}
/* remplit une réplique ; null si une donnée manque (→ secours, ou réplique sautée) */
function styFill(tx,V){let miss=false;
 let s=tx.replace(/\b(Le|le|La|la|Les|les) \{(exo_favori|moment_favori|meilleur_record|quete_favorite)\}/g,(m,a,k)=>{if(V[k]==null){miss=true;return ''}const x=V[k];return /^[A-ZÀ-Ý]/.test(a)?x.charAt(0).toUpperCase()+x.slice(1):x});
 s=s.replace(/\{([\w.]+)\}/g,(m,k)=>{if(V[k]==null){miss=true;return ''}return V[k]});
 return miss?null:s}
function styLine(r,V){const a=styFill(r.texte,V);if(a!=null)return a;if(r.secours)return styFill(r.secours,V);return null}
/* --- qui parle --- */
function styWho(id,C){if(id==='nezumi')return {n:'Maître Nezumi',img:'nz-full.webp',kind:'nz'};if(id==='ombre')return {n:'L’Ombre',img:SPR_IMG[Math.max(0,Math.min(SPR_IMG.length-1,(S.st&&S.st.lvl)|0))],kind:'ombre'};
 const B=VOY_BOSS.find(b=>b.id===id);if(B)return {n:C&&C.gardien&&C.gardien.id===id?C.gardien.nom:B.n,img:`voyage/boss/${B.id}.webp`,fb:`creatures/${B.l}4.png`,kind:'boss'};
 return {n:id.split('_')[0].replace(/^./,c=>c.toUpperCase()),img:`voyage/pnj/${id}.webp`,kind:'pnj'}}
/* --- la scène --- */
function styPlay(o){try{if(o&&o.kind!=='porte')localStorage.setItem(LK+'_evd',today())}catch(e){}return styPlay0.apply(this,arguments)}
function styPlay0(o){/* o = {k, kind, lines:[{qui,texte,secours}], question?, choix?, onEnd?} */
 document.getElementById('story')?.remove();const C=o.k!=null?styCh(o.k):null,B=o.k!=null?VOY_BOSS[o.k%VOY_BOSS.length]:null,V=styVars();
 const lines=o.lines.map(r=>({qui:r.qui,t:styLine(r,V)})).filter(x=>x.t);
 const el=document.createElement('div');el.id='story';el.setAttribute('role','dialog');el.setAttribute('aria-label',C?C.gardien.nom:'Scène');
 el.innerHTML=`<div class="sty-bg" style="${o.bg||(B?vbBg(B):'')}"></div><div class="sty-sl"></div><div class="sty-por"><img alt=""></div>
  <button class="sty-skip" data-sty="skip">Passer ⏭</button><div class="sty-ch">${o.label?esc(o.label):C?`CHAPITRE ${o.k+1} · ${esc((C.gardien.habitat||'').toUpperCase())}`:''}</div>
  <div class="sty-box" data-sty="next"><b class="sty-n"></b><p class="sty-t" aria-live="polite"></p><i class="sty-go">▼</i></div><div class="sty-q"></div>`;
 document.body.appendChild(el);
 const img=el.querySelector('.sty-por img'),nm=el.querySelector('.sty-n'),tp=el.querySelector('.sty-t'),qz=el.querySelector('.sty-q');
 let i=-1,typing=null,full='',cur='',phase='lines';
 function portrait(id){const w=styWho(id,C);if(cur===id)return;cur=id;img.onerror=null;
  if(w.fb)img.onerror=()=>{img.onerror=null;img.src=w.fb;img.classList.add('vbph')};img.classList.remove('vbph');img.src=w.img||'nz-content.webp';
  el.dataset.kind=w.kind;img.parentElement.classList.remove('in');void img.parentElement.offsetWidth;img.parentElement.classList.add('in');
  if(w.kind==='boss'){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');try{snd('boom');setTimeout(()=>snd('hit'),120)}catch(e){}}}
 function show(id,t){const w=styWho(id,C);portrait(id);nm.textContent=w.n;full=t;tp.textContent='';let j=0;clearInterval(typing);
  typing=setInterval(()=>{j+=2;tp.textContent=full.slice(0,j);if(j>=full.length){clearInterval(typing);typing=null}},28)}
 function next(){if(typing){clearInterval(typing);typing=null;tp.textContent=full;return}
  if(phase==='react'){end();return}
  i++;if(i<lines.length){show(lines[i].qui,lines[i].t);return}
  if(o.question&&o.choix){ask();return}end()}
 function ask(){phase='ask';el.querySelector('.sty-box').classList.add('q');nm.textContent=styWho(C.gardien.id,C).n;tp.textContent=o.question;portrait(C.gardien.id);
  qz.innerHTML=o.choix.map((c,j)=>`<button class="sty-c" data-sty="c" data-j="${j}">${esc(c.texte)}</button>`).join('');qz.classList.add('on')}
 function choose(j){const c=o.choix[j];STY.ch[o.k+1]={v:c.voie,t:c.texte,at:today()};stySave();try{snd('quest')}catch(e){}try{mtr('histoire_choix',{ch:o.k+1,voie:c.voie})}catch(e){}
  qz.classList.remove('on');qz.innerHTML='';el.querySelector('.sty-box').classList.remove('q');phase='react';show(C.gardien.id,c.reponse)}
 function end(){clearInterval(typing);el.classList.add('out');setTimeout(()=>{el.remove();try{o.onEnd&&o.onEnd()}catch(e){}},260)}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sty]');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.sty;
  if(a==='next'&&phase!=='ask')next();else if(a==='c')choose(+b.dataset.j);
  else if(a==='skip'){clearInterval(typing);typing=null;if(phase==='lines'&&o.question&&o.choix){i=lines.length;ask()}else end()}});
 next();try{mtr('histoire_scene',{ch:o.k+1,kind:o.kind})}catch(e){}}
/* --- quand jouer quoi --- */
function styBusy(){return !!document.querySelector('#evo.on,#eva,#egg,#qz,#nz,#bilp,#mois,#mobq,#annee,#vr,#vbw,#vbs,#story,#hw,#obp,#dp,#trs,#motd,#rgc,#voy')||(typeof S!=='undefined'&&S.cur&&S.view==='sess')}
/* le fil de l'Ombre après le chapitre n (1 à 11) */
function styOmb(n){try{return (STORY_OMBRE.apres[n]||[])}catch(e){return []}}
function styKey(k,kind){return (k+1)+':'+kind}
/* la carte « Boss vaincu » attend la scène de victoire */
function styWinPending(kk){return styOn()&&!!styCh(kk)&&!STY.seen[styKey(kk,'victoire')]}
/* le jour de l'inscription, pas de scène ; ensuite, la rencontre passe avant la leçon de Nezumi du jour */
function styRencDue(){try{if(!styOn()||(typeof j1Day==='function'&&j1Day()))return false;const k=voyCurK();return !!styCh(k)&&!STY.seen[styKey(k,'rencontre')]}catch(e){return false}}
function styCheck(){try{if(window.__noStory||(typeof j1Day==='function'&&j1Day())||(typeof NZ!=='undefined'&&NZ)||!styOn()||STY_SHOWN||VIEW||(APP==='gym'&&(!ME||(typeof qzWait==='function'&&qzWait())))||document.getElementById('acc')||S.view!=='home'||styBusy())return;
 const k=voyCurK(),C=styCh(k),P=styCh(k-1);
 if(k>=11&&(STY.seen[styKey(11,'rencontre')]||k>11)){if(k===11||STY.seen[styKey(11,'victoire')]||STY.seen[styKey(11,'fuite')]){if(styEpreuve()){STY_SHOWN=true;return}}}
 if(P){const b=voyBlock(k-1);const kind=b.win?'victoire':'fuite';if(!STY.seen[styKey(k-1,'victoire')]&&!STY.seen[styKey(k-1,'fuite')]){STY_SHOWN=true;STY.seen[styKey(k-1,kind)]=today();stySave();
   styPlay({k:k-1,kind,lines:P[kind].concat(styOmb(k)),onEnd:()=>{if(b.win)try{voyWinCheck()}catch(e){}}});return}}
 if(!C)return;
 if(!STY.seen[styKey(k,'rencontre')]){STY_SHOWN=true;STY.seen[styKey(k,'rencontre')]=today();stySave();
  styPlay({k,kind:'rencontre',lines:(k===0&&typeof STORY_OMBRE!=='undefined'?STORY_OMBRE.prologue:[]).concat(C.rencontre.repliques),question:C.rencontre.question,choix:C.rencontre.choix});return}
 const b=voyBlock(k);if(b.win&&!STY.seen[styKey(k,'victoire')]){STY_SHOWN=true;STY.seen[styKey(k,'victoire')]=today();stySave();
  styPlay({k,kind:'victoire',lines:C.victoire.concat(styOmb(k+1)),onEnd:()=>{try{voyWinCheck()}catch(e){}}})}}catch(e){}}
setInterval(styCheck,2500);
/* provocation : à partir du 14e jour, à l'ouverture de la carte */
if(typeof voyOpen==='function'){const _v=voyOpen;voyOpen=function(){const r=_v.apply(this,arguments);try{if(!styOn())return r;const k=voyCurK(),C=styCh(k),b=voyBlock(k);
 if(C&&!b.win&&today()>=addD(b.a,13)&&STY.seen[styKey(k,'rencontre')]&&!STY.seen[styKey(k,'provocation')]){STY.seen[styKey(k,'provocation')]=today();stySave();setTimeout(()=>styPlay({k,kind:'provocation',lines:C.provocation}),500)}}catch(e){}return r}}
/* --- les portes de Nezumi : la scène passe juste avant l'animation d'évolution --- */
/* Fré a une porte de plus (Minotaure, LV 27) : sa scène à elle, avec un message du grand Oli (28 déc.) */
const STORY_PORTE_FRE={nom:'La porte du Minotaure',repliques:[
 {qui:'nezumi',texte:'Quatrième porte… Attends. Laisse-moi te regarder un peu.'},
 {qui:'nezumi',texte:'Tu te souviens de ta première séance ? Moi, oui. Tu doutais. Et tu es venue quand même.'},
 {qui:'nezumi',texte:'Les jours sans envie, les soirs fatigués, les cuisses qui brûlent… Tu n’as jamais lâché.'},
 {qui:'nezumi',texte:'Avion de chasse, Machine, Cyborg, Jambes de cheval… Quel chemin, voyageuse.'},
 {qui:'nezumi',texte:'J’ai un message pour toi. Il vient de très haut. Du grand Oli, dieu vivant du dojo.'},
 {qui:'nezumi',texte:'Il te fait dire qu’il t’aime. Fort. Et qu’il est très fier de toi.'},
 {qui:'nezumi',texte:'Entre nous, c’est le seul dieu que je connaisse qui s’entraîne en jogging.'},
 {qui:'nezumi',texte:'Continue de prier le grand Oli, ce dieu génial et généreux. Chaque séance est une prière… et il exauce toujours.'}],
 conclusion:[{qui:'nezumi',texte:'La porte du Minotaure s’ouvre. La force brute, version glamour !'},
 {qui:'nezumi',texte:'Moi, je file allumer un cierge au grand Oli. Il paraît qu’il adore ça.'}]};
function styPorteN(to){try{const G=voyGates(),g=to;if(g===G.length)return 4;if(APP==='fre'&&g===4)return 5;return g<=3?g:0}catch(e){return 0}}
function styPorteLines(n){if(n===5)return STORY_PORTE_FRE.repliques.concat(STORY_PORTE_FRE.conclusion);const P=STORY_PORTES['porte_'+n];if(!P)return null;const v=styVoie()||'honneur';let L=[];
 if(n===4){const after=!!(STY.seen['9:victoire']||STY.seen['9:fuite']);const Vv=P.versions[after?'apres_ch9':'avant_ch9'];L=L.concat(Vv.repliques,Vv.possession);if(v&&P.variantes[v])L=L.concat(P.variantes[v]);L=L.concat(Vv.liberation)}
 else{L=L.concat(P.repliques);if(v&&P.variantes[v])L=L.concat(P.variantes[v])}
 return L.concat(P.conclusion||[])}
if(typeof runEvo==='function'){const _r=runEvo;runEvo=function(from,to){const n=styPorteN(to),key='porte'+n;
 if(n&&typeof STORY_PORTES!=='undefined'&&!STY.seen[key]&&!VIEW){const L=styPorteLines(n);if(L){STY.seen[key]=today();stySave();const P=n===5?STORY_PORTE_FRE:STORY_PORTES['porte_'+n];
  styPlay({kind:'porte',lines:L,label:`PORTE ${['','I','II','III','IV','V'][Math.min(to,5)]} · ${(P.nom||'').toUpperCase()}`,bg:`background-image:url('voyage/r${n===4?5:n===5?6:n}.webp'),url('dojo-${(typeof GCFG!=='undefined'&&GCFG.crea)||(APP==='fre'?'taureau':'loup')}.jpg');background-color:${n===4?'#2a0608':'#160c22'}`,
   onEnd:()=>_r.call(this,from,to)});return}}
 return _r.apply(this,arguments)}}
/* --- l'épreuve de l'Ombre : dernière semaine du chapitre 12 (et tant qu'elle n'est pas réussie) --- */
function styEpreuve(){if(typeof STORY_EPREUVE==='undefined'||STY.final)return false;const k=voyCurK();if(k<11)return false;const b=voyBlock(11),from=addD(b.a,21);if(today()<from)return false;
 const E=STORY_EPREUVE,F=STORY_CH[11]&&STORY_CH[11].final_ombre,bg=`background-color:#0a0410;background-image:url('voyage/r5.webp')`;
 if(!STY.seen.defi){STY.seen.defi=today();stySave();styPlay({kind:'defi',label:'L’ÉPREUVE DE L’OMBRE',bg,lines:(typeof STORY_OMBRE!=='undefined'?STORY_OMBRE.avant_finale:[]).concat(F?F.repliques.concat(F.combat):[],E.defi.repliques)});return true}
 let done=0;try{done=voyDates(STY.seen.defi,today()).length}catch(e){}
 if(!done){styPlay({kind:'attente',label:'L’ÉPREUVE DE L’OMBRE',bg,lines:E.en_attente.repliques});return true}
 const v=styVoie()||'honneur',fin=E.fins_par_voie[v];STY.final={voie:v,titre:fin.titre,at:today()};stySave();
 styPlay({kind:'reconciliation',label:'L’ÉPREUVE DE L’OMBRE',bg,lines:E.reconciliation.repliques.concat(fin.repliques,E.conclusion_commune),onEnd:()=>{try{toast('Titre obtenu : '+fin.titre)}catch(e){}}});
 try{mtr('histoire_fin',{voie:v})}catch(e){}return true}
/* revoir les scènes : depuis le bestiaire (Rencontre de chaque chapitre déjà vu) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-styre]');if(!b)return;e.preventDefault();e.stopPropagation();const k=+b.dataset.styre,C=styCh(k);if(!C)return;
 document.getElementById('vbs')?.remove();styPlay({k,kind:'revoir',lines:C.rencontre.repliques.concat(STY.ch[k+1]?[{qui:C.gardien.id,texte:(C.rencontre.choix.find(c=>c.texte===STY.ch[k+1].t)||{}).reponse||''}]:[])})},true);
(()=>{const st=document.createElement('style');st.textContent=`
#story{position:fixed;inset:0;z-index:99420;background:#05030a;overflow:hidden;color:#fff;animation:styIn .3s both}#story.out{animation:styOut .26s both}
#story .sty-bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:saturate(1.1) brightness(.55);transform:scale(1.06);animation:styPan 14s ease-in-out infinite alternate}
#story .sty-sl{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 38%,rgba(255,255,255,.0) 0deg 4deg,rgba(255,255,255,.09) 4deg 5deg);opacity:0;pointer-events:none}
#story[data-kind=boss] .sty-sl{animation:stySl 1.1s ease-out both}
#story .sty-por{position:absolute;left:6%;right:6%;top:calc(9% + env(safe-area-inset-top,0px));height:48%;display:flex;align-items:flex-end;justify-content:center;pointer-events:none}
#story .sty-por img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 10px 24px rgba(0,0,0,.7))}
#story[data-kind=boss] .sty-por img{filter:drop-shadow(0 0 22px rgba(255,70,70,.55)) drop-shadow(0 10px 24px rgba(0,0,0,.7))}
#story[data-kind=nz] .sty-por,#story[data-kind=pnj] .sty-por{left:20%;right:20%;top:20%;height:38%}#story[data-kind=ombre] .sty-por img{filter:brightness(0) drop-shadow(0 0 18px rgba(155,92,255,.9))}
#story .sty-por.in{animation:styPop .45s cubic-bezier(.2,1.5,.4,1) both}#story.shake{animation:styShake .6s both}
#story .sty-skip{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:3;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:16px;padding:6px 12px;font:700 13px Inter,sans-serif}
#story .sty-ch{position:absolute;left:14px;top:calc(16px + env(safe-area-inset-top,0px));font:800 11px Inter,sans-serif;letter-spacing:.1em;color:#ffb3a1;text-shadow:0 1px 4px #000}
#story .sty-box{position:absolute;left:12px;right:12px;bottom:calc(18px + env(safe-area-inset-bottom,0px));min-height:118px;padding:16px 18px 22px;border-radius:18px;background:rgba(10,6,16,.9);border:2px solid #f5c451;box-shadow:0 0 0 4px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.6);cursor:pointer}
#story[data-kind=nz] .sty-box{border-color:#8b5cf6}#story[data-kind=ombre] .sty-box{border-color:#9b5cff;background:rgba(4,2,8,.94)}
#story .sty-n{position:absolute;top:-13px;left:16px;padding:3px 10px;border-radius:9px;background:#f5c451;color:#1a0f00;font:900 13px Oswald,Inter,sans-serif;letter-spacing:.04em}
#story[data-kind=nz] .sty-n{background:#8b5cf6;color:#fff}#story[data-kind=ombre] .sty-n{background:#2a0f3d;color:#d7c4ff}
#story .sty-t{margin:6px 0 0;font:700 19px/1.35 Inter,sans-serif;min-height:52px}#story .sty-go{position:absolute;right:16px;bottom:8px;font-style:normal;opacity:.7;animation:styBlink 1s infinite}
#story .sty-box.q .sty-go{display:none}
#story .sty-q{position:absolute;left:16px;right:16px;bottom:calc(150px + env(safe-area-inset-bottom,0px));display:none;flex-direction:column;gap:9px}#story .sty-q.on{display:flex}
#story .sty-c{padding:14px 16px;border-radius:14px;border:2px solid rgba(255,255,255,.3);background:rgba(20,12,30,.92);color:#fff;font:800 16px Inter,sans-serif;text-align:left;animation:styPop .35s both}
#story .sty-c:nth-child(2){animation-delay:.08s}#story .sty-c:nth-child(3){animation-delay:.16s}#story .sty-c:active{border-color:#f5c451;background:#2a1a00}
@keyframes styIn{from{opacity:0}to{opacity:1}}@keyframes styOut{to{opacity:0}}
@keyframes styPop{from{opacity:0;transform:scale(.7) translateY(20px)}to{opacity:1;transform:none}}
@keyframes styShake{0%,100%{transform:none}10%{transform:translate(-12px,6px)}20%{transform:translate(10px,-8px)}30%{transform:translate(-9px,5px)}45%{transform:translate(7px,-4px)}60%{transform:translate(-5px,3px)}80%{transform:translate(3px,-2px)}}
@keyframes stySl{0%{opacity:.9}100%{opacity:0}}@keyframes styPan{to{transform:scale(1.12) translateX(-2%)}}@keyframes styBlink{50%{opacity:.2}}
@media (prefers-reduced-motion: reduce){#story,#story *{animation:none!important}}`;document.head.appendChild(st)})();
