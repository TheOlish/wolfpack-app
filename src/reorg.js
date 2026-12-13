/* ---------- organisation : Dojo · Séance · Duel · Progrès + menu ---------- */
const RGI={home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18M5 9V5M19 9V5M3.5 5h17M7 9v12M17 9v12M7 15h10"/></svg>',
 plan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/></svg>',
 duel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/></svg>',
 suivi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 15l4-4 3 3 5-6"/></svg>'};
function rgNext(){const c=ctx(),wk=S.logs.filter(l=>l.week===c.W);for(const d of (APP==='gym'?Object.keys(P):['J1','J2','J3'])){const lg=wk.filter(l=>l.day===d);if(lg.find(l=>l.status==='draft'))return {d,dr:1};if(!lg.find(l=>l.status==='done'))return {d}}if(APP==='gym')return null;const j4=wk.filter(l=>l.day==='J4');return j4.find(l=>l.status==='done')?null:{d:'J4',opt:1}}
navH=function(){const sv=S.cur?'sess':'plan';return [['home','Dojo'],[sv,'Séance'],['duel','Duel'],['suivi','Progrès']].map(([v,l])=>{const on=S.view===v||(v===sv&&['plan','sess','prev'].includes(S.view))||(v==='home'&&S.view==='coach'&&false);
 return `<button class="${on?'on':''}" data-act="nav" data-v="${v}">${RGI[v==='sess'?'plan':v]}<span>${l}</span></button>`}).join('')};
function vPlan(){const c=ctx(),wk=S.logs.filter(l=>l.week===c.W);const done=wk.filter(l=>l.status==='done'&&(APP==='gym'||l.day!=='J4')).length;
 return `<div class="wrap"><div class="top"><span class="pill">Séance</span><span class="pill">Semaine ${c.W} · ${done}/${APP==='gym'?GCFG.days:3}</span></div><h2 class="rgh">Ton programme</h2><p class="sm mut" style="margin:0 0 4px">${esc(VZPROG.n)} · touche une séance pour voir le détail, puis Start.</p>${vDays(c,wk)}</div>`}
{const _r=render;render=function(){if(S.mode!=='loading'&&S.view==='plan'){$('#app').innerHTML=vPlan();$('#nav').innerHTML=navH();paintAll();if(window.addNotif)addNotif();return}return _r()}}
function rgCTA(){const n=rgNext(),td=doneLogs().some(l=>l.date===today());
 if(!n)return `<div class="card rgcta done"><small>SEMAINE BOUCLÉE</small><b>Toutes tes séances sont faites</b><span>Récupère, et garde tes quêtes du jour.</span></div>`;
 const day=P[n.d];return `<button class="rgcta" data-act="start" data-d="${n.d}"><small>${n.dr?'REPRENDS TA SÉANCE':td?'PROCHAINE SÉANCE':'TA SÉANCE DU JOUR'}${n.opt?' · BONUS':''}</small><b>${n.d} · ${esc(day.n)}</b><span>${esc(day.s)} · ~${day.min} min</span><i aria-hidden="true">▶</i></button>`}
function rgDay(c,q,qd,nq){const o=201*(1-nq/4),full=nq>=4;
 return `<div class="card rgday"><div class="rgdh"><div class="rgring"><svg width="70" height="70" viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="38" cy="38" r="32" fill="none" stroke="${full?'#2bb673':'var(--acc)'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="${o}" transform="rotate(-90 38 38)"/></svg><b>${nq}/4</b></div>
 <div><h3>Ta journée</h3><p class="sm mut" style="margin:2px 0 0">${full?'Journée bouclée ! +30 XP de bonus.':`Boucle tes 4 quêtes du jour : +30 XP de bonus.`}</p></div></div></div>${vQuests(c,q,qd)}`}
function rgDuel(){try{const w=duelWeek(wkStart(today())),me=w.f||w.m,o=w.o,tt=Math.max(1,me.t+o.t),meN=APP==='fre'?'Toi':'Toi',opN=OP_N,mc=ME_C,oc=OP_C,d=me.t-o.t;
 return `<button class="card rgduel" data-act="nav" data-v="duel"><div class="rgdr"><b>${meN} ${me.t}</b><b style="color:${oc}">${o.t} ${opN}</b></div><div class="rgsp"><i style="width:${me.t/tt*100}%;background:${mc}"></i><i style="width:${o.t/tt*100}%;background:${oc}"></i></div><small>Duel de la semaine · ${d>0?`tu mènes de ${d} pts`:d<0?`${opN} mène de ${-d} pts`:'égalité'} · fin dimanche</small></button>`}catch(e){return ''}}
/* coffre du jour */
const RGCH=[[15,'Un petit cadeau pour bien commencer.',40],[25,'Nezumi est de bonne humeur.',30],[40,'Belle pioche, jeune disciple !',20],[75,'Le jackpot du dojo !',10]];
function rgChest(){if(VIEW)return '';const q=S.quests[today()]||{};
 if(q.chest)return `<div class="card rgchest opened"><img src="nz-content.webp" alt=""><div><b>Coffre du jour ouvert</b><small>+${q.chest.xp} XP · un nouveau coffre t’attend demain.</small></div></div>`;
 return `<div class="card rgchest"><img src="nz-montre.webp" alt=""><div><b>Le coffre du jour</b><small>Maître Nezumi a quelque chose pour toi.</small></div><button class="btn gold" data-rg="chest">Ouvrir</button></div>`}
function rgChestSVG(){return `<svg class="rgcs" viewBox="0 0 200 170" aria-hidden="true"><defs><linearGradient id="rgw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b9783f"/><stop offset="1" stop-color="#6e4120"/></linearGradient><linearGradient id="rgg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c48a1c"/></linearGradient></defs>
 <ellipse cx="100" cy="160" rx="78" ry="9" fill="rgba(0,0,0,.45)"/>
 <g class="rgbody"><rect x="28" y="78" width="144" height="78" rx="8" fill="url(#rgw)" stroke="#1b1410" stroke-width="4"/><path d="M28 100h144M28 132h144" stroke="#5a3418" stroke-width="3"/><rect x="40" y="78" width="14" height="78" fill="url(#rgg)" stroke="#1b1410" stroke-width="3"/><rect x="146" y="78" width="14" height="78" fill="url(#rgg)" stroke="#1b1410" stroke-width="3"/><rect x="86" y="88" width="28" height="32" rx="5" fill="url(#rgg)" stroke="#1b1410" stroke-width="3"/><circle cx="100" cy="102" r="4" fill="#1b1410"/><path d="M100 104v8" stroke="#1b1410" stroke-width="3"/></g>
 <g class="rglid"><path d="M28 80 V58 Q28 30 100 30 Q172 30 172 58 V80 Z" fill="url(#rgw)" stroke="#1b1410" stroke-width="4"/><path d="M40 78 V54 Q42 38 54 36 V78Z M146 36 Q158 38 160 54 V78 H146Z" fill="url(#rgg)" stroke="#1b1410" stroke-width="3"/><path d="M60 46 Q100 36 140 46" stroke="#ffffff55" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>`}
async function rgOpenChest(btn){if(btn)btn.disabled=true;let r=Math.random()*100,pick=RGCH[0];for(const x of RGCH){if(r<x[2]){pick=x;break}r-=x[2]}
 const q={...(S.quests[today()]||{}),chest:{xp:pick[0]}};S.quests={...S.quests,[today()]:q};try{await put('quests',today(),q)}catch(e){}
 let el=document.getElementById('rgc');if(el)el.remove();el=document.createElement('div');el.id='rgc';el.setAttribute('role','dialog');el.setAttribute('aria-label','Coffre du jour');
 el.innerHTML=`<div class="rgcin"><div class="rgrays"></div><div class="rgstage">${rgChestSVG()}<div class="rgglow"></div>${Array.from({length:14},(_,i)=>`<i class="rgsp${i}" style="--a:${i*26}deg;--d:${(i%4)*.06}s"></i>`).join('')}</div>
 <div class="rgrw"><div class="rgxp">+<span>0</span> XP</div><p>${pick[1]}</p><button class="btn gold" data-rg="close">Merci maître</button></div></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('go'));
 setTimeout(()=>{el.classList.add('open');const s=el.querySelector('.rgxp span'),t0=performance.now(),D=900;const f=t=>{const k=Math.min(1,(t-t0)/D);s.textContent=Math.round(pick[0]*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},1300)}
/* menu */
function rgMenu(){let el=document.getElementById('rgm');if(el)el.remove();el=document.createElement('div');el.id='rgm';
 const coach=S.owner||S.unlock;
 el.innerHTML=`<div class="rgveil" data-rg="mclose"></div><aside class="rgsheet" aria-label="Menu"><button class="rgx" data-rg="mclose" aria-label="Fermer">✕</button><h2>Menu</h2>
 ${coach?`<button class="rgmi" data-rg="coach"><span>🧭</span><div>Coach<small>Programme, jours, charges, réglages</small></div></button>`:''}
 <button class="rgmi" data-rg="dojo"><span>⛩</span><div>Ma créature et mon dojo<small>Couleur, trophées, bustes</small></div></button>
 <button class="rgmi" data-rg="notif"><span>🔔</span><div>Notifications<small>Activer les alertes du duel</small></div></button>
 <button class="rgmi" data-rg="nz"><span>🐭</span><div>Leçons de Nezumi<small>Revoir la présentation de l’appli</small></div></button>
 <button class="rgmi" data-rg="help"><span>ⓘ</span><div>Aide<small>Ce que veulent dire tes stats</small></div></button>
 ${VIEW?'':`<button class="rgmi" data-act="logout"><span>👤</span><div>Se déconnecter<small>Version ${VERSION}</small></div></button>`}</aside>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}
const rgMclose=()=>{const el=document.getElementById('rgm');if(el)el.remove()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-rg]');if(!b)return;e.preventDefault();const a=b.dataset.rg;
 if(a==='menu')rgMenu();else if(a==='mclose')rgMclose();
 else if(a==='coach'){rgMclose();S.view='coach';render();scrollTo(0,0)}
 else if(a==='dojo'){rgMclose();if(typeof dojoOpen==='function')dojoOpen()}
 else if(a==='notif'){rgMclose();if(window.enablePush)window.enablePush();else toast('Notifications : ouvre l’appli depuis l’écran d’accueil.')}
 else if(a==='nz'){rgMclose();S.view='home';render();setTimeout(()=>{try{nzStart('all')}catch(x){}},300)}
 else if(a==='help'){rgMclose();S.view='home';S.info=true;render();setTimeout(()=>{const s=document.querySelector('#app .infop');if(s)s.scrollIntoView({block:'center'})},100)}
 else if(a==='chest')rgOpenChest(b);
 else if(a==='close'){const el=document.getElementById('rgc');if(el)el.remove();rerender()}},true);
function rgPost(){const top=document.querySelector('#app .top');if(top&&!top.querySelector('.rgmb'))top.insertAdjacentHTML('beforeend',`<button class="rgmb" data-rg="menu" aria-label="Ouvrir le menu"><i></i></button>`)}
/* accueil (Dojo) */
{const _h=vHome;vHome=function(){let h=_h();const a=h.indexOf('<div class="tabs" role="tablist">'),z=h.indexOf('<p class="ver">');if(a<0||z<0)return h;
 const c=ctx(),q=S.quests[today()]||{},qd=qDone(q,c),nq=Object.values(qd).filter(Boolean).length;
 return h.slice(0,a)+rgCTA()+rgDay(c,q,qd,nq)+rgChest()+rgDuel()+h.slice(z)}}
/* Progrès */
{const _s=vSuivi;vSuivi=function(){let h=_s();h=h.replace('<span class="pill">Ma semaine</span>','<span class="pill">Progrès</span>');const i=h.indexOf('</div>',h.indexOf('<div class="top">'));return i<0?h:h.slice(0,i+6)+evoCard()+h.slice(i+6)}}
/* XP : journée bouclée (+30) et coffre */
{const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const c=ctx(),t=today();for(const [d,q] of Object.entries(S.quests||{})){if(!q)continue;let add=0;if(q.chest&&q.chest.xp)add+=q.chest.xp;try{const qd=qDone(q,c);if(Object.values(qd).filter(Boolean).length>=4)add+=30}catch(e){}r.all+=add;if(d===t)r.day+=add}}catch(e){}return r}}
(()=>{const st=document.createElement('style');st.textContent=`
#nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}#nav button svg{width:22px;height:22px}#nav button.on svg{color:var(--acc)}#nav button span{font-size:11.5px}
.rgmb{margin-left:auto;width:40px;height:40px;border-radius:10px;border:1px solid var(--line);background:var(--card);display:grid;place-items:center;cursor:pointer;flex:none}
.rgmb i,.rgmb i::before,.rgmb i::after{display:block;width:18px;height:2px;background:var(--ink,#fff);border-radius:2px;position:relative}.rgmb i::before,.rgmb i::after{content:'';position:absolute;left:0}.rgmb i::before{top:-6px}.rgmb i::after{top:6px}
.top{display:flex;align-items:center;gap:8px;flex-wrap:nowrap}
.rgh{margin:6px 0 2px}
.rgcta{position:relative;display:block;width:100%;text-align:left;border:0;border-radius:16px;margin:14px 0 4px;padding:16px 70px 16px 18px;background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 70%,#000),var(--acc));color:#fff;box-shadow:0 10px 24px color-mix(in srgb,var(--acc) 35%,transparent);cursor:pointer;font:inherit}
.rgcta small{display:block;font-size:11.5px;font-weight:800;letter-spacing:.1em;opacity:.9}.rgcta b{display:block;font-size:20px;margin:3px 0 2px;font-weight:800}.rgcta span{font-size:13px;opacity:.92}
.rgcta i{position:absolute;right:16px;top:50%;transform:translateY(-50%);width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;font-style:normal;font-size:20px}
.rgcta.done{background:var(--card);color:inherit;box-shadow:none;border:1px solid var(--line);padding:14px 16px}.rgcta.done small{color:#2bb673}
.rgdh{display:flex;gap:14px;align-items:center}.rgring{position:relative;width:70px;height:70px;flex:none}.rgring b{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;font-size:16px}.rgday h3{margin:0}
.rgchest{display:flex;align-items:center;gap:12px}.rgchest img{width:54px;height:54px;object-fit:contain;flex:none}.rgchest div{flex:1}.rgchest b{display:block}.rgchest small{color:var(--mut);font-size:12.5px}.rgchest.opened{opacity:.8}
.rgduel{display:block;width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit}.rgdr{display:flex;justify-content:space-between;font-size:15px}.rgsp{display:flex;gap:2px;height:10px;border-radius:99px;overflow:hidden;margin:7px 0 5px}.rgsp i{display:block;min-width:2px}.rgduel small{color:var(--mut);font-size:12px}
#rgm .rgveil{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9600;opacity:0;transition:opacity .2s}#rgm.on .rgveil{opacity:1}
#rgm .rgsheet{position:fixed;right:0;top:0;bottom:0;width:min(86vw,360px);background:var(--card);border-left:1px solid var(--line);z-index:9601;transform:translateX(100%);transition:transform .25s;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px 24px;overflow-y:auto}
#rgm.on .rgsheet{transform:none}#rgm h2{margin:0 0 12px}
.rgx{position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 12px);width:36px;height:36px;border-radius:50%;border:1px solid var(--line);background:var(--card2,#222);color:inherit;cursor:pointer}
.rgmi{display:flex;align-items:center;gap:12px;width:100%;border:0;border-top:1px solid var(--line);background:none;color:inherit;font:inherit;font-weight:600;padding:13px 4px;text-align:left;cursor:pointer;min-height:56px}.rgmi:first-of-type{border-top:0}.rgmi span{width:28px;text-align:center;font-size:18px}.rgmi small{display:block;color:var(--mut);font-weight:500;font-size:12px}
#rgc{position:fixed;inset:0;z-index:9700;display:grid;place-items:center;background:rgba(4,2,6,0);transition:background .3s}#rgc.go{background:rgba(4,2,6,.82)}
.rgcin{position:relative;width:min(90vw,360px);text-align:center}
.rgstage{position:relative;width:220px;height:190px;margin:0 auto}.rgcs{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:2}
#rgc.go .rgcs{animation:rgshake .9s .2s ease-in-out}
@keyframes rgshake{0%,100%{transform:none}15%{transform:rotate(-6deg)}30%{transform:rotate(6deg)}45%{transform:rotate(-5deg)}60%{transform:rotate(5deg)}75%{transform:rotate(-2deg) scale(1.04)}}
.rglid{transform-box:fill-box;transform-origin:10% 100%;transition:transform .55s cubic-bezier(.3,1.6,.5,1)}#rgc.open .rglid{transform:translate(-6px,-30px) rotate(-24deg)}
.rgglow{position:absolute;left:50%;top:44%;width:60px;height:60px;margin:-30px;border-radius:50%;background:radial-gradient(circle,#fff6c8,#ffd35c 40%,transparent 70%);opacity:0;z-index:1;transition:all .5s}#rgc.open .rgglow{opacity:1;width:240px;height:240px;margin:-120px}
.rgrays{position:absolute;left:50%;top:95px;width:420px;height:420px;margin:-210px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,214,92,.22) 0 10deg,transparent 10deg 22deg);opacity:0;transition:opacity .5s;animation:rgspin 9s linear infinite;-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}#rgc.open .rgrays{opacity:1}
@keyframes rgspin{to{transform:rotate(360deg)}}
.rgstage i{position:absolute;left:50%;top:45%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#ffe08a;opacity:0;z-index:3}
#rgc.open .rgstage i{animation:rgspark 1s var(--d) cubic-bezier(.2,.8,.3,1) forwards}
@keyframes rgspark{0%{opacity:1;transform:rotate(var(--a)) translateY(0) scale(1)}100%{opacity:0;transform:rotate(var(--a)) translateY(-120px) scale(.3)}}
.rgrw{opacity:0;transform:translateY(14px);transition:all .45s .35s}#rgc.open .rgrw{opacity:1;transform:none}
.rgxp{font-size:44px;font-weight:900;color:#f5c451;text-shadow:0 3px 0 #6e4120,0 0 22px rgba(255,214,92,.6);margin-top:4px}.rgrw p{color:#f6efe2;margin:4px 0 14px}.rgrw .btn{display:inline-flex;width:auto;margin:0 auto;padding:12px 26px}
@media (prefers-reduced-motion:reduce){#rgc *{animation:none!important;transition:none!important}}`;document.head.appendChild(st)})();
