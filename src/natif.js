/* ---------- appli mobile (Capacitor) : rappels programmés sur le téléphone ----------
   Dans l'appli installée depuis un store, les notifications web ne marchent pas.
   On programme donc les rappels sur le téléphone lui-même, sans serveur :
   - 2 jours sans ouvrir l'appli : un rappel à 18 h 30 ;
   - 4 jours sans ouvrir l'appli : un deuxième rappel à 18 h 30 ;
   - chaque dimanche à 18 h : la fin du duel de la semaine.
   À chaque ouverture, on annule et on reprogramme : un joueur actif ne reçoit que le rappel du dimanche.
   Rien pendant une pause, jamais la nuit, deux par jour au maximum. */
const NAT_IDS=[101,102,103,104];
const natOn=()=>{try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications)}catch(e){return false}};
const natLN=()=>Capacitor.Plugins.LocalNotifications;
let NAT_PERM='default';
function natAt(days,h,m){const d=new Date();d.setDate(d.getDate()+days);d.setHours(h,m,0,0);return d}
function natSunday(){const d=new Date();let add=(7-d.getDay())%7;const s=natAt(add,18,0);if(s<=new Date())return natAt(add+7,18,0);return s}
function natPaused(){try{return typeof pzNow==='function'&&!!pzNow()}catch(e){return false}}
async function natSched(){if(!natOn()||NAT_PERM!=='granted'||VIEW||!ME)return;try{
 const LN=natLN();await LN.cancel({notifications:NAT_IDS.map(id=>({id}))});
 if(natPaused())return;
 const list=[
  {id:101,title:'Ta créature t’attend',body:'Deux jours sans séance. Une séance courte suffit pour reprendre l’avantage sur ton Ombre.',schedule:{at:natAt(2,18,30),allowWhileIdle:true}},
  {id:102,title:'Ton Ombre prend de l’avance',body:'Elle s’entraîne pendant que tu te reposes. Une séance et tu reprends la main.',schedule:{at:natAt(4,18,30),allowWhileIdle:true}},
  {id:103,title:'Dernier jour du duel',body:'Ton duel contre l’Ombre se termine ce soir. Une séance peut encore tout changer.',schedule:{at:natSunday(),allowWhileIdle:true}}];
 try{if(localStorage.getItem(LK+'_j1fin')===today())list.push({id:104,title:'Le gardien s’est réveillé',body:'Il t’attend au fond de la jungle. Ouvre ton dojo pour le rencontrer.',schedule:{at:natAt(1,18,0),allowWhileIdle:true}})}catch(e){}
 await LN.schedule({notifications:list});
}catch(e){try{elLog('Rappels natifs : '+((e&&e.message)||e),'push','natif')}catch(_){}}}
async function natPerm(){if(!natOn())return NAT_PERM;try{const r=await natLN().checkPermissions();const d=r&&r.display;NAT_PERM=d==='granted'?'granted':d==='denied'?'denied':'default'}catch(e){}return NAT_PERM}
async function natAsk(silent){try{const r=await natLN().requestPermissions();const d=r&&r.display;NAT_PERM=d==='granted'?'granted':d==='denied'?'denied':'default';
 if(NAT_PERM==='granted'){await natSched();if(!silent){toast('Rappels activés 🔔');rerender()}try{mtr('notif_natif',{ok:1})}catch(e){}}
 else if(!silent){toast('Rappels refusés. Tu pourras les réactiver dans les Réglages du téléphone.');rerender()}
}catch(e){try{elLog('Rappels natifs : '+((e&&e.message)||e),'push','natif')}catch(_){}if(!silent)toast('Impossible d’activer les rappels ici.')}}
if(natOn()){
 (async()=>{await natPerm();let n=0;const go=()=>{if(ME){natSched();try{rerender()}catch(e){}return}if(++n<60)setTimeout(go,2000)};go()})();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')natSched()});
}

/* ---------- liens qui ouvrent l'appli : invitation et source ----------
   gymonsters://invite/CODE ou https://<domaine>/gym.html?invite=CODE&src=carte (une fois le domaine relié à l'appli).
   On range le code comme le fait la version web : le duel démarre tout seul dès que le joueur est connecté. */
function natLink(u){try{if(!u)return;const url=new URL(u);let inv=url.searchParams.get('invite')||'',src=url.searchParams.get('src')||'';
 if(!inv&&/^gymonsters:$/i.test(url.protocol)){const parts=(url.host+url.pathname).split('/').filter(Boolean);if(parts[0]==='invite'&&parts[1])inv=parts[1]}
 inv=inv.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);src=src.toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,24)||(inv?'ami':'');
 if(src)try{if(!localStorage.getItem('gm_src'))localStorage.setItem('gm_src',src)}catch(e){}
 if(inv.length>=6){try{localStorage.setItem('fr_inv',inv)}catch(e){}const F=window.__FR;if(F){F.inv=inv;F.auto=0;F.at=0}try{window.__frLoad&&window.__frLoad()}catch(e){}try{toast('Code d’invitation '+inv+' reçu : ton duel démarre dès que tu es connecté.',4000)}catch(e){}try{rerender()}catch(e){}}
}catch(e){}}
try{if(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.App){const A=Capacitor.Plugins.App;
 A.addListener('appUrlOpen',ev=>natLink(ev&&ev.url));A.getLaunchUrl().then(r=>natLink(r&&r.url)).catch(()=>{})}}catch(e){}
