/* ---------- Gymonsters (version test) : joueur, l'Ombre, quêtes au choix ---------- */
const GN=(GCFG.name||'').trim()||'Toi';
/* le nom du joueur remplace le jeton ⟦J⟧ partout dans l'interface */
(()=>{const T='⟦J⟧',fix=n=>{if(n.nodeType===3){if(n.nodeValue.includes(T))n.nodeValue=n.nodeValue.split(T).join(GN)}else if(n.nodeType===1){if(n.tagName==='SCRIPT'||n.tagName==='STYLE')return;for(const a of ['title','aria-label','placeholder'])if(n.getAttribute&&n.getAttribute(a)&&n.getAttribute(a).includes(T))n.setAttribute(a,n.getAttribute(a).split(T).join(GN));n.childNodes.forEach(fix)}};
 const go=()=>{fix(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix)}}).observe(document.body,{subtree:true,childList:true,characterData:true});document.title=document.title.split(T).join(GN)};
 if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();
/* l'Ombre : un adversaire calé sur ta propre régularité, qui s'entraîne pendant la semaine */
const ghSeed=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ((h>>>0)%10000)/10000};
let GHK='';
function ombreSync(){
 const td=today(),hr=new Date().getHours(),done=doneLogs();const key=td+hr+'|'+done.length+'|'+JSON.stringify(S.quests).length+'|'+S.st.lvl;if(key===GHK)return;GHK=key;
 const per={};done.forEach(l=>{const w=wkStart(l.date);per[w]=(per[w]||0)+1});
 const qd=myQ(),days=Math.max(2,GCFG.days|0),logs=[],quests={};
 let ws=wkStart(S.cfg.start||td);const cur=wkStart(td);let i=0;
 while(ws<=cur&&i<60){
  const prev=[addD(ws,-7),addD(ws,-14)].filter(w=>w>=wkStart(S.cfg.start||td)).map(w=>per[w]||0);
  const st=S.cfg.start||td,from=st>ws?st:ws,span=Math.max(1,Math.round((new Date(addD(ws,6)+'T12:00')-new Date(from+'T12:00'))/864e5)+1);
  let n=prev.length?prev.reduce((a,b)=>a+b,0)/prev.length:Math.ceil(days*.6);
  n=Math.max(1,Math.min(days,Math.round(n*(.85+.3*ghSeed(ws))*span/7)));
  for(let k=0;k<n;k++){const dt=addD(from,Math.min(span-1,Math.floor((k+.5)*span/n)));if(dt<td||(dt===td&&hr>=19))logs.push({date:dt,n:'Séance de l’Ombre',cardio:ghSeed(dt+'c')<.65,b:0})}
  for(let k=0;k<7;k++){const dt=addD(ws,k);if(dt<st||dt>td||(dt===td&&hr<21))continue;
   let s=0,c=0;for(let j=1;j<=7;j++){const d2=addD(dt,-j);if(qd[d2]!=null){s+=qd[d2];c++}}const avg=c?s/c:2;
   quests[dt]=Math.max(1,Math.min(4,Math.round(avg+ghSeed(dt+'q')-.5)))}
  ws=addD(ws,7);i++}
 Object.assign(OPP,{name:'L’Ombre',lvl:S.st.lvl,crea:'Ombre de '+CREA[S.st.lvl],status:'Ton reflet',logs:logs.sort((a,b)=>a.date.localeCompare(b.date)),chk:[],quests,ch:{}})}
function duelWeek(ws){ombreSync();const ms=mySess();return {m:duelPts(ms,S.checkins,myQ(),ws,[]),o:duelPts(OPP.logs,[],OPP.quests,ws,[])}}
const ombreImg=lvl=>`<img src="${SPR_IMG[Math.max(0,Math.min(4,lvl|0))]}" alt="L’Ombre" style="width:100%;height:100%;object-fit:contain;filter:brightness(0) drop-shadow(0 0 8px rgba(155,92,255,.85))">`;
{const _dm=duelMine;duelMine=function(){const r=_dm();r.name=GN;r.anim=GCFG.crea;return r}}
/* quêtes : eau + pas, plus les 2 habitudes choisies */
const GQ={
 etire:{t:'Étire-toi 10 min',m:'quand tu veux dans la journée',b:1,ic:'🤸'},gain:{t:'Gainage : 3 min',m:'planche, en une ou plusieurs fois',b:1,ic:'🧱'},dehors:{t:'Sors 15 min dehors',m:'à la lumière du jour',b:1,ic:'🌤️'},
 escalier:{t:'Prends les escaliers',m:'zéro ascenseur aujourd’hui',b:1,ic:'🪜'},bouge:{t:'Lève-toi toutes les heures',m:'si tu passes la journée assis',b:1,ic:'🚶'},mobil:{t:'Mobilité au réveil : 5 min',m:'hanches, épaules, dos',b:1,ic:'🌀'},
 sommeil:{t:'7 h de sommeil'},coucher:{t:'Couché avant 23 h',m:'lumière éteinte',b:1,ic:'🌙'},lever:{t:'Lève-toi à heure fixe',m:'même heure qu’hier, à 30 min près',b:1,ic:'⏰'},
 ecran:{t:'Pas d’écran au lit',m:'téléphone posé 30 min avant de dormir',b:1,ic:'📵'},sieste:{t:'Une sieste de 20 min',m:'pas plus, pour rester en forme',b:1,ic:'😴'},cafe:{t:'Pas de café après 14 h',m:'thé, eau ou déca',b:1,ic:'☕'},
 vert:{t:'Un légume à chaque repas',m:'cru, cuit, en soupe : tout compte',b:1,ic:'🥦'},prot:{t:'Des protéines à chaque repas',m:'œufs, viande, poisson, laitages ou légumineuses',b:1,ic:'🍳'},fruit:{t:'Mange un fruit',m:'entier, pas en jus',b:1,ic:'🍎'},
 cuisine:{t:'Cuisine un repas maison',m:'au moins un repas fait maison',b:1,ic:'🍲'},petitdej:{t:'Petit-déj protéiné',m:'œufs, skyr, fromage blanc…',b:1,ic:'🥚'},sucre:{t:'Zéro sucrerie',m:'ni bonbons, ni gâteaux, ni viennoiseries',b:1,ic:'🍬'},
 soda:{t:'Zéro soda',m:'ni jus sucrés, ni boissons énergisantes',b:1,ic:'🥤'},grignot:{t:'Pas de grignotage',m:'rien entre les repas, sauf une collation prévue',b:1,ic:'🚫'},fastfood:{t:'Pas de fast-food',m:'même pas une petite frite',b:1,ic:'🍔'},
 cig:{t:'Moins de cigarettes qu’hier',m:'même une de moins, c’est gagné',b:1,ic:'🚬'},alcool:{t:'Zéro alcool',m:'eau, thé, café ou sans alcool',b:1,ic:'🍷'},ecranj:{t:'Moins d’écran que d’habitude',m:'sous ton temps d’écran habituel',b:1,ic:'📱'},
 reseaux:{t:'Réseaux sociaux : 30 min max',m:'TikTok, Insta, X : tout compte',b:1,ic:'📲'},
 lecture:{t:'Lis 10 pages',m:'un livre, pas un écran',b:1,ic:'📖'},medit:{t:'Médite 5 min',m:'assis, tu respires, c’est tout',b:1,ic:'🧘'},respir:{t:'Respiration : 3 min',m:'inspire 4 s, expire 6 s',b:1,ic:'🌬️'},
 journal:{t:'Écris 3 lignes de journal',m:'ce qui s’est passé, ce que tu ressens',b:1,ic:'📓'},gratitude:{t:'Note 3 bonnes choses',m:'de ta journée, même petites',b:1,ic:'✨'},proche:{t:'Appelle un proche',m:'un vocal compte aussi',b:1,ic:'📞'},range:{t:'Range 10 min',m:'ta chambre, ton bureau, ton sac',b:1,ic:'🧹'}};
/* le catalogue des habitudes, rangé par famille (quiz d'arrivée et choix du lundi) */
const GQFAM=[['Bouger',['etire','gain','dehors','escalier','bouge','mobil']],['Sommeil et récup',['sommeil','coucher','lever','ecran','sieste','cafe']],['Assiette',['vert','prot','fruit','cuisine','petitdej','sucre','soda','grignot','fastfood']],['Addictions et écrans',['cig','alcool','ecranj','reseaux']],['Mental',['lecture','medit','respir','journal','gratitude','proche','range']]];
let GQMAX=()=>2;const GQK=()=>(GCFG.quests||[]).filter(k=>GQ[k]).slice(0,GQMAX());
if((GCFG.lvl|0)<=1)STEPS.splice(0,3,6000,7000,8000);
function qDone(q,c){q=q||{};const o={pas:num(q.pas)>=STEPS[c.b-1],eau:num(q.eau)>=(S.cfg.eau||2.5)};for(const k of GQK())o[k]=k==='sommeil'?num(q.sommeil)>=7:!!q[k];return o}
const GQIMG={'etire':'etire','mobil':'etire','respir':'medit','medit':'medit','gain':'gain','escalier':'perso','gratitude':'perso','dehors':'dehors','bouge':'pas','sommeil':'sommeil','coucher':'sommeil','sieste':'sommeil','lever':'lever','ecran':'ecran','ecranj':'ecran','reseaux':'ecran','cafe':'cafe','vert':'vert','fastfood':'vert','fruit':'fruit','prot':'prot','cuisine':'cuisine','petitdej':'petitdej','sucre':'sucre','grignot':'sucre','soda':'eau','alcool':'eau','cig':'cig','lecture':'lecture','journal':'lecture','proche':'proche','range':'range'};
const gqArt=k=>(QIMG[k]||GQIMG[k])?`<img class="bgart qimg" src="${QIMG[k]||('q-'+GQIMG[k]+'.jpg?v=2')}" alt="" loading="lazy"><i class="qshade"></i>`:`<div class="bgart" style="background:radial-gradient(circle at 80% 40%,#3a2c66,#15121f 70%)"><span style="position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:64px;opacity:.9">${GQ[k].ic||'⭐'}</span></div>`;
function vQuests(c,q,qd){
 const tgt=STEPS[c.b-1],eau=S.cfg.eau||2.5;
 const card=(k,title,meta,ctl,on)=>`<div class="qcard${on?' done':''}">${gqArt(k)}<div class="in"><div><h3>${title}</h3><div class="qmeta">${meta}</div></div><button class="box${on?' on':''}" data-act="qchk" data-k="${k}" aria-label="Valider">${on?'✓':''}</button></div>${ctl?`<div class="qctl">${ctl}</div>`:''}</div>`;
 let h=card('eau',`${fr(eau)} L d’eau`,`Chaque jour · ${fr(num(q.eau)||0)}/${fr(eau)} L`,`<button data-act="qadd" data-k="eau" data-v="0.5">+0,5 L</button><button data-act="qadd" data-k="eau" data-v="0.25">+0,25 L</button><button data-act="qadd" data-k="eau" data-v="-0.25">−</button>`,qd.eau)
 +card('pas',`${tgt.toLocaleString('fr-FR')} pas`,`Chaque jour · ${(num(q.pas)||0).toLocaleString('fr-FR')}/${tgt.toLocaleString('fr-FR')}`,`<input inputmode="numeric" data-q="pas" value="${esc(q.pas||'')}" placeholder="Pas du jour" aria-label="Pas du jour">`,qd.pas);
 for(const k of GQK())h+=k==='sommeil'?card('sommeil','7 h de sommeil',`Chaque nuit · ${fr(num(q.sommeil)||0)}/7 h`,`<input inputmode="decimal" data-q="sommeil" value="${esc(q.sommeil||'')}" placeholder="Heures dormies" aria-label="Heures de sommeil">`,qd.sommeil):card(k,GQ[k].t,'Chaque jour · '+GQ[k].m,'',qd[k]);
 return h+`<p class="xs mut">Chaque quête validée rapporte 10 XP et des points de duel. Elles se remettent à zéro chaque jour.</p>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act=qchk]');if(!b)return;const k=b.dataset.k;if(!GQ[k]||!GQ[k].b)return;e.stopPropagation();e.preventDefault();
 const on=!!(S.quests[today()]||{})[k];await saveQuest(k,!on);if(!on)toast('Quête validée : +10 XP');rerender()},true);
{const _sy=sync;sync=async function(){const r=await _sy.apply(this,arguments);window.GSYNCED=1;return r}}
/* config enregistrée dans le compte : même programme sur tous ses appareils */
(()=>{let n=0;const go=()=>{n++;try{if(ME&&S.mode==='cloud'&&!VIEW&&window.GSYNCED){const L=lload(),c=L.state&&L.state.gymcfg;
  if(c&&!localStorage.getItem('gym_cfg')){localStorage.setItem('gym_cfg',JSON.stringify(c));location.reload();return}
  /* quiz refait avant de se connecter sur un nouvel appareil : on garde le programme déjà enregistré dans le compte */
  if(c&&localStorage.getItem('gz_anon')&&c.at!==GCFG.at){localStorage.removeItem('gz_anon');localStorage.setItem('gym_cfg',JSON.stringify(c));location.reload();return}
  try{localStorage.removeItem('gz_anon')}catch(e){}
  if(localStorage.getItem('gym_cfg')&&(!c||c.at!==GCFG.at)){put('state','gymcfg',GCFG);return}
  if(c)return}}catch(e){}if(n<200)setTimeout(go,1500)};setTimeout(go,2000)})();
/* le pseudo du quiz devient le nom affiché dans la ligue */
(()=>{let n=0;const go=async()=>{n++;try{if(ME&&SB&&!VIEW&&GCFG.name){const m=(window.MEMBERS||[]).find(x=>x.user_id===ME);if(m&&m.name!==GN0){await SB.from('members').update({name:GN0}).eq('user_id',ME);m.name=GN0}return}}catch(e){}if(n<200)setTimeout(go,1500)};setTimeout(go,2500)})();
/* la semaine de l'inscription ne compte pas dans l'historique du duel si elle a commencé après le lundi (semaine incomplète) */
{const _h=duelHist;duelHist=function(){const st=S.cfg.start;if(!st)return _h.apply(this,arguments);const w=wkStart(st),f=w===st?w:addD(w,7);return _h.apply(this,arguments).filter(([ws])=>ws>=f)}}
/* écran de chargement (Nezumi en méditation) : il disparaît dès que les données sont là, et on mémorise la forme de la créature pour la prochaine ouverture */
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S.mode&&S.mode!=='pending'&&S.mode!=='loading'&&window.ldHide)ldHide();
 const lv=Math.max(0,Math.min(4,(S.st&&S.st.lvl)|0));localStorage.setItem('gym_form',lv);localStorage.setItem('gym_fname',CREA[lv]||'');
 const ds=(S.logs||[]).filter(l=>l.status==='done').map(l=>l.date).sort();if(ds.length)localStorage.setItem('gym_last',ds[ds.length-1])}catch(e){}return x}}
{const _l=loginView;loginView=function(){try{window.ldHide&&ldHide()}catch(e){}return _l.apply(this,arguments)}}
/* progression sans charge : message clair, et lest pour le street workout */
{const _d=dpSugg;dpSugg=function(sl,key,pr,excl){const r=_d.apply(this,arguments);try{
 if(r&&r.up&&num(r.kg)===r.up&&(GPROG[GCFG.prog]||{}).bw)r.tag=`Ajoute ${fr(r.up)} kg de lest (ceinture, gilet ou sac à dos) : tu as tout réussi la dernière fois`;
 else if(r&&/^\+0 kg/.test(r.tag||'')){r.tag='Tout réussi la dernière fois : vise 2 reps de plus, ou passe à la version plus dure dans le menu';r.kg=0;delete r.up;r.rep=1}}catch(e){}return r}}
/* saisie en un toucher (suivi simple) : un bouton « Fait » par série, objectif déjà affiché ; « Saisir le détail » rouvre kg / reps / marge */
const G1=()=>GCFG.suivi==='simple'&&S.cur&&!S.cur.det;
(()=>{const st=document.createElement('style');st.textContent=`.wrap.g1 .sets .row{grid-template-columns:22px minmax(0,1fr) auto}.wrap.g1 .sets .row input,.wrap.g1 .sets .row select,.wrap.g1 .sets .row.head span:nth-child(n+3){display:none}
.b1{min-width:86px;min-height:44px;border-radius:12px;border:1px solid var(--line,#333);background:transparent;color:inherit;font:700 15px/1 inherit;padding:0 12px;cursor:pointer}.b1.on{background:var(--acc,#2f7bff);border-color:var(--acc,#2f7bff);color:#fff}.wrap:not(.g1) .b1{display:none}
.g1lnk{background:none;border:0;color:inherit;opacity:.7;text-decoration:underline;font:inherit;font-size:13px;padding:6px 0;cursor:pointer}`;document.head.appendChild(st)})();
{const _v=vSess;vSess=function(){let h=_v.apply(this,arguments);try{if(GCFG.suivi!=='simple'||!S.cur)return h;const cur=S.cur;
 if(cur.det){return h.replace('<p class="sm mut" style="margin:0 0 10px">',`<p class="sm mut" style="margin:0 0 10px"><button class="g1lnk" data-act="g1det">Revenir au mode « Fait » en un toucher</button><br>`)}
 h=h.replace('<div class="wrap">','<div class="wrap g1">').replace(/<p class="sm mut" style="margin:0 0 10px">À gauche[^<]*<\/p>/,`<p class="sm mut" style="margin:0 0 10px">Fais la série prévue, puis appuie sur <b>Fait</b>. C’est tout. <button class="g1lnk" data-act="g1det">Saisir le détail (kg, reps)</button></p>`);
 h=h.replace(/<select aria-label="reps encore possibles" data-f="enc" data-k="([^"]+)" data-i="(\d+)">/g,(m,k,i)=>{const s=((cur.ex[k]||{}).sets||[])[+i];const ok=s&&num(s.reps)!=='';return `<button class="b1${ok?' on':''}" data-act="set1" data-k="${k}" data-i="${i}" aria-pressed="${ok}">${ok?'Fait ✓':'Fait'}</button>`+m})}catch(e){}return h}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=set1],[data-act=g1det]');if(!b||!S.cur||S.view!=='sess')return;ev.stopPropagation();const cur=S.cur;
 if(b.dataset.act==='g1det'){cur.det=cur.det?0:1;rerender();save();return}
 const key=b.dataset.k,i=+b.dataset.i,s=((cur.ex[key]||{}).sets||[])[i];if(!s)return;
 if(num(s.reps)!==''){s.reps='';s.kg='';s.enc='';s.rpe=''}
 else{const lo=num(String(s.tr).split('-')[0]);s.reps=lo===''?'':lo;s.kg=s.tkg!==''?s.tkg:'';s.enc='2';s.rpe=8;if(!cur.tf)cur.tf=Date.now();
  const sl=P[cur.day].ex.find(x=>(x.slot||x.id)===cur.ex[key].slot);if(sl&&sl.rest)try{tStart(sl.rest)}catch(e){}}
 try{if(i===0&&s.k==='top')refreshBO(key)}catch(e){}rerender();save()},true);
