/* ---------- arrivée guidée par Maître Nezumi : installer sur iPhone, créer le compte, activer les notifications ---------- */
const OB_IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const OB_STAND=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const OB_RECOV=/type=recovery/.test(location.hash+location.search);
const OB_CONFIRM=!OB_RECOV&&/type=(signup|email|magiclink)|access_token=|[?&]code=/.test(location.hash+location.search);
const OB_INAPP=/FBAN|FBAV|Instagram|Snapchat|Line\/|CriOS|FxiOS|EdgiOS|GSA\/|WhatsApp/.test(navigator.userAgent);
const OB_FORCE=new URLSearchParams(location.search).get('ob');
const OB_GUIDE=!OB_RECOV&&((OB_FORCE==='install'||OB_FORCE==='confirm')||(OB_IOS&&!OB_STAND&&(APP==='dar'||APP==='gym'||OB_CONFIRM)));
window.OB_HOLD=OB_GUIDE||OB_RECOV; /* l'écran d'accueil attend l'appli installée */
const OB_SHARE='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-5px"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
const OB_ADD='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#f6efe2" stroke-width="2" stroke-linecap="round" style="vertical-align:-5px"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
function obCss(){if(document.getElementById('obcss'))return;const st=document.createElement('style');st.id='obcss';st.textContent=`
#ob{position:fixed;inset:0;z-index:99995;background:radial-gradient(circle at 50% 0%,#20301f,#0b0d0b 72%);color:#f6efe2;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 16px) 16px calc(env(safe-area-inset-bottom,0px) + 90px);font-family:Inter,system-ui,sans-serif}
#ob .obw{max-width:440px;margin:0 auto}#ob .obhd{display:flex;gap:10px;align-items:flex-end;margin:4px 0 14px}#ob .obhd img{width:92px;height:92px;object-fit:contain;flex:none}
#ob .obb{flex:1;background:linear-gradient(180deg,#221a12,#140f0a);border:2px solid #c9a24a;border-radius:14px;padding:15px 13px 11px;position:relative}
#ob .obb .nm{position:absolute;top:-11px;left:12px;background:#c9a24a;color:#1a1208;font:900 10px/1 Inter,sans-serif;letter-spacing:.14em;padding:5px 8px;border-radius:6px}#ob .obb p{margin:0;font:500 15px/1.45 Inter,sans-serif}
#ob h2{font:800 20px/1.2 Inter,sans-serif;margin:6px 2px 10px}
#ob .st{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:start;background:rgba(255,255,255,.04);border:1.5px solid rgba(201,162,74,.45);border-radius:12px;padding:12px;margin:9px 0}
#ob .st b.n{width:30px;height:30px;border-radius:50%;background:#f5c451;color:#1a1208;display:grid;place-items:center;font:900 15px Inter,sans-serif}#ob .st p{margin:4px 0 0;font:500 15px/1.45 Inter,sans-serif}#ob .st p b{color:#f5c451}
#ob .mini{display:block;margin:16px auto 0;background:none;border:0;color:#b9a888;font:600 13px Inter,sans-serif;text-decoration:underline;cursor:pointer}
#ob .arrow{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);transform:translateX(-50%);text-align:center;font:800 12px Inter,sans-serif;color:#f5c451;animation:obb 1.2s ease-in-out infinite}
#ob .arrow i{display:block;font-style:normal;font-size:30px;line-height:1}
@keyframes obb{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,8px)}}
@media (prefers-reduced-motion:reduce){#ob .arrow{animation:none}}
#obp{position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center;padding:16px 14px calc(env(safe-area-inset-bottom,0px) + 22px)}
#obp .obw{width:100%;max-width:440px}#obp .obhd{display:flex;gap:10px;align-items:flex-end}#obp .obhd img{width:96px;height:96px;object-fit:contain}
#obp .obb{flex:1;background:linear-gradient(180deg,#221a12,#140f0a);border:2px solid #c9a24a;border-radius:14px;padding:15px 13px 12px;position:relative;color:#f6efe2}
#obp .obb .nm{position:absolute;top:-11px;left:12px;background:#c9a24a;color:#1a1208;font:900 10px/1 Inter,sans-serif;letter-spacing:.14em;padding:5px 8px;border-radius:6px}#obp p{margin:0 0 12px;font:500 15px/1.45 Inter,sans-serif}`;document.head.appendChild(st)}
function obBubble(img,html){return `<div class="obhd"><img src="${img}" alt=""><div class="obb"><span class="nm">MAÎTRE NEZUMI</span><p>${html}</p></div></div>`}
function obGuide(){obCss();const el=document.createElement('div');el.id='ob';el.setAttribute('role','dialog');el.setAttribute('aria-label','Installer l’appli');
 const who=APP==='dar'?'Darli':'';const appN=APP==='dar'||APP==='gym'?'Gymonsters':'ton appli';
 if(OB_CONFIRM||OB_FORCE==='confirm'){
  el.innerHTML=`<div class="obw">${obBubble('nz-content.webp',`Email confirmé ✅ Bravo${who?' '+who:''} ! Le compte est prêt. On termine dans ton appli, pas dans Safari.`)}
  <div class="st"><b class="n">1</b><p>Ferme Safari.</p></div>
  <div class="st"><b class="n">2</b><p>Ouvre ${appN==='ton appli'?appN:'<b>'+appN+'</b>'} depuis ton écran d’accueil${APP==='dar'?' (l’icône du bébé paresseux)':' (son icône)'}.</p></div>
  <div class="st"><b class="n">3</b><p>Entre ton email et ton mot de passe, puis appuie sur <b>Me connecter</b>.</p></div>
  <p class="sm" style="opacity:.75;margin:12px 4px 0">Tu n’as pas encore l’icône sur ton écran d’accueil ? Appuie sur ${OB_SHARE} <b>Partager</b> en bas de Safari (ou ⋯ puis Partager), puis ${OB_ADD} <b>Sur l’écran d’accueil</b> → <b>Ajouter</b>.</p></div>`;
 }else{
  el.innerHTML=`<div class="obw">${obBubble('nz-montre.webp',`Bienvenue${who?' '+who:''} ! Je suis Maître Nezumi. Avant d’entrer au dojo, on installe l’appli sur ton iPhone. Trois gestes, je te guide.`)}
  ${OB_INAPP?`<div class="st"><b class="n">0</b><p>Tu es dans le navigateur d’une autre appli. Appuie sur <b>⋯</b> ou sur la boussole et choisis <b>Ouvrir dans Safari</b>. La suite se passe dans Safari.</p></div>`:''}
  <div class="st"><b class="n">1</b><p>Appuie sur ${OB_SHARE} <b>Partager</b> dans la barre de Safari, en bas de l’écran. Tu ne le vois pas ? Appuie d’abord sur <b>⋯</b> en bas à droite.</p></div>
  <div class="st"><b class="n">2</b><p>Fais défiler et choisis ${OB_ADD} <b>Sur l’écran d’accueil</b>. Laisse « Ouvrir comme app web » activé s’il apparaît, puis appuie sur <b>Ajouter</b>.</p></div>
  <div class="st"><b class="n">3</b><p>Ferme Safari et ouvre <b>${esc(APP_TITLE.split(' · ').pop())}</b> depuis ton écran d’accueil. Je t’y attends pour créer ton compte.</p></div>
  <p class="sm" style="opacity:.75;margin:12px 4px 0">Pourquoi ? Installée, l’appli s’ouvre en plein écran et peut t’envoyer des notifications. Dans Safari, c’est impossible.</p>
  <button class="mini" data-ob="skip">Continuer dans Safari quand même</button></div>
  <div class="arrow" aria-hidden="true">Barre de Safari<i>⬇</i></div>`}
 document.body.appendChild(el)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ob]');if(!b)return;e.preventDefault();e.stopPropagation();const k=b.dataset.ob;
 if(k==='skip'){const el=document.getElementById('ob');if(el)el.remove();window.OB_HOLD=false}
 if(k==='push'){const el=document.getElementById('obp');if(el)el.remove();try{localStorage.setItem(LK+'_obpush','1')}catch(_){}enablePush(false)}
 if(k==='later'){const el=document.getElementById('obp');if(el)el.remove();try{localStorage.setItem(LK+'_obpush','1')}catch(_){}toast('Tu pourras les activer plus tard depuis le menu ☰.')}},true);
if(OB_GUIDE){const go=()=>{if(document.body)obGuide();else setTimeout(go,50)};go()}
/* aide à la création du compte, dans l'appli installée */
{const _lv=loginView;loginView=function(msg){_lv(msg);if(VIEW||msg)return;try{const nw=document.querySelector('#evo .news');if(nw&&!nw.querySelector('.obhelp'))nw.insertAdjacentHTML('afterbegin',`<div class="obhelp" style="display:flex;gap:8px;align-items:flex-end;margin:0 0 12px"><img src="nz-pense.webp" alt="" style="flex:none;width:64px;height:64px;max-width:none;object-fit:contain"><p class="sm" style="margin:0;background:rgba(201,162,74,.12);border:1.5px solid rgba(201,162,74,.5);border-radius:12px;padding:10px">Première fois ? Entre ton email et choisis un mot de passe (6 caractères minimum), puis appuie sur <b>Première fois : créer le compte</b>. Tu recevras un mail de confirmation.</p></div>`)}catch(e){}}}
/* proposer les notifications une fois la visite de Nezumi terminée */
(()=>{let ok=0,n=0;const tick=()=>{n++;if(n>720)return;try{
 if(VIEW||!ME||(typeof natOn==='function'&&natOn()?NAT_PERM!=='default':(!('Notification' in window)||!('PushManager' in window)||Notification.permission!=='default'||(OB_IOS&&!OB_STAND)))||localStorage.getItem(LK+'_obpush')){if(!ME||!localStorage.getItem(LK+'_obpush'))setTimeout(tick,5000);return}
 const busy=document.getElementById('acc')||document.getElementById('qz')||document.getElementById('nz')||document.getElementById('ob')||document.querySelector('#evo.on')||!localStorage.getItem(LK+'_nztest');
 ok=busy?0:ok+1;
 if(ok>=3){obCss();const el=document.createElement('div');el.id='obp';el.setAttribute('role','dialog');el.innerHTML=`<div class="obw"><div class="obhd"><img src="nz-montre.webp" alt=""><div class="obb"><span class="nm">MAÎTRE NEZUMI</span><p>${typeof natOn==='function'&&natOn()?'Dernière chose : active les rappels. Je te préviendrai le dimanche quand le duel se termine, et si tu disparais deux jours. Deux par jour maximum, jamais la nuit.':`Dernière chose : active les notifications. Je te préviendrai ${APP==='gym'?'':'quand '+esc(OP_N)+' boucle une séance, '}quand le duel est serré, et si ta séance traîne. Deux par jour maximum, jamais la nuit.`}</p><button class="btn full" data-ob="push">Activer les notifications</button><button class="btn ghost full" style="margin-top:8px" data-ob="later">Plus tard</button></div></div></div>`;document.body.appendChild(el);return}
 }catch(e){}setTimeout(tick,1500)};setTimeout(tick,4000)})();
