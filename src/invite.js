/* ---------- arrivée par code d'ami (Gymonsters) : champ à l'inscription + cadeau de bienvenue ----------
   Le code (lien ?invite= ou tapé) lance le duel dès la connexion (friends.js).
   Cadeau du nouveau venu, une seule fois, dès que le duel est relié : Omamori du lien (exclusif)
   + aura d'or 7 jours. Jamais de points de duel. */
const INVK='gz_invnew';
{const _lv=loginView;loginView=function(){const r=_lv.apply(this,arguments);try{const p=document.querySelector('#evo #lg_p');if(p&&!document.querySelector('#lg_inv')){let v='';try{v=localStorage.getItem('fr_inv')||''}catch(e){}
 p.insertAdjacentHTML('afterend',`<div class="invf"><input id="lg_inv" maxlength="8" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Code d’un ami (facultatif)" value="${esc(v)}" aria-label="Code d’un ami, facultatif"><small>🎁 Avec le code d’un ami : votre duel démarre tout de suite, et tu reçois l’Omamori du lien (exclusif) + l’aura d’or pendant 7 jours.</small></div>`)}}catch(e){}return r}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=lgup]');if(!b)return;const el=document.querySelector('#lg_inv');if(!el)return;
 const c=(el.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
 try{if(c.length>=6){localStorage.setItem('fr_inv',c);localStorage.setItem(INVK,String(Date.now()));const F=window.__FR;if(F){F.inv=c;F.auto=0}}}catch(e){}},true);
const invGot=()=>Object.values(S.quests||{}).some(q=>q&&Array.isArray(q.gift)&&q.gift.some(g=>g&&g.id==='inv_lien'));
async function invCheck(){if(VIEW||!ME||typeof SB==='undefined'||!SB)return;const busy=!!(document.getElementById('nz')||document.querySelector('#evo.on')||document.getElementById('rgc')||document.getElementById('qz')||document.getElementById('obp'));let t=0;try{t=+localStorage.getItem(INVK)||0}catch(e){}if(!t)return;
 if(Date.now()-t>7*864e5||invGot()){try{localStorage.removeItem(INVK)}catch(e){}return}
 const F=window.__FR;if(F&&F.list===null&&window.__frLoad){window.__frLoad(true);return}const f=F&&(F.list||[])[0];if(f&&busy)return;if(!f){if(F&&F.inv&&!F.auto&&window.__frLoad)window.__frLoad(true);return}
 try{localStorage.removeItem(INVK)}catch(e){}
 const d=today(),at=new Date().toISOString(),q={...(S.quests[d]||{})};
 q.gift=(Array.isArray(q.gift)?q.gift:[]).concat([{id:'inv_lien',item:'t_lien',msg:'',from:'invite',at},{id:'inv_or',item:'a_or',msg:'',from:'invite',at}]);
 S.quests={...S.quests,[d]:q};szWear('a_or');try{await put('quests',d,q)}catch(e){}
 szModal({gift:1,from:'de bienvenue',msg:`Tu as rejoint Gymonsters grâce à ${f.name||'ton ami'}. Votre duel a commencé, et l’aura d’or brille sur ta créature pendant 7 jours.`,item:'t_lien'});
 try{rerender()}catch(e){}}
setInterval(()=>{try{invCheck()}catch(e){}},1500);
(()=>{const st=document.createElement('style');st.textContent=`
.invf{margin:-4px 0 12px}.invf input{width:100%;letter-spacing:2px;text-transform:uppercase}.invf input::placeholder{letter-spacing:0;text-transform:none}
.invf small{display:block;margin-top:6px;font-size:12.5px;line-height:1.35;color:var(--mut)}`;document.head.appendChild(st)})();
