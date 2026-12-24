/* mesure d'usage (lot 2) : quelques étapes clés du parcours, sans contenu personnel.
   Les évènements attendent dans le téléphone et partent dans la table « events » une fois connecté. */
const MQK='gm_evq';
/* 24/12 : d'où vient le joueur. Dans le lien : ?src=reddit (ou utm_source=…). Un lien d'invitation compte comme « ami ».
   Le premier canal connu gagne. Sinon, le joueur peut le dire au quiz (facultatif). */
const SRCK='gm_src';
(()=>{try{const q=new URLSearchParams(location.search);let s=(q.get('src')||q.get('utm_source')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24);if(!s&&q.get('invite'))s='ami';if(s&&!localStorage.getItem(SRCK))localStorage.setItem(SRCK,s)}catch(e){}})();
const gmSrc=()=>{try{return localStorage.getItem(SRCK)||(localStorage.getItem('fr_inv')?'ami':'')}catch(e){return ''}};
function mtr(name,data){try{const q=JSON.parse(localStorage.getItem(MQK)||'[]');q.push({name,at:new Date().toISOString(),app:APP,v:VERSION,data:data||{}});localStorage.setItem(MQK,JSON.stringify(q.slice(-200)))}catch(e){}mtrSoon()}
let mtrT=0;function mtrSoon(){clearTimeout(mtrT);mtrT=setTimeout(mtrFlush,4000)}
async function mtrFlush(){try{if(!ME||typeof SB==='undefined'||!SB)return;const q=JSON.parse(localStorage.getItem(MQK)||'[]');if(!q.length)return;
 const {error}=await SB.from('events').insert(q.map(e=>({app:e.app,name:e.name,at:e.at,data:{...e.data,v:e.v}})));if(!error)localStorage.setItem(MQK,'[]')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')mtrFlush()});
setInterval(mtrFlush,30000);
/* retour : une fois par jour */
(()=>{const k='gm_evday',t=new Date().toISOString().slice(0,10);try{if(localStorage.getItem(k)!==t){localStorage.setItem(k,t);mtr('open')}}catch(e){}})();
{const _p=put;put=async function(col,id,data){const r=await _p.apply(this,arguments);try{
 if(col==='logs'&&data&&data.status==='done'&&!(mtrDone[id])){mtrDone[id]=1;mtr('session_done',{n:doneLogs().length,act:!!data.act})}
 else if(col==='logs'&&data&&data.status==='draft'&&!mtrStart[id]){mtrStart[id]=1;mtr('session_start',{day:data.day||''})}}catch(e){}return r}}
const mtrDone={},mtrStart={};
{const _c=rgOpenChest;rgOpenChest=async function(){const r=await _c.apply(this,arguments);try{mtr('chest_open')}catch(e){}return r}}
