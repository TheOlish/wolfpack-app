/* ---------- consentement aux données de santé (Gymonsters) : case obligatoire à la création du compte, demande unique aux comptes déjà créés.
   Refus : l'appli fonctionne pareil, sans enregistrer douleurs ni ressentis. ---------- */
const CSK='gz_consent';
const csLocal=()=>{try{return JSON.parse(localStorage.getItem(CSK)||'null')}catch(e){return null}};
const csGet=()=>{try{const L=lload(),c=L.state&&L.state.consent;return c||csLocal()}catch(e){return csLocal()}};
function csSet(ok){const c={v:ok?1:0,at:new Date().toISOString()};try{localStorage.setItem(CSK,JSON.stringify(c))}catch(e){}
 try{if(ME&&SB&&!VIEW)put('state','consent',c)}catch(e){}
 if(!ok){try{GCFG.pains=[];GCFG.at=Date.now();localStorage.setItem('gym_cfg',JSON.stringify(GCFG));if(ME&&SB&&!VIEW)put('state','gymcfg',GCFG)}catch(e){}}
 csBody();try{mtr('consent',{v:c.v})}catch(e){}}
/* sans accord explicite (refus ou pas encore choisi), rien de santé n'est enregistré */
const csNo=()=>{const c=csGet();return !(c&&c.v===1)};
function csBody(){try{document.body.classList.toggle('nohealth',csNo())}catch(e){}}
(()=>{const st=document.createElement('style');st.textContent=`.ccbx{display:flex;gap:10px;align-items:flex-start;text-align:left;font-size:13px;line-height:1.4;margin:0 0 12px;opacity:.9}.ccbx input{width:22px;height:22px;flex:0 0 22px;margin:1px 0 0}.ccbx a{color:inherit}
body.nohealth [data-f=pain],body.nohealth .q:has(+[data-f=pain]){display:none!important}`;document.head.appendChild(st);csBody()})();
{const _lv=loginView;loginView=function(){const r=_lv.apply(this,arguments);try{const p=document.querySelector('#evo #lg_p');if(p&&!document.querySelector('#lg_cs'))p.insertAdjacentHTML('afterend',`<label class="ccbx"><input type="checkbox" id="lg_cs"><span>Pour créer un compte : j’accepte que mes douleurs et ressentis soient enregistrés pour adapter mes séances (<a href="legal.html" target="_blank" rel="noopener">mentions légales</a>).</span></label>`)}catch(e){}return r}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=lgup]');if(!b)return;const cb=document.querySelector('#lg_cs');if(!cb)return;
 if(!cb.checked){ev.stopImmediatePropagation();ev.preventDefault();const m=document.querySelector('#lg_m');if(m)m.textContent='Coche la case juste au-dessus pour créer ton compte.';cb.focus();return}
 try{localStorage.setItem(CSK,JSON.stringify({v:1,at:new Date().toISOString()}))}catch(e){}},true);
/* compte connecté : on enregistre l'accord donné à l'inscription, ou on le demande une fois aux comptes plus anciens */
(()=>{let n=0;const go=()=>{n++;try{if(ME&&S.mode==='cloud'&&!VIEW&&window.GSYNCED){const L=lload(),c=L.state&&L.state.consent,loc=csLocal();
  if(!c&&loc)put('state','consent',loc);else if(c&&(!loc||loc.at!==c.at))localStorage.setItem(CSK,JSON.stringify(c));csBody();return}}catch(e){}if(n<200)setTimeout(go,1500)};setTimeout(go,2500)})();
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(false&&S.view==='home'&&ME&&!VIEW&&window.GSYNCED&&!csGet()){const w=document.querySelector('#app .wrap');if(w&&!w.querySelector('.cscard')){
 const h=`<div class="card cscard"><span class="badge go">CONFIDENTIALITÉ</span><h3 style="margin:8px 0 4px">Tes douleurs et ressentis</h3><p class="sm mut" style="margin:0 0 10px">Pour adapter tes séances, Gymonsters peut enregistrer les douleurs et ressentis que tu notes. Ce sont des données de santé : elles ne servent qu’à ton suivi, et tu peux les effacer quand tu veux. Sans ton accord, l’appli marche pareil, sans les enregistrer.</p><button class="btn full" data-act="csyes">J’accepte</button><button class="btn ghost full" style="margin-top:8px" data-act="csno">Non merci</button></div>`;
 const tp=w.querySelector('.top');if(tp)tp.insertAdjacentHTML('afterend',h);else w.insertAdjacentHTML('afterbegin',h)}}}catch(e){}return x}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=csyes],[data-act=csno]');if(!b)return;ev.stopPropagation();const ok=b.dataset.act==='csyes';csSet(ok);
 toast(ok?'Merci ! Tu peux changer d’avis à tout moment dans Progrès.':'Compris : aucune douleur ni ressenti ne sera enregistré.',4000);rerender()},true);
/* refus : rien de santé n'est écrit, même par le bouton « Ça fait mal ? » ou la case du ressenti */
{const _n=pnNote;pnNote=function(){if(csNo())return;return _n.apply(this,arguments)}}
/* dans Progrès : voir et changer son choix */
{const _vz=vzHTML;vzHTML=function(){let h=_vz.apply(this,arguments);try{if(VIEW)return h;const c=csGet();const t=!c?'pas encore choisi':c.v?'tu as donné ton accord':'tu as refusé';
 const card=`<div class="card cscard2"><h2>Données de santé</h2><p class="sm mut" style="margin:0 0 10px">Douleurs et ressentis notés pendant tes séances : ${t}.</p>${c&&c.v?'<button class="btn ghost full" data-act="csno">Retirer mon accord</button>':'<button class="btn ghost full" data-act="csyes">Donner mon accord</button>'}</div>`;
 const k=h.indexOf('<div class="card accard">');h=k>0?h.slice(0,k)+card+h.slice(k):h+card}catch(e){}return h}}
