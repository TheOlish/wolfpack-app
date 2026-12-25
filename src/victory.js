/* ---------- victoires de duel : bilan V/D, écran de fin de semaine, trophée sur pilier dans le dojo ----------
   Uniquement le duel principal de chaque appli (Fré ↔ Oli, Darli ↔ Oli, Gymonsters ↔ l'Ombre).
   Les semaines à 0 – 0 ne comptent pas. Lecture seule : rien n'est écrit, rien ne change le score. */
function vrHist(){try{return duelHist().map(([ws,w])=>{const me=w.f||w.m,o=w.o;return {ws,me:me.t|0,op:o.t|0}}).filter(x=>x.me||x.op).sort((a,b)=>b.ws.localeCompare(a.ws))}catch(e){return []}}
function vrRec(){let v=0,d=0,n=0;for(const x of vrHist()){if(x.me>x.op)v++;else if(x.me<x.op)d++;else n++}return {v,d,n}}
const vrTxt=r=>`${r.v} V – ${r.d} D${r.n?` – ${r.n} N`:''}`;
const vrHas=r=>r.v+r.d+r.n>0;
const VRT=[['Bronze','#b0703a',1],['Argent','#c9ccd2',3],['Or','#f5c451',6]];
const vrTier=v=>v>=6?2:v>=3?1:0;
/* bilan dans l'écran Duel, la carte de l'accueil et la fenêtre du lundi */
{const _v=vDuel;vDuel=function(){let h=_v.apply(this,arguments);try{const r=vrRec();if(vrHas(r))h=h.replace(/(<span class="pill">Semaine du [^<]*<\/span>)/,`$1<span class="pill vrp">Bilan ${vrTxt(r)}</span>`)}catch(e){}return h}}
{const _r=rgDuel;rgDuel=function(){let h=_r.apply(this,arguments);try{const r=vrRec();if(h&&vrHas(r))h=h.replace(/<\/small><\/button>$/,`</small><span class="vrrec">Bilan contre ${esc(OP_N)} : <b>${vrTxt(r)}</b></span></button>`)}catch(e){}return h}}
{const _p=duelPop;duelPop=function(){const x=_p.apply(this,arguments);try{const r=vrRec(),n=document.querySelector('#evo .news [data-act=duelgo]');if(n&&vrHas(r)&&!document.querySelector('#evo .vrline'))n.insertAdjacentHTML('beforebegin',`<p class="vrline">Bilan contre ${esc(OP_N)} : <b>${vrTxt(r)}</b></p>`)}catch(e){}return x}}
/* trophée de duel : une coupe sur un petit pilier romain, à gauche du dojo */
function vrCup(c){return `<svg viewBox="0 0 80 210" class="vrpil" aria-hidden="true">
 <path d="M22 8 h36 v6 c0 22 -6 34 -18 38 c-12 -4 -18 -16 -18 -38z" fill="${c}" stroke="#1b1410" stroke-width="3"/>
 <path d="M22 14 c-12 0 -14 16 0 20 M58 14 c12 0 14 16 0 20" fill="none" stroke="#1b1410" stroke-width="3"/>
 <path d="M30 14 c0 14 3 22 8 26" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>
 <path d="M36 52 h8 v8 h-8z M28 60 h24 v6 h-24z" fill="${c}" stroke="#1b1410" stroke-width="3"/>
 <path d="M10 66 h60 v12 h-60z" fill="#d9d2c3" stroke="#1b1410" stroke-width="3"/><path d="M16 78 h48 v104 h-48z" fill="#e8e1d2" stroke="#1b1410" stroke-width="3"/>
 <path d="M26 82 v96 M40 82 v96 M54 82 v96" stroke="#b9ae98" stroke-width="3"/><path d="M8 182 h64 v14 h-64z" fill="#d9d2c3" stroke="#1b1410" stroke-width="3"/><path d="M4 196 h72 v10 h-72z" fill="#bfb6a3" stroke="#1b1410" stroke-width="3"/>
 <rect x="18" y="116" width="44" height="28" rx="3" fill="${c}" stroke="#1b1410" stroke-width="2.5"/><text x="40" y="135" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="13" fill="#1b1410">VVV</text></svg>`}
const VR_POS={fre:[25,10],oli:[22,16],dar:[25,10],gym:[25,10]};
function vrPillar(){const r=vrRec();if(!r.v)return '';const t=VRT[vrTier(r.v)],[x,b]=VR_POS[APP]||[30,9];
 return `<button class="vrtro" data-vr="tro" style="left:${x}%;bottom:${b}%" aria-label="Trophée de duel ${t[0]}, ${r.v} victoire${r.v>1?'s':''}">${vrCup(t[1]).replace('>VVV<',`>${r.v}<`)}<em>DUELS</em></button>`}
{const _db=djBusts;djBusts=function(){let h=_db.apply(this,arguments);try{if(!(APP==='gym'&&typeof djObjHas==='function'&&!djObjHas('c:duel')))h+=vrPillar()}catch(e){}return h}}
function vrTip(t){const st=document.querySelector('#dojo .djst');if(!st)return toast(t,3200);let n=st.querySelector('.vrtip');if(n)n.remove();n=document.createElement('div');n.className='vrtip';n.textContent=t;st.appendChild(n);setTimeout(()=>{if(n.parentNode)n.remove()},3200)}
/* écran de fin de semaine : une seule fois, le lundi qui suit (ou à la première ouverture de la semaine) */
const VRK=()=>LK+'_vrseen';
function vrPending(){if(VIEW)return null;const last=vrHist()[0];if(!last||last.ws!==addD(wkStart(today()),-7))return null;try{if(localStorage.getItem(VRK())===last.ws)return null}catch(e){return null}return last}
function vrShow(last,next){let el=document.getElementById('vr');if(el)el.remove();const r=vrRec(),win=last.me>last.op,tie=last.me===last.op,t=VRT[vrTier(r.v)];
 const sc=`<div class="vrsc"><span>Toi <b>${last.me}</b></span><i>–</i><span><b>${last.op}</b> ${esc(OP_N)}</span></div>`;
 el=document.createElement('div');el.id='vr';el.setAttribute('role','dialog');el.setAttribute('aria-label',win?'Victoire':tie?'Égalité':'Fin du duel');el.className=win?'win':tie?'tie':'loss';
 el.innerHTML=`<div class="vrin">${win?'<div class="vrrays"></div>'+Array.from({length:24},(_,i)=>`<i class="vrcf" style="--x:${(i*37)%100}%;--d:${(i%6)*.18}s;--c:${['#f5c451','#ff5fa2','#7fe3ff','#19c37d','#b04dff','#fff'][i%6]}"></i>`).join(''):''}
 <small class="vrk">Duel · semaine du ${fmtD(last.ws)}</small><h1>${win?'VICTOIRE':tie?'ÉGALITÉ':'REVANCHE'}</h1>
 <div class="vrspr">${sprite(S.st.lvl,'','vrcrea')}</div>${sc}
 <p class="vrmsg">${win?`Tu remportes le duel contre ${esc(OP_N)}. Ton trophée t’attend dans ton dojo.`:tie?`Égalité parfaite avec ${esc(OP_N)}. Cette semaine, on départage.`:`${esc(OP_N)} l’emporte cette semaine. Nouvelle semaine, compteurs à zéro : à toi de jouer.`}</p>
 <div class="vrbil">Bilan contre ${esc(OP_N)} <b>${vrTxt(r)}</b></div>
 ${win?`<div class="vrshow">${vrCup(t[1]).replace('>VVV<',`>${r.v}<`)}<span>Trophée ${t[0].toLowerCase()} · ${r.v} victoire${r.v>1?'s':''}${r.v<6?`<br><small>${r.v<3?3-r.v:6-r.v} de plus pour le trophée ${r.v<3?'argent':'or'}</small>`:''}</span></div>`:''}
 ${win?'<button class="btn gold full" data-vr="dojo">Voir mon dojo</button>':''}<button class="btn ${win?'ghost':'gold'} full" data-vr="ok">${win?'Continuer':'C’est parti'}</button></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));try{paintAll()}catch(e){}
 try{localStorage.setItem(VRK(),last.ws)}catch(e){}el._next=next}
{const _a=arcade;arcade=function(){const a=arguments;if(document.getElementById('vr')){setTimeout(()=>arcade.apply(this,a),1500);return}return _a.apply(this,a)}}
{const _b=bootPopup;bootPopup=function(){try{const l=vrPending();if(l){vrShow(l,()=>_b());return}}catch(e){}return _b.apply(this,arguments)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vr]');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.vr,el=document.getElementById('vr');
 if(a==='ok'||a==='dojo'){const nx=el&&el._next;if(el)el.remove();if(a==='dojo'){try{dojoOpen()}catch(x){}}else if(nx)setTimeout(nx,300)}
 else if(a==='tro'){const r=vrRec(),t=VRT[vrTier(r.v)];vrTip(`Trophée ${t[0].toLowerCase()} · ${r.v} victoire${r.v>1?'s':''} en duel · bilan ${vrTxt(r)}`)}},true);
(()=>{const st=document.createElement('style');st.textContent=`
.pill.vrp{background:rgba(245,196,81,.16);border-color:rgba(245,196,81,.5);color:#f5c451}
.rgduel .vrrec{display:block;margin-top:4px;font-size:12px;color:var(--mut)}.rgduel .vrrec b{color:#f5c451}
#evo .vrline{margin:6px 0 0;font:700 14px Inter,sans-serif;color:#f5c451}
.vrtro{position:absolute;width:12%;transform:translateX(-50%);background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 6px 5px rgba(0,0,0,.45));z-index:1}
.vrtro .vrpil{width:100%;display:block}.vrtro em{font:900 8px Inter,sans-serif;font-style:normal;letter-spacing:.06em;color:#fff;background:rgba(0,0,0,.55);padding:2px 5px;border-radius:4px;margin-top:2px}
.vrtip{position:absolute;left:50%;top:14%;transform:translateX(-50%);max-width:84%;background:rgba(0,0,0,.8);color:#fff;font:700 12.5px Inter,sans-serif;padding:8px 12px;border-radius:10px;text-align:center;z-index:5;animation:vrfade .25s both}
@keyframes vrfade{from{opacity:0;transform:translate(-50%,6px)}}
#vr{position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;align-items:center;background:radial-gradient(circle at 50% 30%,#3a2608,#0b0805 70%);opacity:0;transition:opacity .35s;overflow-x:hidden;overflow-y:auto}
#vr.loss,#vr.tie{background:radial-gradient(circle at 50% 30%,#1d1e2e,#08080c 70%)}#vr.on{opacity:1}
.vrin{position:relative;width:min(92vw,400px);margin:auto;text-align:center;color:#fff;padding:calc(env(safe-area-inset-top,0px) + 18px) 18px calc(env(safe-area-inset-bottom,0px) + 18px)}
.vrk{display:block;font:800 11px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.6)}
#vr h1{margin:6px 0 4px;font:900 italic 48px/1 Oswald,Inter,sans-serif;letter-spacing:.02em;color:#f5c451;text-shadow:0 4px 0 #6e4120,0 0 30px rgba(245,196,81,.45);animation:vrpop .6s cubic-bezier(.2,1.6,.4,1) both}
#vr.loss h1,#vr.tie h1{color:#fff;text-shadow:0 4px 0 #333}@keyframes vrpop{from{transform:scale(.3);opacity:0}}
.vrspr{width:124px;height:124px;margin:6px auto 0;animation:vrbob 2.4s ease-in-out infinite}.vrspr canvas,.vrspr img{width:100%!important;height:100%!important;object-fit:contain;image-rendering:pixelated}
@keyframes vrbob{50%{transform:translateY(-6px)}}
.vrsc{display:flex;justify-content:center;align-items:baseline;gap:10px;font:700 15px Inter,sans-serif;margin:6px 0}.vrsc b{font:900 28px Oswald,Inter,sans-serif;color:#f5c451}#vr.loss .vrsc b{color:#fff}.vrsc i{font-style:normal;opacity:.5}
.vrmsg{margin:4px 0 10px;font-size:15px;line-height:1.4;color:rgba(255,255,255,.88)}
.vrbil{display:inline-block;margin:0 0 12px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.08);font-size:13px}.vrbil b{color:#f5c451;margin-left:4px}
.vrshow{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 14px;text-align:left;font-weight:800;font-size:14px}.vrshow .vrpil{width:52px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}.vrshow small{font-weight:600;color:rgba(255,255,255,.65)}
#vr .btn+.btn{margin-top:8px}
.vrrays{position:absolute;left:50%;top:140px;width:520px;height:520px;margin:-260px 0 0 -260px;background:repeating-conic-gradient(rgba(245,196,81,.16) 0 10deg,transparent 10deg 20deg);border-radius:50%;animation:vrspin 18s linear infinite;pointer-events:none;mask:radial-gradient(circle,#000 20%,transparent 70%);-webkit-mask:radial-gradient(circle,#000 20%,transparent 70%)}
@keyframes vrspin{to{transform:rotate(360deg)}}
.vrcf{position:absolute;top:-12px;left:var(--x);width:7px;height:12px;background:var(--c);border-radius:2px;animation:vrfall 2.6s var(--d) ease-in infinite;pointer-events:none}
@keyframes vrfall{to{transform:translateY(105vh) rotate(540deg)}}
@media (prefers-reduced-motion:reduce){.vrcf,.vrrays,.vrspr{animation:none}}`;document.head.appendChild(st)})();
