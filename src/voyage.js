/* 26 déc. : la carte du voyage (Gymonsters).
   Un chemin vertical, un point par niveau (LV 1 en bas → LV 40, le sommet). 5 régions, une par forme.
   Maître Nezumi garde chaque porte d'évolution (LV 6, 12, 19, 27), en tenue de la région ; à la dernière porte il est possédé par l'Ombre.
   Quand tu atteins une porte, tu la touches pour évoluer.
   Aucune règle de points ne change : la carte montre seulement ta progression (XP → niveau → forme). */
const VOY_MAX=40,VOY_SP=96;
const VOY_REG=[
 {n:'La Vallée des Bambous',d:'Tout commence ici. Chaque séance te fait avancer d’un pas.',c1:'#1d3b2a',c2:'#0e1f17'},
 {n:'La Forêt des Brumes',d:'Le brouillard se lève à force de régularité.',c1:'#1f3540',c2:'#0d1a22'},
 {n:'Les Pics Gelés',d:'Le froid ne fait pas peur à ceux qui reviennent.',c1:'#2a3550',c2:'#121a2c'},
 {n:'La Cité Néon',d:'Ta créature devient machine. Toi, tu deviens régulier.',c1:'#2b1d47',c2:'#130b24'},
 {n:'Le Volcan de l’Ombre',d:'Le sommet du dojo t’attend au niveau 40.',c1:'#47161a',c2:'#1d0709'}];
function voyOn(){return typeof APP!=='undefined'&&APP==='gym'&&typeof GR_LV!=='undefined'}
function voyLv(){try{return lvlAt(xpCalc().all)}catch(e){return 1}}
function voyXp(){try{return xpCalc().all}catch(e){return 0}}
function voyReg(L){let r=0;for(let i=1;i<GR_LV.length;i++)if(L>=GR_LV[i])r=i;return r}
function voyGate(L){return GR_LV.indexOf(L)}  /* 1..4 si porte, sinon -1 ou 0 */
/* gardien de chaque porte : image dédiée (voyage/nz1..4.webp) si présente, sinon un Nezumi existant */
const VOY_NZ=[null,'nz-montre.webp','nz-pense.webp','nz-content.webp','nz-medit-evil.webp'];
function voyNz(g){return `<img src="voyage/nz${g}.webp" onerror="this.onerror=null;this.src='${VOY_NZ[g]}'" alt="${g===4?'Nezumi possédé par l’Ombre':'Maître Nezumi'}">`}
function voyCard(){const L=voyLv(),f=(S.st&&S.st.lvl)|0,r=Math.min(voyReg(L),f),nx=GR_LV[f+1],R=VOY_REG[Math.min(4,r)];
 const goal=nx||VOY_MAX,from=nx?GR_LV[f]:GR_LV[4],p=Math.max(0,Math.min(100,Math.round((L-from)/Math.max(1,goal-from)*100)));
 const ready=nx&&L>=nx;
 return `<button class="card voyc" data-act="voyopen" aria-label="Ouvrir la carte du voyage"><span class="voyi">🗺</span><span class="voyt"><b>${esc(R.n)}</b>
  <small>${ready?(nx===GR_LV[4]?'Nezumi, possédé par l’Ombre, t’attend : évolue !':'Maître Nezumi t’attend à la porte : évolue !'):nx?`LV ${L} · prochaine porte au LV ${nx}`:L>=VOY_MAX?'Tu as atteint le sommet du dojo':`LV ${L} · sommet au LV ${VOY_MAX}`}</small>
  <i class="voyb"><i style="width:${p}%"></i></i></span><span class="voyg">›</span></button>`}
function voyOpen(){if(!voyOn())return;document.getElementById('voy')?.remove();
 const L=voyLv(),f=(S.st&&S.st.lvl)|0,top=Math.max(VOY_MAX,L+2),W=Math.min(innerWidth,520),H=top*VOY_SP+260;
 const yOf=i=>H-140-(i-1)*VOY_SP,xOf=i=>W/2+Math.sin(i*.72)*W*.27;
 /* régions : de la porte (ou LV1) jusqu'à la porte suivante */
 const bounds=[1,...GR_LV.slice(1),top+1];let reg='';
 for(let r=0;r<5;r++){const yA=r?yOf(bounds[r])+VOY_SP/2:H,yB=r<4?yOf(bounds[r+1])+VOY_SP/2:0,R=VOY_REG[r];
  /* titre de région : à hauteur du point où le chemin s'écarte le plus du centre, du côté opposé */
  let best=bounds[r]+1,bv=-1;for(let i=bounds[r]+1;i<Math.min(bounds[r+1],top+1)-0;i++){const v=Math.abs(Math.sin(i*.72));if(v>bv&&i!==L){bv=v;best=i}}
  const lab={y:yOf(best),right:Math.sin(best*.72)<0};
  reg+=`<div class="voyr" style="top:${yB}px;height:${yA-yB}px;background:linear-gradient(180deg,${R.c2},${R.c1} 50%,${R.c2})"><div class="voyri" style="background-image:url('voyage/r${r+1}.webp')"></div>
   <div class="voyrl" style="top:${lab.y-yB-40}px;${lab.right?'right':'left'}:3%"><b>${esc(R.n)}</b><small>${esc(R.d)}</small></div></div>`}
 /* chemin */
 let d='',dd='';for(let i=1;i<=top;i++){const x=xOf(i),y=yOf(i);const s=(i===1?'M':'L')+x.toFixed(1)+' '+y.toFixed(1);d+=s;if(i<=L)dd+=s}
 const svg=`<svg class="voyp" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 16"/>
  <path d="${dd}" fill="none" stroke="#f5c451" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 6px rgba(245,196,81,.7))"/></svg>`;
 /* points */
 let nodes='';for(let i=1;i<=top;i++){const x=xOf(i),y=yOf(i),g=voyGate(i);
  if(g>0){const beaten=f>=g,here=L>=i&&!beaten;
   nodes+=`<button class="voyg2 ${beaten?'ok':here?'go':'lock'}${g===4?' evil':''}" style="left:${x}px;top:${y}px" data-voyg="${g}" data-lv="${i}">
    <span class="voyo">${beaten?`<img src="${SPR_IMG[g]}" alt="">`:voyNz(g)}</span><em>${beaten?'Porte franchie':here?'Évolue !':'LV '+i}</em></button>`}
  else if(i===VOY_MAX)nodes+=`<div class="voyn top ${L>=i?'ok':''}" style="left:${x}px;top:${y}px">🏆<em>Sommet</em></div>`;
  else nodes+=`<div class="voyn ${i<L?'ok':i===L?'cur':''}" style="left:${x}px;top:${y}px">${i}</div>`}
 const me=`<div class="voyme" style="left:${xOf(L)}px;top:${yOf(L)-58}px"><img src="${SPR_IMG[Math.max(0,Math.min(4,f))]}" alt="Ta créature"></div>`;
 const xp=voyXp(),need=Math.max(0,xpFor(L+1)-xp);
 const el=document.createElement('div');el.id='voy';el.setAttribute('role','dialog');el.setAttribute('aria-label','Carte du voyage');
 el.innerHTML=`<div class="voys"><div class="voym" style="width:${W}px;height:${H}px">${reg}${svg}${nodes}${me}</div></div>
  <div class="voyh"><b>Carte du voyage</b><small>LV ${L} · encore ${need} XP pour le LV ${L+1}</small><button class="mini" data-voy="close" aria-label="Fermer">✕</button></div>`;
 document.body.appendChild(el);
 const sc=el.querySelector('.voys');requestAnimationFrame(()=>{sc.scrollTop=Math.max(0,yOf(L)-innerHeight*.55)});
 try{snd('xp')}catch(e){}try{mtr('voyage_ouvert',{lv:L})}catch(e){}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('[data-act=voyopen]')){e.preventDefault();e.stopPropagation();document.getElementById('rgm')?.remove();voyOpen();return}
 if(t.closest('[data-voy=close]')){e.preventDefault();document.getElementById('voy')?.remove();return}
 const g=t.closest('[data-voyg]');if(!g)return;e.preventDefault();e.stopPropagation();
 if(g.classList.contains('go')){document.getElementById('voy')?.remove();
  /* même chemin que le bouton « Je suis prêt : évoluer » de l'accueil */
  const b=document.createElement('button');b.dataset.act='stup';b.style.display='none';document.getElementById('app').appendChild(b);b.click();b.remove();return}
 if(g.classList.contains('ok')){toast(g.classList.contains('evil')?'Porte franchie : tu as libéré Maître Nezumi de l’Ombre.':'Porte franchie : Maître Nezumi t’a laissé passer.');return}
 const lv=+g.dataset.lv,need=Math.max(0,xpFor(lv)-voyXp());toast(`${g.classList.contains('evil')?'Nezumi, possédé par l’Ombre,':'Maître Nezumi'} garde cette porte. Encore ${need} XP pour l’atteindre (LV ${lv}).`)},true);
if(voyOn()){
 {const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S.view==='home'&&!VIEW&&ME){const w=document.querySelector('#app .wrap');if(w&&!w.querySelector('.voyc')){const p=w.querySelector('.panel');(p||w.firstElementChild)?.insertAdjacentHTML(p?'afterend':'beforebegin',voyCard())}}}catch(e){}return x}}
 if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-act=carteopen]')||document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-act=voyopen]'))a.insertAdjacentHTML('beforebegin','<button class="rgmi" data-act="voyopen"><span>🗺</span><div>Carte du voyage<small>Ta route jusqu’au sommet du dojo</small></div></button>')}catch(e){}}}
}
(()=>{const st=document.createElement('style');st.textContent=`
.voyc{display:flex!important;align-items:center;gap:12px;width:100%;text-align:left;cursor:pointer;border:1px solid rgba(245,196,81,.35)!important;background:linear-gradient(120deg,rgba(245,196,81,.10),rgba(139,92,246,.10))!important}
.voyc .voyi{font-size:28px}.voyc .voyt{flex:1;min-width:0}.voyc .voyt b{display:block;font-size:15px}.voyc .voyt small{display:block;font-size:12px;opacity:.8;margin-top:2px}
.voyc .voyb{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:7px;overflow:hidden}.voyc .voyb i{display:block;height:100%;background:linear-gradient(90deg,#f5c451,#ff8a3d);border-radius:3px}.voyc .voyg{font-size:26px;opacity:.6}
#voy{position:fixed;inset:0;z-index:99200;background:#06050a;display:flex;flex-direction:column}
#voy .voys{flex:1;overflow-y:auto;padding-top:env(safe-area-inset-top,0px);-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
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
#voy .voyg2.lock{opacity:.85}#voy .voyg2.evil .voyo{background:radial-gradient(circle,#4a0a0f,#120305);border-color:#ff3b3b;box-shadow:0 0 22px rgba(255,40,40,.7)}#voy .voyg2.evil em{border-color:#ff3b3b;color:#ffb3b3}
@keyframes voyPulse{0%,100%{transform:scale(1);box-shadow:0 0 14px rgba(255,77,109,.5)}50%{transform:scale(1.08);box-shadow:0 0 30px rgba(255,77,109,.9)}}
#voy .voyme{position:absolute;width:76px;height:76px;margin-left:-38px;animation:voyBob 1.6s ease-in-out infinite;pointer-events:none}#voy .voyme img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))}
@keyframes voyBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
#voy .voyh{display:flex;align-items:center;gap:10px;padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px));background:#0b0912;border-top:1px solid rgba(255,255,255,.08)}
#voy .voyh b{font-size:15px}#voy .voyh small{flex:1;font-size:12px;opacity:.75}#voy .voyh .mini{font-size:18px;padding:6px 12px}
@media (prefers-reduced-motion: reduce){#voy .voyme,#voy .voyg2.go .voyo{animation:none}}`;document.head.appendChild(st)})();
