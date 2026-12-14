/* ---------- journal d'erreurs ----------
   Garde les 20 dernières erreurs de l'appli dans la ligne state 'errlog' du joueur (rien d'autre ne réagit à cette clé).
   Messages nettoyés : pas d'adresse web complète (seulement le nom du fichier), pas d'e-mail. Envoi au plus toutes les 10 s. */
const ELK='gm_errlog',EL_NOISE=/ResizeObserver|^Script error\.?$|Failed to fetch|NetworkError|Load failed|AbortError|The operation was aborted/i;
const elClean=x=>String(x==null?'':x).replace(/https?:\/\/[^\s)'"]+/g,u=>{try{return new URL(u).pathname.split('/').pop()||'url'}catch(e){return 'url'}}).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'@').slice(0,300);
const elUA=()=>{const u=navigator.userAgent;const d=/iPhone|iPad/.test(u)?'iOS':/Android/.test(u)?'Android':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':'autre';
 const b=/CriOS|Chrome\/(\d+)/.test(u)?'Chrome':/FxiOS|Firefox/.test(u)?'Firefox':/Safari/.test(u)?'Safari':'autre';const v=(u.match(/(?:Version|Chrome|CriOS|Firefox)\/(\d+)/)||[])[1]||'';
 return d+' '+b+(v?' '+v:'')+(matchMedia&&matchMedia('(display-mode: standalone)').matches?' (installée)':'')};
let EL_T=0,EL_W=null;
function elRead(){try{return JSON.parse(localStorage.getItem(ELK)||'[]')}catch(e){return []}}
function elLog(msg,src,kind){try{msg=elClean(msg);if(!msg||EL_NOISE.test(msg))return;src=elClean(src);
 const L=elRead(),last=L.find(x=>x.m===msg&&x.s===src);
 if(last){last.n=(last.n||1)+1;last.t=new Date().toISOString()}
 else L.push({t:new Date().toISOString(),m:msg,s:src,k:kind||'err',v:typeof VERSION!=='undefined'?VERSION:'',a:typeof APP!=='undefined'?APP:'',ua:elUA(),vw:(typeof S!=='undefined'&&S&&S.view)||''});
 L.sort((a,b)=>a.t.localeCompare(b.t));localStorage.setItem(ELK,JSON.stringify(L.slice(-20)));elFlush()}catch(e){}}
function elFlush(){if(EL_W)return;const w=Math.max(0,10000-(Date.now()-EL_T));EL_W=setTimeout(async()=>{EL_W=null;
 try{if(typeof SB==='undefined'||!SB||typeof ME==='undefined'||!ME)return;EL_T=Date.now();
  await SB.from('state').upsert({owner:ME,key:'errlog',data:{list:elRead(),at:new Date().toISOString()}},{onConflict:'owner,key'})}catch(e){}},w)}
window.addEventListener('error',e=>{const src=e.filename?e.filename+':'+(e.lineno||0)+':'+(e.colno||0):'';elLog(e.message||(e.error&&e.error.message)||'erreur',src,'err')});
window.addEventListener('unhandledrejection',e=>{const r=e.reason;elLog(r&&(r.message||r.toString&&r.toString())||'promesse rejetée',r&&r.stack?String(r.stack).split('\n')[1]||'':'','promesse')});
setTimeout(()=>{if(elRead().length)elFlush()},8000);
