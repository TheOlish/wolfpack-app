/* appli mobile (Capacitor) : les liens des e-mails (confirmation, mot de passe) ouvrent la version web, l'appli n'a pas d'adresse joignable */
function isNat(){try{return !!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){return false}}
function webRet(){try{if(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())return 'https://theolish.github.io/wolfpack-app/gym.html'}catch(e){}return location.origin+location.pathname}
/* bonus d'effort : exo en plus +15 (max 2), cardio en plus +25 (max 1) */
function bonusOf(l){const ex=(l.extra||[]).filter(e=>doneSets(e).length).length,cd=Math.max(0,(l.cardio||[]).filter(c=>num(c.q)>0).length-1);return Math.min(30,ex*15)+Math.min(25,cd*25)}
/* ---------- cloud (Supabase) : synchro automatique entre les deux apps ---------- */
const SB_URL='https://gaiclzklhbkxpjgduoxw.supabase.co',SB_KEY='sb_publishable_qFwyTCnZDOAdvEJH6di1uw_9O3esvUe';
let SB=null,ME=null,TGT=null,OTHER=null,VIEW=false;
const Q_KEY=LK+'_q';
function qload(){try{return JSON.parse(localStorage.getItem(Q_KEY))||[]}catch(e){return []}}
function qsave(a){try{localStorage.setItem(Q_KEY,JSON.stringify(a))}catch(e){}}
function cRow(o){
 if(o.col==='logs')return ['logs',{id:o.id,owner:ME,data:o.data,updated_at:new Date().toISOString()},'id'];
 if(o.col==='checkins'||o.col==='quests')return [o.col,{owner:ME,date:o.id,data:o.data},'owner,date'];
 return ['state',{owner:ME,key:o.col==='config'?'config':o.id,data:o.data},'owner,key'];
}
async function cOp(o){
 if(o.del){const {error}=await SB.from('logs').delete().eq('id',o.id);if(error)throw error;return}
 const [t,r,oc]=cRow(o);const {error}=await SB.from(t).upsert(r,{onConflict:oc});if(error)throw error;
}
let qBusy=false;
async function qflush(){if(!SB||!ME||VIEW||qBusy)return;qBusy=true;
 try{let a=qload();while(a.length){try{await cOp(a[0])}catch(e){try{const m=(e&&(e.message||e.code))||String(e);if(navigator.onLine!==false)elLog('Sauvegarde '+(a[0]&&a[0].col)+' : '+m,'sync','save')}catch(_){}break}a=qload();a.shift();qsave(a)}}finally{qBusy=false}}
function qpush(o){if(VIEW)return;const a=qload().filter(x=>!(x.col===o.col&&x.id===o.id));a.push(o);qsave(a);qflush();pubSoon()}
function applyOp(L,o){if(o.del){if(L[o.col])delete L[o.col][o.id];return}if(o.col==='config')L.config=o.data;else{L[o.col]=L[o.col]||{};L[o.col][o.id]=o.data}}
async function put(col,id,data){
 if(VIEW){toast('Lecture seule : ce sont les données de '+APP_WHO+'.');return}
 const L=lload();applyOp(L,{col,id,data});lsave(L);lapply();qpush({col,id,data});
}
async function del(col,id){if(VIEW)return;const L=lload();applyOp(L,{col,id,del:1});lsave(L);lapply();qpush({col,id,del:1})}
async function pull(owner){
 const rs=await Promise.all(['logs','checkins','quests','state'].map(t=>SB.from(t).select('*').eq('owner',owner)));
 for(const r of rs)if(r.error)throw r.error;const [lg,ck,qs,st]=rs.map(r=>r.data||[]);
 const L={logs:{},checkins:{},quests:{},state:{}};
 lg.forEach(r=>L.logs[r.id]=r.data);ck.forEach(r=>L.checkins[r.date]=r.data);qs.forEach(r=>L.quests[r.date]=r.data);
 st.forEach(r=>{if(r.key==='config')L.config=r.data;else if(r.key!=='duel')L.state[r.key]=r.data});
 return L;
}
async function sync(){if(!SB||!TGT)return;
 try{let L=await pull(TGT);
  if(!VIEW){const loc=lload();
   if(!Object.keys(L.logs).length&&Object.keys(loc.logs||{}).length){ /* 1re connexion : on envoie ce qui est sur le téléphone */
    for(const [id,d] of Object.entries(loc.logs||{}))qpush({col:'logs',id,data:d});
    for(const [id,d] of Object.entries(loc.checkins||{}))qpush({col:'checkins',id,data:d});
    for(const [id,d] of Object.entries(loc.quests||{}))qpush({col:'quests',id,data:d});
    for(const [id,d] of Object.entries(loc.state||{}))qpush({col:'state',id,data:d});
    if(loc.config)qpush({col:'config',id:'main',data:loc.config});
   }
   for(const o of qload())applyOp(L,o);
  }
  lsave(L);lapply();
 }catch(e){toast('Hors connexion : tes données restent sur le téléphone.')}
 if(S.view!=='sess')rerender();
}
let pubT=null;function pubSoon(){clearTimeout(pubT);pubT=setTimeout(pubDuel,1200)}
async function pubDuel(){if(!SB||!ME||VIEW)return;try{await SB.from('state').upsert({owner:ME,key:'duel',data:duelMine()},{onConflict:'owner,key'})}catch(e){}}
async function loadOpp(){if(!OTHER)return;try{const {data}=await SB.from('state').select('data').eq('owner',OTHER.user_id).eq('key','duel').maybeSingle();if(data)setOpp(data.data,false)}catch(e){}}
function listen(){
 if(OTHER)SB.channel('duel-'+OTHER.user_id).on('postgres_changes',{event:'*',schema:'public',table:'state',filter:'owner=eq.'+OTHER.user_id},p=>{const r=p.new;if(r&&r.key==='duel')setOpp(r.data,true)}).subscribe();
 if(VIEW)SB.channel('view-'+TGT).on('postgres_changes',{event:'*',schema:'public',table:'logs',filter:'owner=eq.'+TGT},()=>{clearTimeout(S.vT);S.vT=setTimeout(sync,800)}).subscribe();
}
function errFr(e){const m=(e&&e.message)||'';
 if(/Invalid login/i.test(m))return 'Email ou mot de passe incorrect.';
 if(/already registered|already exists/i.test(m))return 'Ce compte existe déjà : clique sur « Me connecter ».';
 if(/not confirmed/i.test(m))return 'Confirme d’abord ton email : clique sur le lien reçu par mail, puis reviens ici.';
 if(/rate limit|only request this after/i.test(m))return 'Un mail vient déjà de partir : regarde ta boîte (et les spams) avant de réessayer.';
 if(/Password should be/i.test(m))return 'Mot de passe trop court (6 caractères minimum).';
 if(/valid email|invalid format/i.test(m))return 'Cet email n’a pas l’air valide.';
 return m||'Ça n’a pas marché, réessaie.'}
function loginView(msg){const ov=$('#evo');
 ov.innerHTML=`<div class="news"><span class="badge go">CONNEXION</span><h2 style="margin:10px 0 6px">${esc(APP_TITLE)}</h2>
 <p class="sm mut" style="margin:0 0 12px">Une seule fois sur ce téléphone. Ensuite tout se synchronise tout seul, et le duel se met à jour en direct.</p>
 <input id="lg_e" type="email" autocomplete="email" inputmode="email" placeholder="Email" style="width:100%;margin-bottom:8px">
 <input id="lg_p" type="password" autocomplete="current-password" placeholder="Mot de passe (6 caractères min.)" style="width:100%;margin-bottom:12px">
 <button class="btn full" data-act="lgin">Me connecter</button>
 <button class="btn ghost full" style="margin-top:8px" data-act="lgup">Première fois : créer le compte ${esc(APP_FOR)}</button>
 <p id="lg_m" class="sm" style="margin:12px 0 0">${msg||''}</p></div>`;
 ov.classList.add('on')}
let _lgBusy=0;
async function doLogin(up){if(_lgBusy)return;const e=$('#lg_e').value.trim(),p=$('#lg_p').value,m=$('#lg_m');
 /* le message s'affiche sous les boutons : on le met en évidence et on le fait défiler à l'écran */
 if(m&&!m.dataset.vis){m.dataset.vis=1;m.style.cssText+=';font-weight:600;color:#ffd166;font-size:15px';new MutationObserver(()=>{if(m.textContent.trim())try{m.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}}).observe(m,{childList:true,characterData:true,subtree:true})}
 _lgBusy=1;try{await _doLogin(up,e,p,m)}finally{_lgBusy=0}}
async function _doLogin(up,e,p,m){
 if(!e||p.length<6){m.textContent='Entre ton email et un mot de passe de 6 caractères minimum.';return}
 m.textContent='Un instant…';
 const r=up?await SB.auth.signUp({email:e,password:p,options:{emailRedirectTo:webRet()}}):await SB.auth.signInWithPassword({email:e,password:p});
 if(r.error){if(/not confirmed/i.test(r.error.message||'')&&typeof cfPop==='function'){m.textContent='';cfPop(e,'notconf');return}if(up&&/only request this after|rate limit/i.test(r.error.message||'')&&typeof cfPop==='function'){m.textContent='';cfPop(e);return}try{if(!/invalid login|credentials|already registered|password/i.test(r.error.message||''))elLog('Connexion : '+(r.error.message||r.error.code||''),'auth','auth')}catch(_){}m.textContent=errFr(r.error);return}
 if(!r.data.session){if(typeof cfPop==='function'){m.textContent='Mail envoyé : regarde dans tes spams.';cfPop(e);return}m.innerHTML='Presque fini ! Ouvre le mail de confirmation et clique sur le lien (ça ouvre Safari, c’est normal). Puis <b>reviens ici, dans l’appli</b>, et appuie sur « Me connecter ».';return}
 $('#evo').classList.remove('on');$('#evo').innerHTML='';await afterLogin(r.data.session)}
async function afterLogin(sess){ME=sess.user.id;
 /* Gymonsters : on ne charge que sa propre ligne (5 000 joueurs = 400 ko évités à chaque ouverture) */
 const mq=()=>APP==='gym'?SB.from('members').select('*').eq('user_id',ME):SB.from('members').select('*');
 let {data:m}=await mq();m=m||[];
 if(!m.some(x=>x.user_id===ME)){await SB.from('members').insert({user_id:ME,name:APP_WHO,app:APP});({data:m}=await mq());m=m||[]}
 if(!m.some(x=>x.user_id===ME)){await SB.auth.signOut();loginView('Ce compte n’est pas relié à la ligue. Chacun crée son compte sur SA propre app.');return}
 const tg=m.find(x=>x.app===APP&&(APP!=='gym'||x.user_id===ME)),mine=m.find(x=>x.user_id===ME);
 /* fusion : Gymonsters est la porte d'entrée unique ; un compte fondateur y est renvoyé vers son appli (même dossier, session gardée) */
 if(APP==='gym'&&(mine.app==='fre'||mine.app==='oli')&&isNat()){/* appli des stores : les applis fondateurs n'y sont pas, on le dit clairement au lieu de boucler */
  try{await SB.auth.signOut({scope:'local'})}catch(e){}ME=null;loginView('Ton aventure continue sur ton appli fondateur : ouvre-la depuis l’icône de ton écran d’accueil.');return}
 if(APP==='gym'&&(mine.app==='fre'||mine.app==='oli')){const dir=location.pathname.replace(/[^/]*$/,'');location.replace(dir+(mine.app==='fre'?'':'oli.html')+location.hash);return}
 if(!tg&&mine.app!==APP){/* connecté avec le compte de l'autre : on ne mélange jamais les données */
  try{await SB.auth.signOut({scope:'local'})}catch(e){}ME=null;
  loginView('Ce navigateur était connecté avec le compte '+(DEOF[mine.app]||'d’un autre joueur')+'. Crée ou connecte ici le compte '+APP_FOR+'.');return}
 TGT=tg?tg.user_id:ME;OTHER=m.find(x=>x.app===PAIR[APP])||null;window.MEMBERS=m;VIEW=TGT!==ME;
 if(VIEW){LK=LK+'_view';S.ro=true;S.unlock=true;S.owner=false;S.view='coach'}else{S.owner=APP_OWNER}
 S.mode='cloud';await sync();await loadOpp();listen();qflush();pubSoon();if(!VIEW&&typeof Notification!=='undefined'&&Notification.permission==='granted')enablePush(true);
 if(S.view!=='sess')render();try{arcadeReady()}catch(e){}setTimeout(bootPopup,700);
}
async function logout(){try{await SB.auth.signOut()}catch(e){}location.reload()}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='lgin'||a==='lgup'){ev.stopPropagation();doLogin(a==='lgup')}
 else if(a==='logout'){ev.stopPropagation();logout()}},true);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ME){qflush();sync();loadOpp()}});
window.addEventListener('online',()=>{if(ME)qflush()});
/* ---------- écran d'accueil + notifications ---------- */
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js')}catch(e){}
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isStand=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function b64u(s){const p='='.repeat((4-s.length%4)%4);const b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))}
function pushSt(){if(typeof natOn==='function'&&natOn())return NAT_PERM;if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))return isIOS&&!isStand()?'install':'na';return Notification.permission}
async function enablePush(silent){if(typeof natOn==='function'&&natOn())return natAsk(silent);try{
 const p=silent?Notification.permission:await Notification.requestPermission();
 if(p!=='granted'){if(!silent){toast('Notifications refusées. Tu pourras les réactiver dans les Réglages de l’iPhone.');rerender()}return}
 const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
 if(!sub){const r=await fetch(SB_URL+'/functions/v1/duel-push?vapid=1');const V=(await r.text()).trim();if(!r.ok||V.length<40)throw new Error('vapid');sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(V)})}
 const {error}=await SB.from('state').upsert({owner:ME,key:'push',data:{subs:[sub.toJSON()],app:APP,at:Date.now()}},{onConflict:'owner,key'});if(error)throw error;
 if(!silent){toast('Notifications activées 🔔');rerender()}}catch(e){try{elLog('Notifications : '+((e&&e.message)||e),'push','notif')}catch(_){}if(!silent)toast('Impossible d’activer les notifications ici.')}}
function notifCard(){if(VIEW||!ME)return '';const s=pushSt(),who=OP_N;
 if(s==='default')return `<div class="card"><h2>🔔 Notifications</h2><p class="sm mut" style="margin:0 0 10px">${APP==='gym'?(typeof natOn==='function'&&natOn()?'Un rappel le dimanche quand le duel se termine, et un petit signe si tu disparais deux jours.':'Sois prévenu quand ta séance traîne, quand le duel est serré et pour tes quêtes du soir.'):`Sois prévenu${APP==='fre'?'e':''} dès que ${who} termine une séance.`}</p><button class="btn full" data-act="push">Activer les notifications</button></div>`;
 if(s==='install')return `<div class="card"><h2>📲 Installe l’app</h2><p class="sm" style="margin:0">Pour l’avoir en icône et recevoir les notifications : dans Safari, touche <b>Partager</b> (le carré avec la flèche) → <b>Sur l’écran d’accueil</b> → <b>Ajouter</b>. Ensuite, ouvre l’app depuis l’icône et reconnecte-toi une fois.</p></div>`;
 if(s==='denied')return `<div class="card"><p class="sm mut" style="margin:0">Notifications bloquées. Pour les réactiver : Réglages de l’iPhone → Notifications → ${esc(APP_TITLE)}.</p></div>`;
 return ''}
window.addNotif=function(){try{troRoom();arcadeWatch()}catch(e){}try{dojoPaint()}catch(e){}try{rgPost()}catch(e){}addNotif0()};
function addNotif0(){if(S.view!=='home'&&S.view!=='duel')return;const w=document.querySelector('#app .wrap');if(!w)return;const h=notifCard();if(!h)return;const t=w.querySelector('.top');if(t)t.insertAdjacentHTML('afterend',h);else w.insertAdjacentHTML('afterbegin',h)}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=push]');if(!b)return;ev.stopPropagation();enablePush(false)},true);
const oppImg=(app,lvl)=>`<img src="${app}${Math.max(0,Math.min(app==='fre'?5:4,lvl|0))}.png" alt="" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated">`;
(async()=>{
 S.mode='pending';S.owner=APP_OWNER;lapply();render();
 if(!window.supabase){S.mode='local';render();toast('Mode hors ligne.');return}
 SB=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 let s=null;try{({data:{session:s}}=await SB.auth.getSession())}catch(e){}
 if(!s){loginView();return}
 await afterLogin(s);
})();
window.__app={get S(){return S},get VIEW(){return VIEW}};
