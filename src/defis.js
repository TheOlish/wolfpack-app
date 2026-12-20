/* ---------- défis de la ligue (Gymonsters) : inviter un joueur, il accepte ou refuse, le duel démarre le lundi suivant ---------- */
const DF={list:null,at:0,busy:0,shown:0};
async function dfLoad(force){if(VIEW||typeof SB==='undefined'||!SB||!ME||DF.busy)return;if(!force&&Date.now()-DF.at<60e3)return;DF.busy=1;DF.at=Date.now();
 try{const {data,error}=await SB.rpc('challenges_mine');if(!error&&Array.isArray(data)){const was=JSON.stringify(DF.list);DF.list=data;
  const inc=data.filter(x=>x.dir==='in');if(inc.length&&!DF.shown){DF.shown=1;toast(`${inc[0].name||'Un joueur'} te défie ! Réponds dans l’onglet Duel.`,4500)}
  if(was!==JSON.stringify(data)&&S.view==='duel')rerender()}}catch(e){}DF.busy=0}
const dfNextMon=()=>addD(wkStart(today()),7);
const dfFriend=u=>((window.__FR&&window.__FR.list)||[]).some(f=>f.uid===u);
function dfBtn(r){if(APP!=='gym'||VIEW||!r||r.app!=='gym'||!r.uid||r.uid===ME)return '';
 if(dfFriend(r.uid))return '<span class="dfst">En duel</span>';
 const p=(DF.list||[]).find(x=>x.uid===r.uid);
 if(p&&p.dir==='out')return `<button class="dfb off" data-act="dfcancel" data-u="${r.uid}">Invité · annuler</button>`;
 if(p&&p.dir==='in')return '<span class="dfst hot">Te défie</span>';
 return `<button class="dfb" data-act="dfsend" data-u="${r.uid}" data-n="${esc(r.name||'')}">Défier</button>`}
function dfInHTML(){return (DF.list||[]).filter(x=>x.dir==='in').map(x=>`<div class="card dfin"><h2>⚔️ ${esc(x.name||'Un joueur')} te défie</h2><p class="sm" style="margin:0 0 10px">Si tu acceptes, votre duel commence le ${fmtD(dfNextMon())}, avec le score sur 1000 : chacun est jugé sur son propre objectif.</p><div style="display:flex;gap:8px"><button class="btn" style="flex:1" data-act="dfyes" data-u="${x.uid}">Accepter</button><button class="btn ghost" style="flex:1" data-act="dfno" data-u="${x.uid}">Refuser</button></div></div>`).join('')}
if(APP==='gym'){
 {const _v=vDuel;vDuel=function(){let h=_v.apply(this,arguments);try{dfLoad();const add=dfInHTML();if(add){const m=h.match(/<div class="top">[\s\S]*?<\/div>/);h=m?h.replace(m[0],m[0]+add):add+h}}catch(e){}return h}}
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-act^=df]');if(!b||VIEW)return;const a=b.dataset.act;if(!['dfsend','dfyes','dfno','dfcancel'].includes(a))return;e.preventDefault();e.stopPropagation();
  const u=b.dataset.u;b.disabled=true;
  try{if(a==='dfsend'){const {data,error}=await SB.rpc('challenge_send',{target:u});if(error)toast('Pas de réseau ? Réessaie dans un instant.');else if(data&&data.err)toast(data.err,4000);else toast(`Invitation envoyée à ${b.dataset.n||'ce joueur'}. S’il accepte, votre duel commence lundi.`,4500)}
   else if(a==='dfcancel'){await SB.rpc('challenge_cancel',{target:u});toast('Invitation annulée.')}
   else{const yes=a==='dfyes';const {data,error}=await SB.rpc('challenge_answer',{sender:u,accept:yes});if(error)toast('Pas de réseau ? Réessaie dans un instant.');else if(data&&data.err)toast(data.err,4000);else toast(yes?`Défi accepté : votre duel commence le ${fmtD(data.starts||dfNextMon())}.`:'Défi refusé.',4500);if(yes&&window.__frLoad)await window.__frLoad(true)}}catch(err){}
  await dfLoad(true);try{lgLoad(true)}catch(err){}rerender()},true);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')dfLoad(true)});
 setTimeout(()=>{try{dfLoad()}catch(e){}},4000);
 (()=>{const st=document.createElement('style');st.textContent=`
.dfb{appearance:none;margin-top:4px;border:1px solid var(--acc);background:color-mix(in srgb,var(--acc) 18%,transparent);color:#fff;font:800 11.5px Inter,sans-serif;padding:4px 10px;border-radius:999px;cursor:pointer}
.dfb.off{border-color:var(--line);background:none;color:var(--mut)}.dfst{display:inline-block;margin-top:4px;font:800 11px Inter,sans-serif;color:var(--mut)}.dfst.hot{color:#f5c451}
.dfin{border-color:#f5c451!important;background:linear-gradient(160deg,rgba(245,196,81,.12),var(--card) 60%)!important}`;document.head.appendChild(st)})();
}
