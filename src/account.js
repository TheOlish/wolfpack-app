/* ---------- compte : mot de passe oublié (toutes les applis) + mon compte / suppression (Gymonsters) ---------- */
const AC_RECOV=/type=recovery/.test(location.hash+location.search);
let AC_EMAIL='';
{const _lv=loginView;loginView=function(msg){_lv(msg);try{const b=document.querySelector('#evo [data-act=lgup]');if(b&&!document.querySelector('#evo [data-act=lgforgot]'))b.insertAdjacentHTML('afterend','<button class="btn ghost full" style="margin-top:8px;min-height:40px;font-size:14px;opacity:.85" data-act="lgforgot">Mot de passe oublié ?</button><p class="xs mut" style="margin:10px 0 0;text-align:center">En créant un compte, tu acceptes la <a href="legal.html#confidentialite" style="color:inherit">politique de confidentialité</a>.</p>')}catch(e){}}}
async function acForgot(){const ei=$('#lg_e'),m=$('#lg_m'),e=ei?ei.value.trim():'';
 if(!e){m.textContent='Écris d’abord ton email au-dessus, puis touche « Mot de passe oublié ? ».';if(ei)ei.focus();return}
 m.textContent='Un instant…';
 try{const {error}=await SB.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});if(error){m.textContent=errFr(error);return}}catch(err){m.textContent='Pas de réseau ? Réessaie dans un instant.';return}
 m.innerHTML='Mail envoyé ✔️ Ouvre-le et touche le lien : une page s’ouvre pour choisir ton nouveau mot de passe. Pense à regarder dans les spams.'}
/* retour depuis le lien du mail : on choisit le nouveau mot de passe */
function acNewPass(){if(document.getElementById('acnp'))return;const d=document.createElement('div');d.id='acnp';
 d.innerHTML=`<div class="news"><span class="badge go">NOUVEAU MOT DE PASSE</span><h2 style="margin:10px 0 6px">Choisis ton nouveau mot de passe</h2>
 <input id="np1" type="password" autocomplete="new-password" placeholder="Nouveau mot de passe (6 caractères min.)" style="width:100%;margin-bottom:8px">
 <input id="np2" type="password" autocomplete="new-password" placeholder="Encore une fois" style="width:100%;margin-bottom:12px">
 <button class="btn full" data-act="npsave">Enregistrer</button><p id="np_m" class="sm" style="margin:12px 0 0"></p></div>`;document.body.appendChild(d)}
async function acSavePass(){const a=$('#np1').value,b=$('#np2').value,m=$('#np_m');
 if(a.length<6){m.textContent='6 caractères minimum.';return}if(a!==b){m.textContent='Les deux mots de passe ne sont pas identiques.';return}
 m.textContent='Un instant…';try{const {error}=await SB.auth.updateUser({password:a});if(error){m.textContent=errFr(error);return}}catch(e){m.textContent='Pas de réseau ? Réessaie.';return}
 try{history.replaceState(null,'',location.pathname)}catch(e){}
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent),st=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 if(ios&&!st){$('#acnp .news').innerHTML='<span class="badge go">C’EST FAIT</span><h2 style="margin:10px 0 6px">Mot de passe changé ✔️</h2><p class="sm" style="margin:0">Tu peux fermer Safari. Ouvre l’appli depuis ton écran d’accueil et connecte-toi avec ton nouveau mot de passe.</p>';return}
 document.getElementById('acnp').remove();toast('Mot de passe changé ✔️')}
{const _al=afterLogin;afterLogin=async function(s){try{AC_EMAIL=(s&&s.user&&s.user.email)||''}catch(e){}await _al(s);if(AC_RECOV)acNewPass()}}
{const _bp=bootPopup;bootPopup=function(){if(AC_RECOV)return;return _bp()}}
/* Gymonsters : carte « Mon compte » en bas de Progrès */
const AC={del:0,msg:''};
function acCard(){if(VIEW||!ME)return '';
 return `<div class="card accard"><h2>Mon compte</h2>${AC_EMAIL?`<p class="sm mut" style="margin:0 0 10px">Connecté avec ${esc(AC_EMAIL)}</p>`:''}
 <button class="btn ghost full" data-act="logout">Me déconnecter</button>
 <p class="xs mut" style="margin:10px 0 0;text-align:center"><a href="legal.html" style="color:inherit">Mentions légales et confidentialité</a></p>
 ${AC.del?`<div style="margin-top:12px;padding:12px;border:1px solid var(--red2);border-radius:12px"><p class="sm" style="margin:0 0 8px"><b>Tout sera effacé</b> : séances, activités, créature, duels et place dans la ligue. C’est définitif.</p><p class="sm" style="margin:0 0 8px">Écris <b>SUPPRIMER</b> pour confirmer.</p><input id="acdel" autocomplete="off" autocapitalize="characters" style="width:100%;margin-bottom:8px"><button class="btn full" data-act="acdelok" style="background:var(--red2)">Supprimer définitivement</button><button class="btn ghost full" data-act="acdelno" style="margin-top:8px">Annuler</button>${AC.msg?`<p class="sm" style="margin:8px 0 0">${esc(AC.msg)}</p>`:''}</div>`:`<button class="btn ghost full" data-act="acdel" style="margin-top:8px;color:var(--red2)">Supprimer mon compte</button>`}</div>`}
if(APP==='gym'){const _vz=vzHTML;vzHTML=function(){return _vz()+acCard()}}
async function acDelete(){const v=($('#acdel')||{}).value||'';if(v.trim().toUpperCase()!=='SUPPRIMER'){AC.msg='Écris SUPPRIMER en majuscules pour confirmer.';rerender();return}
 AC.msg='Suppression en cours…';rerender();
 try{const {data,error}=await SB.rpc('delete_me');if(error||data!=='ok'){AC.msg=(data&&data!=='ok'?data:'Pas de réseau ? Réessaie dans un instant.');rerender();return}}catch(e){AC.msg='Pas de réseau ? Réessaie dans un instant.';rerender();return}
 try{for(const k of Object.keys(localStorage))if(/^(gym_|fr_inv|accueil_gym)/.test(k)||(typeof LK!=='undefined'&&k.startsWith(LK)))localStorage.removeItem(k)}catch(e){}
 try{await SB.auth.signOut({scope:'local'})}catch(e){}
 document.body.innerHTML='<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:Inter,system-ui;color:#eee;background:#0b0b10"><div><h2>Compte supprimé</h2><p style="opacity:.8">Toutes tes données ont été effacées. Merci d’avoir testé Gymonsters 🙏</p></div></div>'}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(!['lgforgot','npsave','acdel','acdelno','acdelok'].includes(a))return;ev.preventDefault();ev.stopPropagation();
 if(a==='lgforgot')acForgot();else if(a==='npsave')acSavePass();
 else if(a==='acdel'){AC.del=1;AC.msg='';rerender()}else if(a==='acdelno'){AC.del=0;AC.msg='';rerender()}else if(a==='acdelok')acDelete()},true);
(()=>{const st=document.createElement('style');st.textContent=`#acnp{position:fixed;inset:0;z-index:100500;background:rgba(5,5,9,.94);display:flex;align-items:center;justify-content:center;padding:18px}#acnp .news{width:100%;max-width:440px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px}`;document.head.appendChild(st)})();
