/* 26 déc. : la carte du voyage + les boss de fin de bloc (Gymonsters, appli d'Oli, appli de Fré).
   - Le chemin : un point par étape. Gymonsters = niveaux (LV 1 → 40). Oli et Fré = séances terminées (leurs évolutions en dépendent).
   - Les portes : Maître Nezumi garde chaque évolution (Gymonsters LV 6/12/19/27 ; Oli/Fré = séances de chaque statut).
     À la dernière porte, Nezumi est possédé par l'Ombre. Porte atteinte + conditions remplies → on la touche pour évoluer.
   - Les boss : un par bloc de 28 jours depuis le début (S.cfg.start). Battu avec 2/3 des séances prévues du bloc (75 % jusqu'au 27 déc. ; simulation : trop dur pour débutants et reprises)
     (objectif de la semaine × 4, jours de pause retirés, arrondi en dessous). Raté = rien de perdu, le chapitre suivant arrive.
   Aucun point, aucune XP, rien du duel ne change : tout est calculé à partir des séances déjà enregistrées. */
const VOY_SP=96;
const VOY_REGS=[
 {n:'La Vallée des Bambous',d:'Tout commence ici. Chaque séance te fait avancer d’un pas.',c1:'#1d3b2a',c2:'#0e1f17'},
 {n:'La Forêt des Brumes',d:'Le brouillard se lève à force de régularité.',c1:'#1f3540',c2:'#0d1a22'},
 {n:'Les Pics Gelés',d:'Le froid ne fait pas peur à ceux qui reviennent.',c1:'#2a3550',c2:'#121a2c'},
 {n:'La Cité Néon',d:'Ta créature devient machine. Toi, tu deviens régulier.',c1:'#2b1d47',c2:'#130b24'},
 {n:'L’Arène de Cuivre',d:'Ici, on ne recule plus.',c1:'#47311a',c2:'#1f1408'},
 {n:'Le Volcan de l’Ombre',d:'Le sommet du dojo t’attend tout en haut.',c1:'#47161a',c2:'#1d0709'}];
/* boss : nom, habitat, lignée dont le décor et la forme finale servent d'images provisoires */
const VOY_BOSS=[
 {id:'titan',n:'Le Titan de la Jungle',h:'Jungle',l:'chimpanze'},
 {id:'kraken',n:'Le Kraken des Abysses',h:'Océan',l:'requin'},
 {id:'yeti',n:'Le Yéti des Pics',h:'Montagnes enneigées',l:'loup'},
 {id:'golem',n:'Le Golem de Lave',h:'Volcan',l:'gorille'},
 {id:'tengu',n:'Le Tengu des Cimes',h:'Falaises',l:'aigle'},
 {id:'reine',n:'La Reine-Araignée',h:'Cavernes',l:'araignee'},
 {id:'hydre',n:'L’Hydre des Marais',h:'Marais',l:'serpent'},
 {id:'airain',n:'Le Taureau d’Airain',h:'Arène antique',l:'taureau'},
 {id:'nekomata',n:'La Nekomata des Ruines',h:'Temple en ruines',l:'panthere'},
 {id:'behemoth',n:'Le Béhémoth des Dunes',h:'Désert',l:'kangourou'},
 {id:'lievre',n:'Le Lièvre de Jade',h:'Montagne de la Lune',l:'lapin'},
 {id:'kodama',n:'Le Kodama Millénaire',h:'Forêt ancienne',l:'paresseux'}];
/* récompense d'un boss vaincu : son fragment du Premier Souffle (à collectionner, sans XP ni points) */
const VOY_FRAG={titan:'Fragment de l’Éveil',kraken:'Fragment de la Mémoire',yeti:'Fragment de la Constance',golem:'Fragment de la Transformation',tengu:'Fragment de la Liberté',reine:'Fragment du Souvenir',hydre:'Fragment de la Vérité',airain:'Fragment de la Force',nekomata:'Fragment du Secret',behemoth:'Fragment de l’Héritage',lievre:'Fragment du Reflet',kodama:'Fragment de l’Équilibre'};
function vbFrag(B,cls){return `<img class="${cls||'vbfi'}" src="voyage/frag/${B.id}.webp" alt="${esc(VOY_FRAG[B.id]||'')}" onerror="this.onerror=null;this.replaceWith(Object.assign(document.createElement('i'),{className:'vbfx'}))">`}
function voyFrags(){const cur=voyCurK(),w=[];for(let k=0;k<Math.min(cur+1,12);k++){try{if(voyBlock(k).win)w.push(VOY_BOSS[k].id)}catch(e){}}return w}
function voyOn(){return typeof APP!=='undefined'&&['gym','oli','fre'].includes(APP)&&typeof S!=='undefined'}
const VOY_GYM=()=>(APP==='gym'&&typeof GR_LV!=='undefined')||(typeof basOn==='function'&&basOn());
/* --- progression : métrique, portes, sommet --- */
function voyM(){try{return VOY_GYM()?lvlAt(xpCalc().all):(stats().s|0)}catch(e){return VOY_GYM()?1:0}}
function voyGates(){if(typeof basOn==='function'&&basOn())return BASC[APP].lv.slice(1);if(VOY_GYM())return GR_LV.slice(1);return STATUS.slice(1).map(s=>s.s|0)}
function voyFirst(){return VOY_GYM()?1:0}
function voyTop(){const g=voyGates(),last=g[g.length-1];return VOY_GYM()?Math.max(40,last+13):last+14}
function voyUnit(n){return VOY_GYM()?'LV '+n:n+(n>1?' séances':' séance')}
function voyRegs(){const n=voyGates().length+1;return n>=6?VOY_REGS.slice(0,6):VOY_REGS.slice(0,n-1).concat([VOY_REGS[5]])}
/* --- boss de bloc --- */
/* les joueurs arrivés avant les boss (Oli, Fré, testeurs) commencent tous au chapitre 1 le lundi 28 déc. : pas de boss « raté » rétroactif */
const VOY_LAUNCH='2026-12-28';
function voyStart(){let st='';try{st=(S.cfg&&S.cfg.start)||doneLogs().map(l=>l.date).sort()[0]||today()}catch(e){st=today()}return st<VOY_LAUNCH?VOY_LAUNCH:st}
function voyO(){try{if(VOY_GYM()&&typeof grO==='function')return grO();return Math.max(2,Math.min(7,Object.values(P).filter(d=>!d.opt).length||3))}catch(e){return 3}}
function voyDates(a,b){const out=[];try{if(VOY_GYM()&&typeof grCounted==='function'){const c=grCounted();for(const l of doneLogs())if(c.has(l.id)&&l.date>=a&&l.date<=b)out.push(l.date);
  for(const x of (typeof ACTS==='function'?ACTS():[]))if(c.has(x.id)&&x.date>=a&&x.date<=b)out.push(x.date);return out}
 for(const l of doneLogs())if(l.date>=a&&l.date<=b)out.push(l.date);for(const x of (typeof ACTS==='function'?ACTS():[]))if((x.min|0)>=30&&x.date>=a&&x.date<=b)out.push(x.date)}catch(e){}
 const per={};return out.sort().filter(d=>(per[d]=(per[d]||0)+1)<=2)}
function voyPause(a,b){try{if(typeof pzDays!=='function')return 0;return Math.max(0,pzDays(b)-pzDays(a))}catch(e){return 0}}
function voyBlock(k){const st=voyStart(),a=addD(st,28*k),b=addD(a,27),td=today(),O=voyO(),pz=voyPause(a,b<td?b:td);
 const need=Math.max(1,Math.floor(2/3*O*Math.max(0,28-pz)/7+1e-9)),done=voyDates(a,b).length,B=VOY_BOSS[k%VOY_BOSS.length];
 const left=Math.max(0,Math.round((new Date(b+'T12:00')-new Date(td+'T12:00'))/864e5)+1);
 return {k,a,b,need,done,B,win:done>=need,over:td>b,left}}
function voyCurK(){const st=voyStart();return Math.max(0,Math.floor((new Date(today()+'T12:00')-new Date(st+'T12:00'))/864e5/28))}
function vbImg(B,cls){return `<img class="${cls||''}" src="voyage/boss/${B.id}.webp" onerror="this.onerror=null;this.src='creatures/${B.l}4.png';this.classList.add('vbph')" alt="${esc(B.n)}">`}
function vbBg(B){return `background-image:url('voyage/boss/${B.id}-bg.webp'),url('dojo-${B.l}.jpg')`}
function vbDate(d){try{return typeof fmtD==='function'?fmtD(d):d}catch(e){return d}}
/* --- carte de l'accueil --- */
const VOY_NZ=[null,'nz-montre.webp','nz-pense.webp','nz-content.webp','nz-medit.webp','nz-medit-evil.webp'];
function voyCard(){const M=voyM(),f=(S.st&&S.st.lvl)|0,G=voyGates(),nx=G[f],RG=voyRegs(),R=RG[Math.min(f,RG.length-1)];
 const from=f?G[f-1]:voyFirst(),goal=nx||voyTop(),p=Math.max(0,Math.min(100,Math.round((M-from)/Math.max(1,goal-from)*100)));
 const ready=nx!=null&&M>=nx&&typeof eligible==='function'&&eligible(),last=nx===G[G.length-1];
 const bk=voyBlock(voyCurK());
 return `<button class="card voyc" data-act="voyopen" aria-label="Ouvrir la carte du voyage"><span class="voyi">🗺</span><span class="voyt"><b>${esc(R.n)}</b>
  <small>${ready?(last?'Nezumi, possédé par l’Ombre, t’attend : évolue !':'Maître Nezumi t’attend à la porte : évolue !'):nx!=null?`${VOY_GYM()?'LV '+M:M+' séances'} · prochaine porte : ${voyUnit(nx)}`:'Forme finale atteinte : direction le sommet'}</small>
  <i class="voyb"><i style="width:${p}%"></i></i>
  <small class="voyk">${bk.win?'⚔️ '+esc(bk.B.n)+' vaincu !':`⚔️ Boss : ${esc(bk.B.n)} · ${bk.done}/${bk.need} séances · ${bk.left} j`}</small></span><span class="voyg">›</span></button>`}
/* --- la carte --- */
function voyOpen(){if(!voyOn())return;document.getElementById('voy')?.remove();
 const M=voyM(),f=(S.st&&S.st.lvl)|0,G=voyGates(),F=voyFirst(),top=Math.max(voyTop(),M+2),W=Math.min(innerWidth,520),N=top-F+1,H=N*VOY_SP+260,RG=voyRegs();
 const yOf=i=>H-140-(i-F)*VOY_SP,xOf=i=>W/2+Math.sin(i*.72)*W*.27;
 const bounds=[F,...G,top+1];let reg='';
 for(let r=0;r<RG.length;r++){const yA=r?yOf(bounds[r])+VOY_SP/2:H,yB=r<RG.length-1?yOf(bounds[r+1])+VOY_SP/2:0,R=RG[r];
  let best=bounds[r]+1,bv=-1;for(let i=bounds[r]+1;i<Math.min(bounds[r+1],top+1);i++){const v=Math.abs(Math.sin(i*.72));if(v>bv&&i!==M){bv=v;best=i}}
  const lab={y:yOf(best),right:Math.sin(best*.72)<0};
  reg+=`<div class="voyr" style="top:${yB}px;height:${yA-yB}px;background:linear-gradient(180deg,${R.c2},${R.c1} 50%,${R.c2})"><div class="voyri" style="background-image:url('voyage/r${[1,2,3,4,6,5][VOY_REGS.indexOf(R)]}.webp')"></div>
   <div class="voyrl" style="top:${lab.y-yB-40}px;${lab.right?'right':'left'}:3%"><b>${esc(R.n)}</b><small>${esc(R.d)}</small></div></div>`}
 let d='',dd='';for(let i=F;i<=top;i++){const s=(i===F?'M':'L')+xOf(i).toFixed(1)+' '+yOf(i).toFixed(1);d+=s;if(i<=M)dd+=s}
 const svg=`<svg class="voyp" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 16"/>
  <path d="${dd}" fill="none" stroke="#f5c451" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 6px rgba(245,196,81,.7))"/></svg>`;
 let nodes='';const el1=typeof eligible==='function'&&eligible();
 for(let i=F;i<=top;i++){const x=xOf(i),y=yOf(i),g=G.indexOf(i)+1;
  if(g>0){const beaten=f>=g,here=M>=i&&!beaten,go=here&&f===g-1&&el1,evil=g===G.length;
   nodes+=`<button class="voyg2 ${beaten?'ok':go?'go':here?'wait':'lock'}${evil?' evil':''}" style="left:${x}px;top:${y}px" data-voyg="${g}" data-lv="${i}">
    <span class="voyo">${beaten?`<img src="${SPR_IMG[Math.min(g,SPR_IMG.length-1)]}" alt="">`:`<img src="voyage/nz${evil?5:g}.webp" onerror="this.onerror=null;this.src='${evil?VOY_NZ[5]:VOY_NZ[Math.min(4,g)]}'" alt="${evil?'Nezumi possédé par l’Ombre':'Maître Nezumi'}">`}</span><em>${beaten?'Porte franchie':go?'Évolue !':here?'Presque !':voyUnit(i)}</em></button>`}
  else if(i===top&&M<top)nodes+=`<div class="voyn top" style="left:${x}px;top:${y}px">🏆<em>Sommet</em></div>`;
  else nodes+=`<div class="voyn ${i<M?'ok':i===M?'cur':''}" style="left:${x}px;top:${y}px">${i}</div>`}
 const me=`<div class="voyme" style="left:${xOf(M)}px;top:${yOf(M)-58}px"><img src="${SPR_IMG[Math.max(0,Math.min(SPR_IMG.length-1,f))]}" alt="Ta créature"></div>`;
 const bk=voyBlock(voyCurK());
 const boss=`<button class="vbc${bk.win?' win':''}" data-voyb="1" style="${vbBg(bk.B)}"><span class="vbi">${vbImg(bk.B)}</span><span class="vbt"><small>CHAPITRE ${bk.k+1} · ${esc(bk.B.h.toUpperCase())}</small><b>${esc(bk.B.n)}</b>
  <span>${bk.win?'Vaincu ! Le prochain boss arrive dans '+bk.left+' j':`${bk.done}/${bk.need} séances pour le battre · reste ${bk.left} j`}</span><i class="voyb"><i style="width:${Math.min(100,Math.round(bk.done/bk.need*100))}%"></i></i></span></button>`;
 let sub='';if(VOY_GYM()){try{const xp=xpCalc().all;sub=`LV ${M} · encore ${Math.max(0,xpFor(M+1)-xp)} XP pour le LV ${M+1}`}catch(e){}}else{const nx=G[f];sub=nx!=null?`${M} séances · prochaine porte à ${nx}`:`${M} séances`}
 const el=document.createElement('div');el.id='voy';el.setAttribute('role','dialog');el.setAttribute('aria-label','Carte du voyage');
 el.innerHTML=`${boss}<div class="voys"><div class="voym" style="width:${W}px;height:${H}px">${reg}${svg}${nodes}${me}</div></div>
  <div class="voyh"><b>Carte du voyage</b><small>${esc(sub)}</small><button class="mini" data-voy="close" aria-label="Fermer">✕</button></div>`;
 document.body.appendChild(el);
 const sc=el.querySelector('.voys');requestAnimationFrame(()=>{sc.scrollTop=Math.max(0,yOf(M)-sc.clientHeight*.55)});
 try{snd('xp')}catch(e){}try{mtr('voyage_ouvert',{m:M})}catch(e){}}
/* --- bestiaire : les boss croisés, en cours et les 2 prochains (cachés) --- */
function voyBest(){document.getElementById('vbs')?.remove();const cur=voyCurK();let h='';
 for(let k=0;k<=cur+2;k++){const b=voyBlock(k),B=b.B,st=k>cur?'avenir':b.win?'win':k<cur?'fui':'cur';
  h+=`<div class="vbr ${st}"><span class="vbi">${st==='avenir'?'<span class="vbq">?</span>':vbImg(B)}</span><span><small>Chapitre ${k+1} · dès le ${esc(vbDate(b.a))}</small><b>${st==='avenir'?'Boss inconnu':esc(B.n)}</b>
   <em>${st==='win'?`Vaincu · ${b.done}/${b.need} séances · ${esc(VOY_FRAG[B.id]||'')}`:st==='fui'?`S’est échappé (${b.done}/${b.need}). Rien de perdu.`:st==='cur'?`En cours · ${b.done}/${b.need} séances · reste ${b.left} j`:'Se révèle au début de son chapitre'}</em>${(()=>{try{const c=STY.ch[k+1];const seen=STY.seen[(k+1)+':rencontre'];return (c?`<em class="vbch">Ta réponse : « ${esc(c.t)} »</em>`:'')+(seen&&st!=='avenir'?`<button class="mini vbre" data-styre="${k}">▶ Revoir la rencontre</button>`:'')}catch(e){return ''}})()}</span></div>`}
 const el=document.createElement('div');el.id='vbs';el.setAttribute('role','dialog');el.setAttribute('aria-label','Bestiaire');
 el.innerHTML=`<div class="hwbox"><h2 style="margin:0 0 4px">⚔️ Bestiaire</h2><p class="sm mut" style="margin:0 0 10px">Un boss tous les 28 jours. Pour le battre : les deux tiers de tes séances prévues sur son chapitre (${voyBlock(cur).need} pour celui-ci, jours de pause retirés). Raté ? Rien de perdu.</p>${(()=>{const F=voyFrags();return `<div class="vbfr"><small>Fragments du Souffle · ${F.length}/12</small><div>${VOY_BOSS.map(B=>F.includes(B.id)?vbFrag(B):'<i class="vbfx off"></i>').join('')}</div></div>`})()}${h}
  <button class="btn ghost full" style="margin-top:10px" data-vbs="close">Fermer</button></div>`;document.body.appendChild(el)}
/* --- boss vaincu : la fête, une fois par chapitre --- */
function voyWinCheck(){try{if(!voyOn()||VIEW||S.view!=='home'||(APP==='gym'&&!ME))return;if(document.querySelector('#evo.on,#eva,#egg,#qz,#nz,#bilp,#vr,#voy,#vbw,#vbs,#mois,#mobq'))return;
 if(document.getElementById('story'))return;const k=voyCurK();for(const kk of [k,k-1]){if(kk<0)continue;const b=voyBlock(kk);if(!b.win)continue;if(typeof styWinPending==='function'&&styWinPending(kk))continue;const key=LK+'_boss'+kk;if(localStorage.getItem(key))continue;localStorage.setItem(key,'1');
  const el=document.createElement('div');el.id='vbw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Boss vaincu');
  el.innerHTML=`<div class="vbwb" style="${vbBg(b.B)}"><div class="vbwi">${vbImg(b.B)}</div><div class="vbwt"><small>CHAPITRE ${kk+1}</small><b>BOSS VAINCU !</b><span>${esc(b.B.n)}</span><div class="vbwf">${vbFrag(b.B,'vbwfi')}<div><small>TU OBTIENS</small><b>${esc(VOY_FRAG[b.B.id]||'Un fragment du Souffle')}</b><em>Un morceau du Premier Souffle. L’Ombre ne l’aura pas.</em></div></div><p>${b.done} séances sur ce chapitre. Ta régularité l’a mis à genoux.</p>
   <button class="btn gold full" data-vbw="ok">Continuer</button></div></div>`;document.body.appendChild(el);try{snd('victory');setTimeout(()=>snd('trophy'),500)}catch(e){}try{mtr('boss_vaincu',{k:kk,id:b.B.id})}catch(e){}return}}catch(e){}}
setInterval(voyWinCheck,3000);
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('[data-act=voyopen]')){e.preventDefault();e.stopPropagation();document.getElementById('rgm')?.remove();voyOpen();return}
 if(t.closest('[data-voy=close]')){e.preventDefault();document.getElementById('voy')?.remove();return}
 if(t.closest('[data-voyb]')){e.preventDefault();e.stopPropagation();voyBest();return}
 if(t.closest('[data-vbs=close]')){e.preventDefault();document.getElementById('vbs')?.remove();return}
 if(t.closest('[data-vbw=ok]')){e.preventDefault();document.getElementById('vbw')?.remove();return}
 const g=t.closest('[data-voyg]');if(!g)return;e.preventDefault();e.stopPropagation();const evil=g.classList.contains('evil'),who=evil?'Nezumi, possédé par l’Ombre,':'Maître Nezumi';
 if(g.classList.contains('go')){document.getElementById('voy')?.remove();
  /* même chemin que le bouton « Je suis prêt : évoluer » de l'accueil */
  const b=document.createElement('button');b.dataset.act='stup';b.style.display='none';document.getElementById('app').appendChild(b);b.click();b.remove();return}
 if(g.classList.contains('ok')){toast(evil?'Porte franchie : tu as libéré Maître Nezumi de l’Ombre.':'Porte franchie : Maître Nezumi t’a laissé passer.');return}
 const gi=+g.dataset.voyg;let miss='';try{miss=reqs(gi).filter(r=>r.v<r.t-1e-9).map(r=>`${r.l} ${r.txt}`).join(' · ')}catch(e){}
 if(g.classList.contains('wait')){toast((S.st.lvl|0)<gi-1?`${who} attend que tu franchisses d’abord la porte précédente.`:`${who} t’attend. Il te manque encore : ${miss}.`);return}
 toast(`${who} garde cette porte.${miss?' Il te faut : '+miss+'.':''}`)},true);
if(voyOn()){
 {const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S.view==='home'&&!VIEW&&(ME||APP!=='gym')){const w=document.querySelector('#app .wrap');if(w&&!w.querySelector('.voyc')){const p=w.querySelector('.panel');(p||w.firstElementChild)?.insertAdjacentHTML(p?'afterend':'beforebegin',voyCard())}}}catch(e){}return x}}
 if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-act=carteopen]')||document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-act=voyopen]'))a.insertAdjacentHTML('beforebegin','<button class="rgmi" data-act="voyopen"><span>🗺</span><div>Carte du voyage<small>Ta route, les portes de Nezumi et les boss</small></div></button>')}catch(e){}}}
}
(()=>{const st=document.createElement('style');st.textContent=`
.voyc{display:flex!important;align-items:center;gap:12px;width:100%;text-align:left;cursor:pointer;color:inherit;border:1px solid rgba(245,196,81,.35)!important;background:linear-gradient(120deg,rgba(245,196,81,.10),rgba(139,92,246,.10))!important}
.voyc .voyi{font-size:28px}.voyc .voyt{flex:1;min-width:0}.voyc .voyt b{display:block;font-size:15px}.voyc .voyt small{display:block;font-size:12px;opacity:.8;margin-top:2px}.voyc .voyk{opacity:.95!important;color:#ffb3a1;margin-top:6px!important}
.voyb{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:7px;overflow:hidden}.voyb i{display:block;height:100%;background:linear-gradient(90deg,#f5c451,#ff8a3d);border-radius:3px}.voyc .voyg{font-size:26px;opacity:.6}
#voy{position:fixed;inset:0;z-index:99200;background:#06050a;display:flex;flex-direction:column}
#voy .voys{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#voy .voym{position:relative;margin:0 auto;overflow:hidden}
#voy .voyr{position:absolute;left:0;right:0;overflow:hidden}
#voy .voyri{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.92;-webkit-mask-image:linear-gradient(180deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(180deg,transparent,#000 8%,#000 92%,transparent)}
#voy .voyrl{position:absolute;width:47%;text-align:center;padding:9px 10px;border-radius:14px;background:rgba(5,4,10,.62);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
#voy .voyrl b{display:block;font:900 17px/1.1 Oswald,Inter,sans-serif;color:#f5c451;letter-spacing:.03em}#voy .voyrl small{display:block;font-size:12px;opacity:.85;margin-top:3px}
#voy .voyp{position:absolute;left:0;top:0;pointer-events:none}
#voy .voyn{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 12px Inter,sans-serif;background:#1b1724;border:2px solid rgba(255,255,255,.25);color:rgba(255,255,255,.6)}
#voy .voyn.ok{background:#f5c451;border-color:#fff3c4;color:#2a1a00}#voy .voyn.cur{background:#fff;color:#000;box-shadow:0 0 0 6px rgba(245,196,81,.35)}
#voy .voyn.top{width:54px;height:54px;margin:-27px 0 0 -27px;font-size:26px;background:#2a1a00;border-color:#f5c451}#voy .voyn em{position:absolute;top:100%;margin-top:4px;font:800 11px Inter;color:#f5c451;font-style:normal;white-space:nowrap}
#voy .voyg2{position:absolute;width:86px;height:96px;margin:-56px 0 0 -43px;border:0;background:none;padding:0;cursor:pointer}
#voy .voyg2 .voyo{display:block;width:86px;height:86px;border-radius:50%;overflow:hidden;background:radial-gradient(circle,#2a0f3d,#0b0512);border:3px solid #8b5cf6;box-shadow:0 0 18px rgba(139,92,246,.6)}
#voy .voyg2 .voyo img{width:100%;height:100%;object-fit:contain}
#voy .voyg2 em{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:9px;background:#0b0512;border:1px solid #8b5cf6;font:800 11px Inter;font-style:normal;color:#e9ddff;white-space:nowrap}
#voy .voyg2.ok .voyo{border-color:#f5c451;box-shadow:0 0 14px rgba(245,196,81,.55)}#voy .voyg2.ok em{border-color:#f5c451;color:#f5c451}
#voy .voyg2.go .voyo{animation:voyPulse 1.1s ease-in-out infinite;border-color:#ff4d6d}#voy .voyg2.go em{background:#ff4d6d;border-color:#ff4d6d;color:#fff}
#voy .voyg2.wait em{border-color:#f5c451;color:#f5c451}
#voy .voyg2.lock{opacity:.85}#voy .voyg2.evil .voyo{background:radial-gradient(circle,#4a0a0f,#120305);border-color:#ff3b3b;box-shadow:0 0 22px rgba(255,40,40,.7)}#voy .voyg2.evil em{border-color:#ff3b3b;color:#ffb3b3}
@keyframes voyPulse{0%,100%{transform:scale(1);box-shadow:0 0 14px rgba(255,77,109,.5)}50%{transform:scale(1.08);box-shadow:0 0 30px rgba(255,77,109,.9)}}
#voy .voyme{position:absolute;width:76px;height:76px;margin-left:-38px;animation:voyBob 1.6s ease-in-out infinite;pointer-events:none}#voy .voyme img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))}
@keyframes voyBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
#voy .voyh{display:flex;align-items:center;gap:10px;padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px));background:#0b0912;border-top:1px solid rgba(255,255,255,.08)}
#voy .voyh b{font-size:15px}#voy .voyh small{flex:1;font-size:12px;opacity:.75}#voy .voyh .mini{font-size:18px;padding:6px 12px}
.vbc{display:flex;align-items:center;gap:12px;width:100%;border:0;border-bottom:1px solid rgba(255,90,90,.35);padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;text-align:left;color:#fff;cursor:pointer;background-size:cover;background-position:center;position:relative;z-index:2;isolation:isolate}
.vbc::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,3,6,.92),rgba(10,3,6,.55));z-index:-1}
.vbc .vbi,.vbr .vbi{flex:none;width:64px;height:64px;border-radius:14px;overflow:hidden;background:#140608;border:2px solid #ff5a5a;display:flex;align-items:center;justify-content:center}
.vbc .vbi img,.vbr .vbi img,.vbwi img{width:100%;height:100%;object-fit:contain}.vbph{filter:hue-rotate(160deg) saturate(1.4) brightness(.8) drop-shadow(0 0 6px #ff3b3b)}
.vbc .vbt{flex:1;min-width:0}.vbc small{display:block;font:800 10px Inter;letter-spacing:.08em;color:#ff9c8a}.vbc b{display:block;font:900 18px/1.15 Oswald,Inter,sans-serif}.vbc .vbt>span{display:block;font-size:12px;opacity:.85;margin-top:2px}
.vbc.win .vbi{border-color:#f5c451}.vbc .voyb i{background:linear-gradient(90deg,#ff5a5a,#f5c451)}
#vbw .vbwf{display:flex;gap:12px;align-items:center;margin:10px 0 4px;padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.55);border:1px solid rgba(245,196,81,.5);text-align:left}#vbw .vbwfi{width:64px;height:64px;object-fit:contain;flex:none;filter:drop-shadow(0 0 10px rgba(245,196,81,.7));animation:vbfp 1.4s ease-in-out infinite alternate}#vbw .vbwf small{font-size:10.5px;letter-spacing:.1em;opacity:.7}#vbw .vbwf b{display:block;font-size:16px;color:#f5c451}#vbw .vbwf em{font-size:12px;opacity:.8;font-style:normal}@keyframes vbfp{to{transform:scale(1.08) rotate(4deg)}}
.vbfr{margin:0 0 12px;padding:10px;border-radius:12px;background:rgba(255,255,255,.05)}.vbfr small{display:block;font-size:12px;opacity:.75;margin-bottom:6px}.vbfr>div{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.vbfi{width:100%;aspect-ratio:1;object-fit:contain}.vbfx{display:block;width:100%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#f5c451 0 30%,#8b5cf6 31% 60%,transparent 61%)}.vbfx.off{background:radial-gradient(circle,rgba(255,255,255,.12) 0 55%,transparent 56%)}
#vbs{position:fixed;inset:0;z-index:99300;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:16px}#vbs .hwbox{max-height:86vh;overflow:auto}
.vbr{display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1px solid rgba(255,255,255,.07)}.vbr small{display:block;font-size:11px;opacity:.65}.vbr b{display:block;font-size:15px}.vbr em{display:block;font-style:normal;font-size:12px;opacity:.85}
.vbr .vbch{color:#d7c4ff;margin-top:2px}.vbr .vbre{margin-top:6px;font-size:12px;padding:4px 10px}.vbr.win .vbi{border-color:#f5c451}.vbr.win em{color:#f5c451}.vbr.fui{opacity:.7}.vbr.avenir .vbi{border-color:rgba(255,255,255,.2)}.vbq{font:900 28px Oswald;opacity:.5}
#vbw{position:fixed;inset:0;z-index:99380;background:#000;display:flex}#vbw .vbwb{flex:1;display:flex;flex-direction:column;justify-content:flex-end;background-size:cover;background-position:center;position:relative}
#vbw .vbwb::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.85) 70%)}
#vbw .vbwi{position:absolute;left:10%;right:10%;top:12%;height:46%;animation:vbIn .6s cubic-bezier(.2,1.4,.4,1) both;filter:grayscale(.6) brightness(.7)}
#vbw .vbwt{position:relative;padding:20px 20px calc(24px + env(safe-area-inset-bottom,0px));text-align:center}#vbw small{display:block;font:800 12px Inter;letter-spacing:.1em;color:#ff9c8a}
#vbw b{display:block;font:900 40px/1 Oswald,Inter,sans-serif;color:#f5c451;margin:6px 0;animation:vbIn .5s .2s both}#vbw .vbwt>span{display:block;font:800 18px Inter}#vbw p{opacity:.85;margin:8px 0 14px}
@keyframes vbIn{from{opacity:0;transform:scale(1.4)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion: reduce){#voy .voyme,#voy .voyg2.go .voyo,#vbw .vbwi,#vbw b{animation:none}}`;document.head.appendChild(st)})();
