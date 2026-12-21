/* ---------- 21 déc. : trois écrans pour le cœur de cible ----------
   1. « Comment gagner des points » : les règles lisibles en 20 secondes (bouton sous le score, accueil et duel).
   2. « Défie un proche » : une seule fois, quand le joueur a un compte mais pas encore d'ami en duel ;
      et l'aura d'or pour celui dont l'ami fait sa première séance.
   3. La carte à partager quand la créature évolue (format story 1080 × 1920). */

/* ---- 1. comment gagner ---- */
function hwOpen(){document.getElementById('hw')?.remove();const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Comment gagner des points');
 const rows=[['Assiduité','290','tes séances, comparées à ton objectif'],['Progression','210','un record, ou une séance faite à 100 %'],['Cardio','150','tes minutes de cardio, comparées à ton objectif'],['Défis de la semaine','120','2 défis, 60 chacun'],['Volume','90','les séances en plus de ton objectif'],['Quêtes','80','5 quêtes validées par jour, et c’est le maximum'],['Bilan','60','ton bilan du week-end']];
 el.innerHTML=`<div class="hwbox"><h2>Comment gagner des points</h2>
 <p class="sm">Chaque semaine, tu as un score sur <b>1000</b>, calculé sur <b>ton propre objectif</b>. Un débutant qui fait 2 séances sur 2 peut battre un expert qui en fait 3 sur 5.</p>
 <div class="hwt">${rows.map(r=>`<div><b>${r[1]}</b><span><i>${r[0]}</i>${r[2]}</span></div>`).join('')}</div>
 <p class="sm"><b>+25</b> pour toi et ton ami par jour où vous vous entraînez tous les deux (5 jours max).</p>
 <h3>Qui gagne ?</h3>
 <p class="sm"><b>Contre l’Ombre</b> : ton double, qui copie ton niveau des 2 dernières semaines. Fais un peu mieux que d’habitude, et tu gagnes.<br><b>Contre un ami</b> : chacun est comparé à son propre niveau. Le plus en progrès gagne, même face à plus fort.</p>
 <h3>Ta créature</h3>
 <p class="sm">Elle évolue avec ton niveau d’XP. L’XP vient surtout du sport : les quêtes et le coffre aident, mais ne remplacent jamais une séance.</p>
 <button class="btn gold full" data-act="hwclose">Compris</button></div>`;
 document.body.appendChild(el)}
document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest)return;if(t.closest('[data-act=hwopen]')){ev.stopPropagation();hwOpen()}else if(t.closest('[data-act=hwclose]')||t.id==='hw'){ev.stopPropagation();document.getElementById('hw')?.remove()}},true);
const hwLink=()=>`<button class="hwlink" data-act="hwopen">Comment gagner des points ?</button>`;
if(APP==='gym'){const _vd=vDuel;vDuel=function(){let h=_vd.apply(this,arguments);try{if(!h.includes('data-act="hwopen"'))h=h.replace(/(<div class="card lgcard">)/,hwLink()+'$1')}catch(e){}return h}}

/* ---- 2. défie un proche + récompense de l'inviteur ---- */
const DPK='gz_defi_proche';
function dpBusy(){return !!(document.getElementById('nz')||document.querySelector('#evo.on')||document.getElementById('rgc')||document.getElementById('qz')||document.getElementById('obp')||document.getElementById('hw')||document.getElementById('cfp')||document.getElementById('vr'))}
function dpShow(code){document.getElementById('dp')?.remove();const el=document.createElement('div');el.id='dp';el.setAttribute('role','dialog');el.setAttribute('aria-label','Défie un proche');
 el.innerHTML=`<div class="hwbox"><h2>Défie un proche</h2>
 <p class="sm">Ton ou ta partenaire, un pote de salle, un collègue : à deux, on tient beaucoup plus longtemps. Votre duel démarre dès qu’il ou elle s’inscrit avec ton code.</p>
 <div class="dpcode"><small>Ton code</small><b>${esc(code)}</b></div>
 <p class="xs mut">🎁 Ton ami reçoit l’Omamori du lien et l’aura d’or. Et toi, l’aura d’or pendant 7 jours dès qu’il fait sa première séance.</p>
 <button class="btn gold full" data-act="dpshare">Envoyer mon code</button><button class="btn ghost full" style="margin-top:8px" data-act="dpclose">Plus tard</button></div>`;
 document.body.appendChild(el)}
async function dpShare(code){const url=location.origin+location.pathname+'?invite='+encodeURIComponent(code),text=`Viens me défier sur Gymonsters ! Mon code : ${code}`;
 try{if(navigator.share){await navigator.share({title:'Gymonsters',text,url});return true}}catch(e){if(e&&e.name==='AbortError')return false}
 try{await navigator.clipboard.writeText(text+' '+url);toast('Code et lien copiés : colle-les dans un message.');return true}catch(e){toast('Ton code : '+code);return false}}
document.addEventListener('click',async ev=>{const t=ev.target;if(!t.closest)return;
 if(t.closest('[data-act=dpclose]')){ev.stopPropagation();document.getElementById('dp')?.remove();try{mtr('defi_proche',{a:'plus_tard'})}catch(e){}}
 else if(t.closest('[data-act=dpshare]')){ev.stopPropagation();const F=window.__FR;const ok=await dpShare((F&&F.code)||'');try{mtr('defi_proche',{a:ok?'envoye':'annule'})}catch(e){}if(ok)document.getElementById('dp')?.remove()}},true);
function dpCheck(){if(APP!=='gym'||VIEW||!ME||/visite/.test(location.pathname))return;let seen=0;try{seen=+localStorage.getItem(DPK)||0}catch(e){}if(seen)return;
 const F=window.__FR;if(!F)return;if(F.list===null){window.__frLoad&&window.__frLoad();return}if((F.list||[]).length){try{localStorage.setItem(DPK,'1')}catch(e){}return}
 if(!F.code||dpBusy()||S.view!=='home')return;try{if(!localStorage.getItem('gym_cfg'))return}catch(e){return}
 try{localStorage.setItem(DPK,'1')}catch(e){}dpShow(F.code)}
async function invRewardCheck(){if(APP!=='gym'||VIEW||!ME||dpBusy())return;const F=window.__FR;if(!F||!Array.isArray(F.list))return;
 for(const f of F.list){const d=F.data&&F.data[f.uid];if(!d||!Array.isArray(d.logs)||!d.logs.length)continue;const k='gz_invrw_'+f.uid;let done=0;try{done=+localStorage.getItem(k)||0}catch(e){}if(done)continue;
  try{localStorage.setItem(k,'1')}catch(e){}
  const day=today(),at=new Date().toISOString(),q={...(S.quests[day]||{})};const id='invrw_'+String(f.uid).slice(0,12);
  if((Array.isArray(q.gift)?q.gift:[]).some(g=>g&&g.id===id))continue;
  q.gift=(Array.isArray(q.gift)?q.gift:[]).concat([{id,item:'a_or',msg:'',from:'parrainage',at}]);S.quests={...S.quests,[day]:q};
  try{szWear('a_or')}catch(e){}try{await put('quests',day,q)}catch(e){}
  try{szModal({gift:1,from:'de parrainage',msg:`${f.name||'Ton ami'} a fait sa première séance. Merci de l’avoir embarqué : l’aura d’or brille sur ta créature pendant 7 jours.`,item:'a_or'})}catch(e){}
  try{mtr('parrainage_recompense')}catch(e){}try{rerender()}catch(e){}return}}
setInterval(()=>{try{dpCheck()}catch(e){}try{invRewardCheck()}catch(e){}},2500);

/* ---- 3. carte à partager à l'évolution ---- */
new MutationObserver(()=>{const ov=document.getElementById('evo');if(!ov||!ov.classList.contains('on'))return;const b=ov.querySelector('[data-act=evoclose]');if(b&&!ov.querySelector('[data-act=evoshare]'))b.insertAdjacentHTML('beforebegin',`<button class="btn full" style="margin-top:10px" data-act="evoshare">📸 Partager mon évolution</button>`)})
 .observe(document.documentElement,{childList:true,subtree:true});
function evoShWrap(c,txt,x,y,maxW,lh){const words=String(txt).split(' ');let line='',ly=y;for(const w of words){const t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){c.fillText(line,x,ly);line=w;ly+=lh}else line=t}if(line)c.fillText(line,x,ly);return ly}
async function evoShareCard(){const ov=document.getElementById('evo');const src=ov&&ov.querySelector('canvas');if(!src)return null;
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14121f');g.addColorStop(.55,'#0b0a12');g.addColorStop(1,'#05050a');c.fillStyle=g;c.fillRect(0,0,W,H);
 const glow=c.createRadialGradient(W/2,880,40,W/2,880,560);glow.addColorStop(0,'rgba(245,196,81,.35)');glow.addColorStop(1,'rgba(245,196,81,0)');c.fillStyle=glow;c.fillRect(0,300,W,1200);
 try{const logo=await new Promise((res)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='logo-day.webp'});if(logo){const lw=760,lh=lw*logo.naturalHeight/logo.naturalWidth;c.drawImage(logo,(W-lw)/2,120,lw,lh)}}catch(e){}
 c.imageSmoothingEnabled=true;c.drawImage(src,(W-760)/2,500,760,760);
 const lines=((ov.querySelector('#evt')||{}).innerText||'').split('\n').filter(Boolean);
 c.textAlign='center';c.fillStyle='#fff';c.font='900 74px Inter, system-ui, sans-serif';let y=evoShWrap(c,lines[0]||'Ma créature a évolué !',W/2,1380,940,86);
 c.fillStyle='#f5c451';c.font='700 48px Inter, system-ui, sans-serif';if(lines[1])y=evoShWrap(c,lines[1],W/2,y+80,940,58);
 let L=0;try{L=lvlAt(xpCalc().all)}catch(e){}c.fillStyle='rgba(255,255,255,.75)';c.font='600 40px Inter, system-ui, sans-serif';if(L)c.fillText('Niveau '+L,W/2,y+80);
 const F=window.__FR,code=F&&F.code;c.fillStyle='#fff';c.font='800 46px Inter, system-ui, sans-serif';c.fillText(code?`Défie-moi sur Gymonsters · code ${code}`:'Viens me défier sur Gymonsters',W/2,1800);
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
document.addEventListener('click',async ev=>{const b=ev.target.closest&&ev.target.closest('[data-act=evoshare]');if(!b)return;ev.stopPropagation();b.disabled=true;
 try{const blob=await evoShareCard();if(!blob){toast('Impossible de préparer la carte.');return}const file=new File([blob],'gymonsters-evolution.png',{type:'image/png'});
  try{mtr('evo_partage')}catch(e){}
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Gymonsters',text:'Ma créature a évolué sur Gymonsters !'});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='gymonsters-evolution.png';document.body.appendChild(a);a.click();a.remove();toast('Carte enregistrée : partage-la en story !')}
 finally{b.disabled=false}},true);

(()=>{const st=document.createElement('style');st.textContent=`
#hw,#dp{position:fixed;inset:0;z-index:99400;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}
.hwbox{background:#15151d;border:2px solid #c9a24a;border-radius:16px;padding:18px;max-width:440px;width:100%;color:#f6efe2;max-height:92vh;overflow:auto}
.hwbox h2{margin:0 0 8px}.hwbox h3{margin:14px 0 4px;font-size:15px}.hwbox .sm{margin:6px 0}
.hwt{display:grid;gap:6px;margin:10px 0}.hwt div{display:grid;grid-template-columns:52px 1fr;gap:10px;align-items:center;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.04)}
.hwt b{font-size:20px;font-weight:900;color:#f5c451;text-align:right}.hwt span{font-size:13px;line-height:1.3;color:#cfc6b4}.hwt i{display:block;font-style:normal;font-weight:700;color:#fff}
.hwlink{display:block;margin:0 auto 12px;background:none;border:0;color:#f5c451;text-decoration:underline;font:600 13.5px Inter,sans-serif;cursor:pointer}
.hwobj{display:block;margin-top:6px;font-size:12.5px;color:var(--mut)}.hwobj b{color:#fff}
.dpcode{text-align:center;border:1px dashed #c9a24a;border-radius:12px;padding:10px;margin:10px 0}.dpcode small{display:block;color:#b9a888;font-size:12px}.dpcode b{font-size:34px;letter-spacing:6px;font-weight:900}`;document.head.appendChild(st)})();
/* ---- 4. accueil, version légère : en haut la créature, puis le score de la semaine avec l'objectif, puis la séance du jour.
   On déplace seulement des blocs existants (rien n'est supprimé) ; la carte des notifications descend en bas. ---- */
function homeLight(){if(APP!=='gym'||VIEW||S.view!=='home')return;const w=document.querySelector('#app .wrap');if(!w)return;
 const kids=[...w.children],panel=kids.find(c=>c.classList.contains('panel')),duel=kids.find(c=>c.classList.contains('rgduel')),cta=kids.find(c=>c.classList.contains('rgcta')),ver=kids.find(c=>c.classList.contains('ver'));
 const notif=kids.find(c=>c.classList.contains('card')&&/Activer les notifications/.test(c.textContent||''));
 if(panel&&duel){panel.after(duel);if(cta)duel.after(cta)}
 if(duel&&!duel.querySelector('.hwobj')){let n=0,O=3;try{n=grWeek(wkStart(today())).n|0;O=grO()}catch(e){}duel.insertAdjacentHTML('beforeend',`<span class="hwobj">Score de la semaine sur 1000 · séances : <b>${n} / ${O}</b></span>`)}
 if(duel&&!(duel.nextElementSibling&&duel.nextElementSibling.classList.contains('hwlink')))duel.insertAdjacentHTML('afterend',hwLink());
 if(notif&&notif!==w.lastElementChild){ver?ver.before(notif):w.appendChild(notif)}}
if(APP==='gym'){const _r=render;render=function(){const x=_r.apply(this,arguments);try{homeLight()}catch(e){}return x}}
window.__ecr={dpShow,dpCheck,hwOpen};window.__dpDbg=()=>{let seen=null,cfg=null;try{seen=localStorage.getItem(DPK);cfg=!!localStorage.getItem('gym_cfg')}catch(e){}return {app:APP,view:S.view,me:!!ME,VIEW:!!VIEW,busy:dpBusy(),seen,cfg,path:location.pathname}};

/* ---- 4. point info des trophées (21 déc. soir) : bouton ⓘ sur le mur des trophées et sur l'étagère du dojo ---- */
function troInfo(){document.getElementById('hw')?.remove();const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Les trophées');
 const lv=t=>{try{return troLv(t)}catch(e){return {lv:0,v:0}}};
 const list=TRO.map(t=>{const r=lv(t),hid=t.sec&&!r.lv,th=t.t.length===1?(t.sec?'Secret · une fois suffit':`Dès ${t.t[0]}`):t.t.map((x,i)=>`<i style="color:${TCOL[i]}">${TIER[i]} ${x}</i>`).join(' · ');
  return `<div class="tri${r.lv?'':' off'}"><span>${hid?'❓':t.ic}</span><div><b>${hid?'Trophée secret':esc(t.n)}</b><small>${hid?'À toi de le découvrir…':esc(t.d)}</small><small>${hid?'':th}</small></div><em>${r.lv?(t.sec?'✓':TIER[r.lv-1]):''}</em></div>`}).join('');
 el.innerHTML=`<div class="hwbox"><h2>Les trophées</h2>
 <p class="sm">Ils récompensent ce que tu fais <b>dans la durée</b>. Un trophée gagné <b>ne se perd jamais</b>, et il s’installe sur l’étagère de ton dojo.</p>
 <h3>3 niveaux</h3><p class="sm">Chaque trophée monte de <b style="color:${TCOL[0]}">Bronze</b> à <b style="color:${TCOL[1]}">Argent</b> puis <b style="color:${TCOL[2]}">Or</b> quand tu atteins le palier suivant.</p>
 <h3>3 familles</h3><p class="sm"><b>Régularité</b> : séances, cardio, eau, pas, sommeil, semaines tenues…<br><b>Records</b> : un buste par exercice clé. Bronze au 1er record, argent à 3, or à 6.<br><b>Duels</b> : la coupe. Bronze dès 1 victoire, argent à 3, or à 6.</p>
 <h3>Le détail</h3><div class="trl">${list}</div>
 <p class="xs mut">Les trophées secrets restent cachés jusqu’au jour où tu les débloques.</p>
 <button class="btn gold full" data-act="hwclose">Compris</button></div>`;
 document.body.appendChild(el)}
(()=>{const st=document.createElement('style');st.textContent=`.trinfo{float:right;margin-top:-2px;background:none;border:1px solid var(--line);color:var(--gold,#f5c451);border-radius:999px;width:28px;height:28px;font:800 15px/1 Georgia,serif;cursor:pointer}
.djinfo{display:inline-block;margin-top:6px;background:rgba(0,0,0,.6);border:1px solid #c9a24a;color:#f5c451;border-radius:999px;font:700 12px Inter,sans-serif;padding:6px 10px;cursor:pointer}
.trl{display:flex;flex-direction:column;gap:6px;margin:6px 0 10px}.tri{display:flex;gap:10px;align-items:center;background:var(--card2,#1a1a1f);border:1px solid var(--line);border-radius:12px;padding:8px 10px}
.tri>span{font-size:24px;width:30px;text-align:center}.tri>div{flex:1;min-width:0}.tri b{display:block;font-size:14px}.tri small{display:block;font-size:11.5px;color:var(--mut);line-height:1.35}.tri small i{font-style:normal;font-weight:700}
.tri em{font-style:normal;font-size:11px;font-weight:800;color:#f5c451}.tri.off>span{filter:grayscale(1);opacity:.55}`;document.head.appendChild(st)})();
document.addEventListener('click',ev=>{const t=ev.target;if(t.closest&&t.closest('[data-act=troinfo]')){ev.preventDefault();ev.stopPropagation();troInfo()}},true);
if(typeof grWall==='function'){const _w=grWall;grWall=function(){return _w.apply(this,arguments).replace('<h2>🏆 Mur des trophées</h2>','<h2>🏆 Mur des trophées<button class="trinfo" data-act="troinfo" aria-label="Comment marchent les trophées">i</button></h2>')}}
if(typeof dojoOpen==='function'){const _o=dojoOpen;dojoOpen=function(){_o.apply(this,arguments);try{const a=document.querySelector('#dojo .djtop>div');if(a&&!a.querySelector('.djinfo'))a.insertAdjacentHTML('beforeend','<button class="djinfo" data-act="troinfo">ⓘ Les trophées</button>')}catch(e){}}}
