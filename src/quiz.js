/* ---------- quiz de départ : choisir sa créature (Gymonsters) ---------- */
const QZA={
 paresseux:{n:'Le Paresseux',t:'Lent mais inarrêtable. Pour ceux qui repoussent à demain… et qui finissent par tout casser.'},
 gorille:{n:'Le Gorille',t:'La masse et la puissance. Prendre du muscle, séance après séance.'},
 loup:{n:'Le Loup',t:'La force brute. Des charges lourdes et un esprit de meute.'},
 lapin:{n:'Le Lapin',t:'Se remettre en forme en douceur, avec de la régularité.'},
 panthere:{n:'La Panthère',t:'Explosive et agile. Des séances vives et intenses.'},
 aigle:{n:'L’Aigle',t:'L’endurance. Courir loin et voir loin.'},
 requin:{n:'Le Requin',t:'Infatigable, toujours en mouvement.'},
 taureau:{n:'Le Taureau',t:'Des jambes et des fessiers en acier.'}};
const QZQ=[
 {q:'Où tu t’entraînes le plus ?',o:[['À la maison',{paresseux:3,lapin:2}],['En salle',{gorille:2,loup:2,taureau:1}],['Dehors',{aigle:3,panthere:1}],['Un peu partout',{paresseux:2,panthere:1,lapin:1}]]},
 {q:'Ton objectif n°1 ?',o:[['Prendre du muscle',{gorille:3,taureau:1,paresseux:1}],['Gagner en force',{loup:3,gorille:1}],['Perdre du gras',{lapin:2,requin:1,aigle:1}],['Être en forme et souple',{paresseux:2,lapin:2,panthere:1}],['Courir plus longtemps',{aigle:3,requin:2}]]},
 {q:'Ce qui te freine le plus ?',o:[['Je repousse toujours à demain',{paresseux:4}],['Le manque de temps',{lapin:1,panthere:1}],['La fatigue',{paresseux:1,requin:1}],['Je ne sais pas quoi faire',{lapin:2,gorille:1}]]},
 {q:'Ton style ?',o:[['Calme et régulier',{paresseux:2,requin:1}],['Explosif',{panthere:3}],['Compétiteur',{loup:2,gorille:1,taureau:1}],['À mon rythme',{lapin:2,paresseux:1}]]}];
const QZ={i:0,sc:{}};
const qzWait=()=>!qzAvatar();
function qzAvatar(){try{const a=localStorage.getItem('drl_avatar');if(a)return a}catch(e){}try{const L=lload();const a=L.state&&L.state.avatar&&L.state.avatar.a;if(a){localStorage.setItem('drl_avatar',a);location.reload();return a}}catch(e){}return ''}
function qzShow(){if(document.getElementById('qz'))return;const el=document.createElement('div');el.id='qz';el.setAttribute('role','dialog');el.setAttribute('aria-label','Choisis ta créature');document.body.appendChild(el);QZ.i=0;QZ.sc={};qzStep()}
function qzStep(){const el=document.getElementById('qz');if(!el)return;
 if(QZ.i<QZQ.length){const Q=QZQ[QZ.i];
  el.innerHTML=`<div class="qzbox"><div class="qzhd"><img src="nz-pense.webp" alt=""><div><span class="nzname">MAÎTRE NEZUMI</span><p>${QZ.i?'':'Avant d’entrer au dojo, trouvons la créature qui te ressemble. '}Question ${QZ.i+1} sur ${QZQ.length}.</p></div></div>
  <h2>${esc(Q.q)}</h2>${Q.o.map(([t],k)=>`<button class="qzo" data-qz="${k}">${esc(t)}</button>`).join('')}</div>`;return}
 const top=Object.entries(QZ.sc).sort((a,b)=>b[1]-a[1]).map(([k])=>k);for(const k of Object.keys(QZA))if(!top.includes(k))top.push(k);const best=top.slice(0,3);
 el.innerHTML=`<div class="qzbox"><div class="qzhd"><img src="nz-content.webp" alt=""><div><span class="nzname">MAÎTRE NEZUMI</span><p>Voilà les 3 créatures qui te ressemblent le plus. À toi de choisir : elle grandira avec chacune de tes séances.</p></div></div>
 ${best.map((k,i)=>`<button class="qzc" data-qzc="${k}"><img src="dojo-${k}.jpg" alt=""><span><b>${i?'':'<em>Le plus proche</em>'}${esc(QZA[k].n)}</b><small>${esc(QZA[k].t)}</small></span></button>`).join('')}
 <p class="xs" style="opacity:.7;margin:10px 2px 0">Ton programme maison aux haltères reste le même. La créature, c’est ton style et ton dojo.</p></div>`}
async function qzPick(k){try{localStorage.setItem('drl_avatar',k)}catch(e){}try{await put('state','avatar',{a:k,at:today()})}catch(e){}
 try{if(!S.logs.length&&S.cfg.start!==today()){const cfg={...S.cfg,start:today()};S.cfg=cfg;await put('config','main',cfg)}}catch(e){}
 const el=document.getElementById('qz');if(el)el.innerHTML=`<div class="qzbox" style="text-align:center"><img src="dojo-${k}.jpg" alt="" style="width:100%;border-radius:12px;max-height:46vh;object-fit:cover"><h2 style="margin:14px 0 4px">${esc(QZA[k].n)} !</h2><p class="sm">Ton dojo est prêt. Entrons.</p></div>`;
 setTimeout(()=>location.reload(),1600)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-qz],[data-qzc]');if(!b)return;e.preventDefault();e.stopPropagation();
 if(b.dataset.qzc)return qzPick(b.dataset.qzc);const Q=QZQ[QZ.i],add=Q.o[+b.dataset.qz][1];for(const [k,v] of Object.entries(add))QZ.sc[k]=(QZ.sc[k]||0)+v;QZ.i++;qzStep()},true);
(()=>{const st=document.createElement('style');st.textContent=`#qz{position:fixed;inset:0;z-index:9600;background:radial-gradient(circle at 50% 0%,#20301f,#0b0d0b 70%);overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 24px)}
#qz .qzbox{max-width:440px;margin:0 auto}#qz .qzhd{display:flex;gap:10px;align-items:flex-end;margin-bottom:14px}#qz .qzhd img{width:84px;height:84px;object-fit:contain;flex:none}
#qz .qzhd>div{flex:1;background:linear-gradient(180deg,#221a12,#140f0a);border:2px solid #c9a24a;border-radius:14px;padding:14px 12px 10px;position:relative;color:#f6efe2}
#qz .nzname{position:absolute;top:-11px;left:12px;background:#c9a24a;color:#1a1208;font:900 10px/1 Inter,sans-serif;letter-spacing:.14em;padding:5px 8px;border-radius:6px}#qz .qzhd p{margin:0;font:500 14px/1.4 Inter,sans-serif}
#qz h2{font-size:22px;margin:6px 2px 12px;color:#f6efe2}
#qz .qzo{display:block;width:100%;text-align:left;margin:8px 0;padding:15px 16px;border-radius:12px;border:1.5px solid rgba(201,162,74,.55);background:rgba(255,255,255,.04);color:#f6efe2;font:700 16px Inter,sans-serif;cursor:pointer}
#qz .qzo:active{background:rgba(245,196,81,.18)}
#qz .qzc{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;width:100%;text-align:left;margin:10px 0;padding:8px;border-radius:14px;border:1.5px solid rgba(201,162,74,.55);background:rgba(255,255,255,.04);color:#f6efe2;cursor:pointer}
#qz .qzc img{width:96px;height:120px;object-fit:cover;border-radius:10px}#qz .qzc b{display:block;font-size:18px}#qz .qzc em{display:block;font-style:normal;font-size:10px;letter-spacing:.14em;color:#f5c451;margin-bottom:2px}#qz .qzc small{display:block;font-size:13px;line-height:1.35;opacity:.8;margin-top:3px}`;document.head.appendChild(st)})();
/* affiché après l'écran d'accueil et la connexion, avant la visite de Nezumi */
(()=>{let n=0;const go=()=>{n++;if(VIEW)return;if(qzAvatar())return;
 if(ME&&!document.getElementById('acc')&&!document.querySelector('#evo.on'))qzShow();else if(n<900)setTimeout(go,800)};setTimeout(go,1200)})();
{const _bp=bootPopup;bootPopup=function(){if(!qzAvatar())return;return _bp()}}
