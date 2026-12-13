/* ---------- rappel 1 h 30 après le début de la séance ---------- */
function remCheck(){const c=S.cur;if(!c||c.status!=='draft'||c.rem90||VIEW||!c.t0)return;if(Date.now()-c.t0<90*6e4)return;
 c.rem90=1;try{save()}catch(e){}
 let el=document.getElementById('nzr');if(el)el.remove();el=document.createElement('div');el.id='nzr';el.setAttribute('role','dialog');el.setAttribute('aria-label','Rappel de Maître Nezumi');
 el.innerHTML=`<div class="nzbox bot"><img class="nzimg" src="nz-montre.webp" alt=""><div class="nzdlg"><span class="nzname">MAÎTRE NEZUMI</span><p class="nztxt">Ta séance a commencé il y a 1 h 30. Avant de partir, note tes dernières séries et appuie sur <b>Terminer la séance</b>.<br><br>Astuce : remplis chaque série juste après l’avoir faite, c’est plus simple et plus juste.</p><div class="nzrow"><span class="nzdots"></span><button class="nzskip" data-nzr="ok">Compris</button><button class="nznext" data-nzr="go">Aller à Terminer ▸</button></div></div></div>`;
 document.body.appendChild(el)}
(()=>{const st=document.createElement('style');st.textContent=`#nzr{position:fixed;inset:0;z-index:9400;background:rgba(4,2,6,.6)}
#nzr .nzbox{position:fixed;left:50%;transform:translateX(-50%);width:min(94vw,440px);display:flex;align-items:flex-end;bottom:calc(env(safe-area-inset-bottom,0px) + 74px)}
#nzr .nzimg{width:112px;height:112px;object-fit:contain;flex:none;margin-right:-14px;margin-bottom:-4px;position:relative;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
#nzr .nzdlg{flex:1;background:linear-gradient(180deg,#221a12,#140f0a);border:2px solid #c9a24a;border-radius:14px;padding:12px 14px 10px 22px;color:#f6efe2;box-shadow:0 12px 30px rgba(0,0,0,.6);position:relative}
#nzr .nzname{position:absolute;top:-12px;left:18px;background:#c9a24a;color:#1a1208;font:900 10px/1 Inter,sans-serif;letter-spacing:.14em;padding:5px 8px;border-radius:6px}
#nzr .nztxt{font:500 15px/1.42 Inter,sans-serif;margin:4px 0 10px}#nzr .nztxt b{color:#f5c451}
#nzr .nzrow{display:flex;align-items:center;gap:8px}#nzr .nzdots{margin-right:auto}
#nzr .nzskip{background:none;border:0;color:#b9a888;font:600 13px Inter,sans-serif;cursor:pointer;padding:8px}
#nzr .nznext{background:#f5c451;color:#1a1208;border:0;border-radius:10px;font:800 13px Inter,sans-serif;padding:9px 14px;cursor:pointer}`;document.head.appendChild(st)})();
document.addEventListener('click',e=>{const b=e.target.closest('[data-nzr]');if(!b)return;e.preventDefault();e.stopPropagation();const el=document.getElementById('nzr');if(el)el.remove();
 if(b.dataset.nzr==='go'){const f=document.querySelector('[data-act=finish]');if(f)f.scrollIntoView({block:'center',behavior:'smooth'})}},true);
setInterval(remCheck,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(remCheck,800)});window.addEventListener('focus',()=>setTimeout(remCheck,800));
