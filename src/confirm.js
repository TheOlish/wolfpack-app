/* ---------- confirmation du compte : grande fenêtre impossible à rater + code à 6 chiffres (le lien du mail peut être bloqué dans les spams) ---------- */
function cfPop(email,mode){obCss();document.getElementById('cfp')?.remove();
 const el=document.createElement('div');el.id='cfp';el.setAttribute('role','dialog');
 el.style.cssText='position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:16px 14px;overflow:auto';
 const head=mode==='notconf'?`Ton compte attend encore sa confirmation. Entre le code reçu par mail ci-dessous.`:`📩 Mail envoyé ! Il me reste à vérifier que c’est bien toi.`;
 el.innerHTML=`<div class="obw" id="obp" style="position:static;background:none;padding:0;display:block;max-width:440px;width:100%">${obBubble('nz-montre.webp',head)}
 <div style="background:#15151d;border:2px solid #c9a24a;border-radius:14px;padding:16px;margin-top:12px;color:#f6efe2;font:500 15px/1.45 Inter,system-ui,sans-serif">
  <p style="margin:0 0 10px">Un mail <b>« Gymonsters · Confirme ton adresse email »</b> vient de partir vers <b>${esc(email)}</b>.</p>
  <div style="background:#3a1010;border:2px solid #ff5d5d;border-radius:12px;padding:12px;margin:0 0 12px"><b style="color:#ffb4b4;font-size:16px">⚠️ Regarde dans tes SPAMS</b><br>(ou « Courrier indésirable »). C’est souvent là qu’il arrive. Si tu l’y trouves, marque-le <b>« Ce n’est pas un spam »</b>.</div>
  <p style="margin:0 0 8px">Recopie ici le <b>code à 6 chiffres</b> écrit dans le mail :</p>
  <input id="cf_code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456" style="width:100%;font:800 26px/1 Inter,sans-serif;letter-spacing:.3em;text-align:center;padding:12px;border-radius:12px;border:2px solid #c9a24a;background:#0b0b10;color:#fff">
  <button class="btn full" data-act="cfok" style="margin-top:12px">Valider mon compte</button>
  <p id="cf_m" style="margin:10px 0 0;font-weight:700;color:#ffd166;min-height:1em"></p>
  <button class="btn ghost full" data-act="cfre" style="margin-top:6px;font-size:14px">Je n’ai rien reçu : renvoyer le mail</button>
  <button data-act="cfx" style="display:block;margin:12px auto 0;background:none;border:0;color:#b9a888;text-decoration:underline;font:600 13px Inter,sans-serif;cursor:pointer">Fermer</button>
 </div></div>`;
 el.dataset.email=email;document.body.appendChild(el);setTimeout(()=>{try{el.querySelector('#cf_code').focus()}catch(_){}},300)}
let _cfBusy=0;
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-act=cfok],[data-act=cfre],[data-act=cfx]');if(!b)return;ev.stopPropagation();
 const el=document.getElementById('cfp');if(!el)return;const a=b.dataset.act,email=el.dataset.email,m=el.querySelector('#cf_m');
 if(a==='cfx'){el.remove();return}
 if(_cfBusy)return;_cfBusy=1;
 try{
  if(a==='cfre'){m.textContent='Envoi…';const r=await SB.auth.resend({type:'signup',email});
   m.textContent=r.error?(/after|rate/i.test(r.error.message||'')?'Attends une minute avant de redemander un mail.':errFr(r.error)):'Nouveau mail envoyé. Regarde aussi dans tes spams !';return}
  const code=(el.querySelector('#cf_code').value||'').replace(/\D/g,'');
  if(code.length<6){m.textContent='Entre les 6 chiffres du mail.';return}
  m.textContent='Vérification…';const r=await SB.auth.verifyOtp({email,token:code,type:'signup'});
  if(r.error||!r.data||!r.data.session){m.textContent=/expired|invalid/i.test((r.error&&r.error.message)||'')?'Code faux ou périmé. Vérifie-le, ou demande un nouveau mail.':(r.error?errFr(r.error):'Code non reconnu.');return}
  el.remove();const ev2=document.getElementById('evo');if(ev2){ev2.classList.remove('on');ev2.innerHTML=''}
  try{toast('Compte confirmé ✅ Bienvenue au dojo !')}catch(_){}
  await afterLogin(r.data.session);
 }finally{_cfBusy=0}},true);
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target&&ev.target.id==='cf_code'){ev.preventDefault();document.querySelector('#cfp [data-act=cfok]')?.click()}});
/* arrivée par le lien du mail sur ordinateur : on le dit clairement */
(()=>{if(!/type=signup|type=email/.test(location.hash+location.search))return;if(typeof OB_GUIDE!=='undefined'&&OB_GUIDE)return;
 const t=setInterval(()=>{if(typeof S==='undefined'||S.mode==='pending')return;clearInterval(t);try{toast(ME?'Email confirmé ✅ Bienvenue au dojo !':'Email confirmé ✅ Connecte-toi avec ton email et ton mot de passe.')}catch(_){}},400);setTimeout(()=>clearInterval(t),15000)})();
