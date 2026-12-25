/* ---------- 21 déc. soir : salle des trophées illustrée (style « reliquaire du dojo ») ----------
   Images : trophees/<modèle>_<bronze|argent|or>.webp (or généré, bronze et argent teintés par script),
   fond trophees/salle.webp. Un trophée gagné scintille ; un trophée à gagner est une silhouette. */
const TRIMG={gym:'haltere',cardio:'flamme',eau:'goutte',pas:'basket',som:'lune',lect:'livre',sem:'rouleau',rec:'etoile',plus:'plus',duo:'poings',duel:'coupe',tot:'soleil',nuit:'hibou',phenix:'phenix',atlas:'atlas',meute:'meute',poumons:'poumons'};
const TRT=['bronze','argent','or'];
const trSrc=(m,lv)=>`trophees/${m}_${TRT[Math.max(0,Math.min(3,lv)-1)]}.webp`;
function trFig(m,lv,sec){if(!m)return '';const on=lv>0,src=trSrc(m,on?(sec?3:lv):3),tier=on?TRT[(sec?3:lv)-1]:'lock';
 const n=on?(tier==='or'?3:tier==='argent'?2:1):0;let sp='';for(let k=0;k<n;k++)sp+=`<i class="spk" style="left:${[18,72,44][k]}%;top:${[22,38,8][k]}%;animation-delay:${(k*.7+(m.length%3)*.3).toFixed(1)}s"></i>`;
 return `<span class="trf ${tier}"><img src="${src}" alt="" loading="lazy" decoding="async">${on?`<i class="shn" style="-webkit-mask-image:url(${src});mask-image:url(${src})"></i>`:''}${sp}</span>`}
/* buste : Fré a le sien ; une joueuse Gymonsters aura le buste féminin si le quiz demande un jour le genre (GCFG.genre === 'f') */
const trBust=()=>APP==='fre'?'buste_fre':(typeof GCFG!=='undefined'&&GCFG&&GCFG.genre==='f')?'buste_f':'buste';
/* 25 déc. : Fré a un trophée par exercice clé à la place des bustes (presse = cuisses de statue, hip thrust = barre et pêche, RDL = barre enchaînée) */
const FRELIFT={press:'cuisses',ht:'peche',rdl:'chaine'};
const trLift=k=>APP==='fre'&&FRELIFT[k]?FRELIFT[k]:trBust();
const trLiftWord=()=>APP==='fre'?'Trophée':'Buste';

/* 25 déc. : 4 trophées de plus pour Gymonsters, donc une vitrine de 12 au choix et une réserve pour les autres */
if(APP==='gym'){
 const dS=d=>Date.parse(d+'T12:00:00')/864e5;
 TRO.push(
  {id:'phenix',ic:'🦅',n:'Phénix',d:'Séances dans le mois qui suit un retour après 14 jours sans séance',t:[1,3,6],v:()=>{const ds=doneLogs().map(l=>l.date).filter(Boolean).sort();let best=0;
    for(let i=1;i<ds.length;i++){if(dS(ds[i])-dS(ds[i-1])>=14){const end=dS(ds[i])+30;best=Math.max(best,ds.slice(i).filter(d=>dS(d)<=end).length)}}return best}},
  {id:'atlas',ic:'🌍',n:'Atlas',d:'Tonnes soulevées au total (charge × répétitions)',t:[10,50,150],v:()=>{let kg=0;for(const l of doneLogs())for(const e of Object.values(l.ex||{}).concat(l.extra||[]))for(const st of doneSets(e))kg+=(num(st.kg)||0)*(num(st.reps)||0);return Math.floor(kg/1000)}},
  {id:'meute',ic:'🐺',n:'La Meute',d:'Amis en duel qui ont fait leur première séance',t:[1,3,5],v:()=>{const K=LK+'_meute';let best=0;try{best=+localStorage.getItem(K)||0}catch(e){}
    const F=window.__FR;if(F&&Array.isArray(F.list)){const n=F.list.filter(f=>{const d=F.data&&F.data[f.uid];return d&&Array.isArray(d.logs)&&d.logs.length}).length;if(n>best){best=n;try{localStorage.setItem(K,String(n))}catch(e){}}}return best}},
  {id:'poumons',ic:'🫁',n:'Poumons d’or',d:'Minutes de cardio au total',t:[300,1000,3000],v:()=>{let m=0;for(const l of doneLogs())for(const c of (l.cardio||[]))m+=num(c.q)||0;
    try{for(const x of ACTS())if(x.t==='run'||x.t==='sport')m+=x.min|0}catch(e){}return Math.round(m)}});
}
const TRVK=()=>LK+'_vitrine';
function trVitrine(){if(TRO.length<=12)return TRO.slice();let v=null;try{v=JSON.parse(localStorage.getItem(TRVK())||'null')}catch(e){}
 if(Array.isArray(v)){const pick=v.map(id=>TRO.find(t=>t.id===id)).filter(Boolean);for(const t of TRO){if(pick.length>=12)break;if(!pick.includes(t))pick.push(t)}return pick.slice(0,12)}
 const won=TRO.filter(t=>trLvOf(t)>0).sort((a,b)=>trLvOf(b)-trLvOf(a)),rest=TRO.filter(t=>!won.includes(t));return won.concat(rest).slice(0,12)}
function trVitOpen(){document.getElementById('hw')?.remove();const v=trVitrine();const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Ma vitrine');
 const row=t=>{const lv=trLvOf(t),hid=t.sec&&!lv;return `<button class="djo3${v.includes(t)?' on':''}" data-trv="${esc(t.id)}"><span style="width:34px;height:34px;display:flex;justify-content:center">${TRIMG[t.id]?trFig(TRIMG[t.id],lv,t.sec):t.ic}</span><b>${esc(hid?'Trophée secret':t.n)}</b><small>${lv?(t.sec?'Secret':TRT[lv-1]):'à gagner'}</small><i>✓</i></button>`};
 el.innerHTML=`<div class="hwbox"><h2>Ma vitrine</h2><p class="sm mut" style="margin:0 0 10px">La salle expose 12 trophées. Choisis lesquels : les autres restent dans ta réserve, toujours gagnés.</p>${TRO.map(row).join('')}
 <p class="xs mut" id="trvn" style="margin:10px 0 0">${v.length}/12 en vitrine · ${TRO.length-v.length} en réserve</p><button class="btn gold full" style="margin-top:10px" data-trv="ok">Valider</button></div>`;
 document.body.appendChild(el)}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-trv]');if(!b)return;ev.preventDefault();ev.stopPropagation();const id=b.dataset.trv,box=document.getElementById('hw');
 if(id==='open'){trVitOpen();return}
 if(id==='ok'){const v=[...box.querySelectorAll('.djo3.on')].map(x=>x.dataset.trv);if(v.length!==12){toast('Choisis exactement 12 trophées pour la vitrine.');return}try{localStorage.setItem(TRVK(),JSON.stringify(v))}catch(e){}box.remove();try{mtr('vitrine',{})}catch(e){}if(document.getElementById('trs'))trSalle();return}
 const on=!b.classList.contains('on');if(on&&box.querySelectorAll('.djo3.on').length>=12){toast('La vitrine est pleine : retire un trophée d’abord.');return}
 b.classList.toggle('on',on);const n=box.querySelectorAll('.djo3.on').length;const t=document.getElementById('trvn');if(t)t.textContent=`${n}/12 en vitrine · ${TRO.length-n} en réserve`},true);
const trLvOf=t=>{if(window.__trDemo)return [3,2,1,0][TRO.indexOf(t)%4];try{return troLv(t).lv}catch(e){return 0}};
const trBustLv=k=>{if(window.__trDemo)return 2;try{const n=djRecs(k).n;return n>=6?3:n>=3?2:n>=1?1:0}catch(e){return 0}};
/* le buste doré de Fré : au centre, devant l'étagère du bas ; il monte avec le total de ses records sur les 3 exercices clés */
const trFreN=()=>{try{return ['ht','press','rdl'].reduce((a,k)=>a+djRecs(k).n,0)}catch(e){return 0}};
const trFreLv=()=>{if(window.__trDemo)return 3;const n=trFreN();return n>=12?3:n>=6?2:n>=1?1:0};
const trCupLv=()=>{if(window.__trDemo)return 3;try{const v=vrRec().v;return v>=6?3:v>=3?2:v>=1?1:0}catch(e){return 0}};
(()=>{const st=document.createElement('style');st.textContent=`
.trf{position:relative;display:inline-block;line-height:0}.trf img{height:100%;width:auto;max-width:100%;display:block;margin:0 auto;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
.trf.or img{animation:trglow 3.2s ease-in-out infinite}.trf.lock img{filter:brightness(0) drop-shadow(0 0 1.5px rgba(245,196,81,.75)) drop-shadow(0 0 6px rgba(245,196,81,.25));opacity:.8}
@keyframes trglow{0%,100%{filter:drop-shadow(0 4px 6px rgba(0,0,0,.6)) drop-shadow(0 0 0 rgba(255,200,90,0))}50%{filter:drop-shadow(0 4px 6px rgba(0,0,0,.6)) drop-shadow(0 0 10px rgba(255,200,90,.55))}}
.trf .shn{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:auto 100%;mask-size:auto 100%;-webkit-mask-position:center;mask-position:center;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;
 background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.75) 48%,transparent 60%) no-repeat;background-size:250% 100%;animation:trshine 4.5s ease-in-out infinite;mix-blend-mode:screen}
.trf.argent .shn{animation-duration:5.5s}.trf.bronze .shn{animation-duration:7s;opacity:.7}
@keyframes trshine{0%,55%{background-position:130% 0}85%,100%{background-position:-30% 0}}
.trf .spk{position:absolute;width:14%;aspect-ratio:1;max-width:16px;pointer-events:none;background:radial-gradient(circle,#fff 0 18%,rgba(255,226,150,.9) 30%,transparent 62%);
 clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);opacity:0;animation:trspk 2.4s ease-in-out infinite}
@keyframes trspk{0%,100%{opacity:0;transform:scale(.2) rotate(0)}45%{opacity:1;transform:scale(1) rotate(45deg)}70%{opacity:0;transform:scale(.4) rotate(90deg)}}
@media (prefers-reduced-motion:reduce){.trf img,.trf .shn,.trf .spk{animation:none!important}.trf .spk{opacity:.8}}
.troom .tro .i:has(.trf){height:64px;font-size:0;margin-bottom:4px}.troom .tro .i .trf{height:64px}
.trgo{display:block;width:100%;margin:12px 0 2px;border:1px solid #c9a24a;border-radius:14px;padding:0;overflow:hidden;cursor:pointer;background:#0b0907 url(trophees/salle.webp) center 18%/cover;height:92px;position:relative}
.trgo span{position:absolute;inset:auto 0 0 0;padding:10px 12px;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent);color:#f6efe2;font:800 14px Inter,sans-serif;text-align:left;letter-spacing:.02em}
#trs{position:fixed;inset:0;z-index:9200;background:#050403;display:flex;align-items:center;justify-content:center;overflow:hidden}
#trs .trw{position:relative;aspect-ratio:756/1344;height:min(100vh,calc(100vw*1344/756));background:url(trophees/salle.webp) center/100% 100% no-repeat}
#trs .trbar{position:fixed;left:0;right:0;top:0;z-index:3;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;background:linear-gradient(180deg,rgba(0,0,0,.8),transparent)}
#trs .trbar h2{margin:0;flex:1;white-space:nowrap;font:400 clamp(14px,4.4vw,18px) 'Dela Gothic One',Oswald,sans-serif;color:#f5c451;letter-spacing:.03em;text-shadow:0 2px 0 #000}
#trs .trbar button{background:rgba(0,0,0,.6);border:1px solid #c9a24a;color:#f5c451;border-radius:999px;font:700 13px Inter,sans-serif;padding:7px 11px;cursor:pointer}
#trs .slot{position:absolute;transform:translate(-50%,-100%);background:none;border:0;padding:0;cursor:pointer;display:flex;justify-content:center}
#trs .slot .trf{height:100%}#trs .slot .q{position:absolute;top:28%;left:50%;transform:translateX(-50%);color:#c9a24a;font:800 16px Inter,sans-serif;opacity:.8}
#trs .trn{position:fixed;left:0;right:0;bottom:0;z-index:3;text-align:center;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 14px);color:#f6efe2;font:600 13px Inter,sans-serif;background:linear-gradient(0deg,rgba(0,0,0,.85),transparent)}
#trs .trvb{display:block;margin:0 auto 8px;background:rgba(0,0,0,.6);border:1px solid #c9a24a;color:#f5c451;border-radius:999px;font:700 13px Inter,sans-serif;padding:8px 14px;cursor:pointer}
#hw .trbig{height:150px;display:flex;justify-content:center;margin:4px 0 8px}#hw .trbig .trf{height:150px}`;document.head.appendChild(st)})();

function trSalle(){document.getElementById('trs')?.remove();const el=document.createElement('div');el.id='trs';el.setAttribute('role','dialog');el.setAttribute('aria-label','Salle des trophées');
 const Y=[22.9,39.2,55.6,72.1],X=[26.5,50,73.4];let h='';
 trVitrine().forEach((t,i)=>{const lv=trLvOf(t),hid=t.sec&&!lv,m=TRIMG[t.id];
  h+=`<button class="slot" data-tr="t" data-i="${TRO.indexOf(t)}" style="left:${X[i%3]}%;top:${Y[Math.floor(i/3)]}%;height:10.5%;width:24%" aria-label="${esc(hid?'Trophée secret':t.n)}">${m?trFig(m,lv,t.sec):`<span style="font-size:30px">${t.ic}</span>`}${hid?'<b class="q">?</b>':''}</button>`});
 const bx=(typeof BUSTX!=='undefined'?BUSTX:[]).slice(0,3),nb=bx.length+(APP==='gym'?1:0),xs=Array.from({length:nb},(_,i)=>50+(i-(nb-1)/2)*20);let j=0;
 bx.forEach(([k,lab])=>{h+=`<button class="slot" data-tr="b" data-k="${esc(k)}" style="left:${xs[j++]}%;top:78.6%;height:6.2%;width:15%" aria-label="${trLiftWord()} ${esc(lab)}">${trFig(trLift(k),trBustLv(k))}</button>`});
 if(APP==='fre')h+=`<button class="slot" data-tr="f" style="left:50%;top:95.5%;height:14%;width:30%;filter:drop-shadow(0 0 18px rgba(245,196,81,.35))" aria-label="Buste de Fré">${trFig('buste_fre',trFreLv())}</button>`;
 if(APP==='gym')h+=`<button class="slot" data-tr="c" style="left:${xs[j]}%;top:78.6%;height:6.2%;width:15%" aria-label="Coupe du duel">${trFig('coupe',trCupLv())}</button>`;
 const n=TRO.filter(t=>trLvOf(t)>0).length;
 el.innerHTML=`<div class="trw">${h}</div><div class="trbar"><h2>Salle des trophées</h2><button data-act="troinfo">ⓘ</button><button data-tr="x" aria-label="Fermer">✕</button></div><div class="trn">${TRO.length>12&&!VIEW?`<button class="trvb" data-trv="open">🗂 Choisir ma vitrine · ${TRO.length-12} en réserve</button>`:''}${n}/${TRO.length} débloqués · touche un trophée pour le détail</div>`;
 document.body.appendChild(el);document.body.style.overflow='hidden';try{mtr('salle_trophees')}catch(e){}}
function trDetail(kind,key){document.getElementById('hw')?.remove();const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');let fig,name,d,prog;
 if(kind==='t'){const t=TRO[+key],r=(()=>{try{return troLv(t)}catch(e){return {lv:0,v:0}}})(),hid=t.sec&&!r.lv,nx=t.t[Math.min(r.lv,t.t.length-1)];
  fig=TRIMG[t.id]?trFig(TRIMG[t.id],r.lv,t.sec):`<span style="font-size:60px;line-height:150px">${t.ic}</span>`;name=hid?'Trophée secret':t.n;d=hid?'À toi de le découvrir…':t.d;
  prog=hid?'':r.lv>=t.t.length?(t.sec?'Débloqué !':'Or atteint, le maximum !'):`${r.lv?TRT[r.lv-1].replace(/^./,c=>c.toUpperCase())+' · ':''}${Math.min(r.v,nx)} / ${nx} pour ${t.t.length===1?'le débloquer':TIER[r.lv]}`}
 else if(kind==='b'){const lv=trBustLv(key),n=(()=>{try{return djRecs(key).n}catch(e){return 0}})(),lab=((typeof BUSTX!=='undefined'?BUSTX:[]).find(b=>b[0]===key)||['',''])[1];
  fig=trFig(trLift(key),lv);name=trLiftWord()+' · '+lab.charAt(0)+lab.slice(1).toLowerCase();d=APP==='fre'?'Un trophée par exercice clé, qui monte avec tes records.':'Un buste par exercice clé, qui monte avec tes records.';prog=lv>=3?'Or atteint !':`${n} record${n>1?'s':''} · prochain palier à ${[1,3,6][lv]}`}
 else if(kind==='f'){const lv=trFreLv(),n=trFreN();fig=trFig('buste_fre',lv);name='Le buste de Fré';d='Ton effigie en or, au centre de la salle. Elle monte avec le total de tes records en presse, hip thrust et RDL.';prog=lv>=3?'Or atteint !':`${n} record${n>1?'s':''} au total · prochain palier à ${[1,6,12][lv]}`}
 else{const lv=trCupLv(),v=(()=>{try{return vrRec().v}catch(e){return 0}})();fig=trFig('coupe',lv);name='Coupe du duel';d='Les semaines de duel gagnées.';prog=lv>=3?'Or atteint !':`${v} victoire${v>1?'s':''} · prochain palier à ${[1,3,6][lv]}`}
 el.innerHTML=`<div class="hwbox" style="text-align:center"><div class="trbig">${fig}</div><h2>${esc(name)}</h2><p class="sm">${esc(d)}</p>${prog?`<p class="sm"><b>${esc(prog)}</b></p>`:''}<p class="xs mut">Un trophée gagné ne se perd jamais.</p><button class="btn gold full" data-act="hwclose">OK</button></div>`;
 document.body.appendChild(el)}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-tr]');if(!b)return;ev.preventDefault();ev.stopPropagation();const k=b.dataset.tr;
 if(k==='open')trSalle();else if(k==='x'){document.getElementById('trs')?.remove();document.body.style.overflow=''}else trDetail(k,k==='t'?b.dataset.i:b.dataset.k)},true);

/* les vignettes du mur (Progrès) prennent les images, et un bouton ouvre la salle */
{const _r=troRoom;troRoom=function(){const r=_r.apply(this,arguments);try{
 const w=document.getElementById('grwall')||[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('.troom'));if(!w||w.dataset.trimg)return r;w.dataset.trimg='1';
 const rows=w.querySelectorAll('.troom');
 if(rows[0])[...rows[0].querySelectorAll('.tro')].forEach((d,i)=>{const t=TRO[i];if(!t||!TRIMG[t.id])return;const lv=trLvOf(t);d.querySelector('.i').innerHTML=trFig(TRIMG[t.id],lv,t.sec)+(t.sec&&!lv?'':'');d.setAttribute('data-tr','t');d.dataset.i=i;d.style.cursor='pointer'});
 if(rows[1]&&typeof BUSTX!=='undefined')[...rows[1].querySelectorAll('.tro')].forEach((d,i)=>{const b=BUSTX[i];if(!b)return;d.querySelector('.i').innerHTML=trFig(trLift(b[0]),trBustLv(b[0]));d.setAttribute('data-tr','b');d.dataset.k=b[0];d.style.cursor='pointer'});
 if(rows[2]){const d=rows[2].querySelector('.tro');if(d){d.querySelector('.i').innerHTML=trFig('coupe',trCupLv());d.setAttribute('data-tr','c');d.style.cursor='pointer'}}
 const h2=w.querySelector('h2');const sub=h2&&h2.nextElementSibling;(sub||h2).insertAdjacentHTML('afterend','<button class="trgo" data-tr="open"><span>Entrer dans la salle des trophées ▸</span></button>')}catch(e){try{elLog('trophees '+e.message,'ui','tro')}catch(x){}}return r}}

/* genre (quiz ou menu) : accords des trophées au féminin pour les joueuses Gymonsters, sans changer la liste des trophées */
if(APP==='gym'&&typeof GCFG!=='undefined'&&GCFG&&GCFG.genre==='f'){const M={'Grand buveur':'Grande buveuse','Marcheur':'Marcheuse','Régulier':'Régulière','Recordman':'Recordwoman','Champion':'Championne'};TRO.forEach(t=>{if(M[t.n])t.n=M[t.n]})}
if(APP==='gym'&&typeof rgMenu==='function'){const GENL={h:'Un homme',f:'Une femme','':'Non précisé'};
 const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-rg=wall]')||document.querySelector('#rgm [data-rg=dojo]');if(a&&!document.querySelector('#rgm [data-rg=genre]')){const g=(GCFG&&GCFG.genre)||'';
  a.insertAdjacentHTML('afterend',`<button class="rgmi" data-rg="genre"><span>👤</span><div>Je suis…<small>${GENL[g]} · touche pour changer (accords et buste)</small></div></button>`)}}catch(e){}};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rg=genre]');if(!b)return;e.preventDefault();e.stopPropagation();
  try{const c=JSON.parse(localStorage.getItem('gym_cfg')||'{}'),cur=c.genre||'',nx=cur==='h'?'f':cur==='f'?'':'h';c.genre=nx;c.at=Date.now();localStorage.setItem('gym_cfg',JSON.stringify(c));
   b.querySelector('small').textContent=GENL[nx]+' · enregistré, l’appli se recharge…';setTimeout(()=>location.reload(),900)}catch(x){}},true)}
