/* ---------- visite guidée : un curseur qui clignote montre où toucher, du premier écran au dojo ----------
   Aucune page recréée : c'est la vraie appli, branchée sur un faux serveur rangé dans le téléphone. */
(()=>{
const st=document.createElement('style');st.textContent=`
#vgc{position:fixed;z-index:2147483000;pointer-events:none;width:0;height:0;transition:left .35s cubic-bezier(.3,1.2,.4,1),top .35s cubic-bezier(.3,1.2,.4,1)}
#vgc i{position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;border:3px solid #ffd34d;box-shadow:0 0 18px rgba(255,211,77,.8);animation:vgp 1.1s ease-in-out infinite}
#vgc i+i{animation-delay:.55s;border-color:rgba(255,211,77,.5)}
#vgc b{position:absolute;left:4px;top:2px;font-size:34px;line-height:1;filter:drop-shadow(0 3px 4px rgba(0,0,0,.7));animation:vgt 1.1s ease-in-out infinite}
@keyframes vgp{0%{transform:scale(.55);opacity:1}100%{transform:scale(1.45);opacity:0}}
@keyframes vgt{0%,100%{transform:translate(0,0)}50%{transform:translate(-5px,-7px)}}
#vgb{position:fixed;z-index:2147483001;pointer-events:none;left:50%;transform:translateX(-50%);width:min(320px,88vw);background:#ffd34d;color:#141008;font:700 15px/1.35 Inter,system-ui,sans-serif;padding:10px 13px;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.55);transition:top .3s}
#vgb .vgnx{pointer-events:auto;display:block;margin:8px 0 0 auto;appearance:none;border:0;border-radius:999px;background:#141008;color:#ffd34d;font:800 13px Inter,system-ui,sans-serif;padding:7px 14px}
#vgb small{display:block;font-weight:600;font-size:12.5px;opacity:.75;margin-top:3px}
#vgb .vgact{display:flex;gap:12px;margin-top:8px;pointer-events:auto}#vgb .vgact button{appearance:none;border:0;background:none;padding:2px 0;color:#141008;opacity:.7;font:700 12px Inter,system-ui,sans-serif;text-decoration:underline}
#vgbar{position:fixed;z-index:2147483002;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 82px);display:none}
#vgbar button{appearance:none;border:0;border-radius:999px;background:#ffd34d;color:#141008;font:800 12px Inter,system-ui,sans-serif;padding:8px 12px;box-shadow:0 4px 12px rgba(0,0,0,.5)}
#vgend{position:fixed;inset:0;z-index:2147483003;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:20px}
#vgend div{max-width:340px;background:#141418;border:2px solid #ffd34d;border-radius:16px;padding:20px;color:#f3f4f7;font:15px/1.45 Inter,system-ui,sans-serif;text-align:center}
#vgend h2{margin:0 0 8px;font:800 22px Oswald,Inter,sans-serif;letter-spacing:.5px}#vgend button{margin-top:10px;width:100%}`;
document.head.appendChild(st);
const F=k=>{try{return localStorage.getItem('vis_'+k)==='1'}catch(e){return false}},SET=k=>{try{localStorage.setItem('vis_'+k,'1')}catch(e){}};
let on=!F('off');
const bar=document.createElement('div');bar.id='vgbar';bar.innerHTML='<button data-vg="tog">👆 Afficher le guide</button>';
const cur=document.createElement('div');cur.id='vgc';cur.innerHTML='<i></i><i></i><b>👆</b>';
const bub=document.createElement('div');bub.id='vgb';
bub.addEventListener('click',e=>{const b=e.target.closest('[data-vk]');if(b){SET(b.dataset.vk);last=null;tick();return}vgAct(e)});
const paintBar=()=>{bar.style.display=on?'none':'block'};
document.addEventListener('DOMContentLoaded',()=>{document.body.append(bar,cur,bub);paintBar()});
const vgAct=e=>{const b=e.target.closest('[data-vg]');if(!b)return;e.preventDefault();e.stopPropagation();
 if(b.dataset.vg==='tog'){on=!on;try{localStorage.setItem('vis_off',on?'0':'1')}catch(x){}paintBar();tick()}
 else{try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('V_')===0)ks.push(k)}ks.forEach(k=>localStorage.removeItem(k))}catch(x){}
  location.href=location.pathname+'?invite=KENJI1'}};
bar.addEventListener('click',vgAct);
const $1=s=>document.querySelector(s);
const vis=el=>{if(!el)return false;const r=el.getBoundingClientRect(),c=getComputedStyle(el);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none'&&c.opacity!=='0'};
const V=s=>{const l=document.querySelectorAll(s);for(const e of l)if(vis(e))return e;return null};
const empty=el=>el&&!String(el.value||'').trim();
const qkey=()=>[...document.querySelectorAll('#qz .qzo')].map(o=>o.textContent).join('|');
window.addEventListener('click',e=>{if(e.target.closest('#qz .qzo'))window.__vgQ=qkey()},true);
const sessDone=()=>{try{const me=window.__SESS&&window.__SESS.user.id;return !!me&&(window.__DB.logs||[]).some(l=>l.owner===me&&l.data&&l.data.status==='done')}catch(e){return false}};
window.addEventListener('click',e=>{if(e.target.closest('.fiq'))SET('fiche');if(e.target.closest('[data-dj=open],.djgo'))SET('dojo')},true);
/* règles : la première qui trouve sa cible à l'écran l'emporte */
const R=[
 ()=>{const m=$1('#vgend');return m?{el:null}:null},
 ()=>{if(!$1('#rgc'))return null;const b=V('#rgc [data-rg=close]');return b&&{el:b,t:'Ton cadeau de bienvenue, grâce au code de Kenji.',s:'Touche pour le ranger dans ta collection.'}},
 ()=>{const b=V('#fim [data-act=fix]');return b&&{el:b,t:'La fiche technique : muscles travaillés, bons gestes, erreurs à éviter.',s:'Ferme-la pour revenir à ta séance.'}},
 ()=>{const b=V('#obp [data-ob=later]');return b&&{el:b,t:'Dans la vraie appli, tu activerais les rappels ici.',s:'Pour la visite, touche « Plus tard ».'}},
 ()=>{const b=V('#nz [data-nz=next]');return b&&{el:b,t:'Maître Nezumi te fait visiter ton dojo.',s:'Touche « Suivant » pour l’écouter.'}},
 ()=>{if(!V('#qz'))return null;
  const n=V('#gzname');if(n)return empty(n)?{el:n,t:'Écris ton prénom ou ton pseudo.',s:'Maître Nezumi va t’appeler comme ça.'}:{el:V('#qz [data-gz=next]'),t:'Continue.'};
  const go=V('#qz [data-gz=go]');if(go)return {el:go,t:'Ton programme est prêt.',s:'Touche pour entrer dans le jeu.'};
  const cr=V('#qz [data-gz=crea]');if(cr)return {el:cr,t:'Choisis ta créature.',s:'Elle grandit et évolue à chaque séance.'};
  const nx=V('#qz [data-gz=next]'),sel=V('#qz .qzo.on');const tt=[...document.querySelectorAll('#qz h1,#qz h2,#qz h3')].map(h=>h.textContent).join(' '),mn=((tt.match(/Choisis (\d+)/)||tt.match(/\((\d+) à \d+\)/)||[])[1])|0;if(mn&&document.querySelectorAll('#qz .qzo.on').length<mn){const o=[...document.querySelectorAll('#qz .qzo')].find(x=>!x.classList.contains('on')&&vis(x));if(o)return {el:o,t:'Choisis-en '+mn+'.',s:'Touche plusieurs réponses, puis Continuer.'}}if(nx&&(sel||window.__vgQ===qkey()))return {el:nx,t:'Valide tes choix.'};
  const o=V('#qz .qzo.rec')||V('#qz .qzo');if(o)return {el:o,t:'Réponds comme tu veux : 13 questions pour construire TON programme.',s:'Le premier choix est souvent celui conseillé.'};
  return nx?{el:nx,t:'Continue.'}:null},
 ()=>{const b=V('#enter');return b&&{el:b,t:'Bienvenue dans Gymonsters !',s:'Touche ENTRER pour commencer.'}},
 ()=>(!localStorage.getItem('gym_cfg')&&!$1('#qz'))?{el:null,t:''}:null,
 ()=>{const e=V('#evo #lg_e');if(!e||$1('#qz')||V('#enter')||!localStorage.getItem('gym_cfg'))return null;const p=V('#evo #lg_p'),c=$1('#evo #lg_cs');
  if(empty(e))return {el:e,t:'Invente un email : c’est une démo, aucun mail n’est envoyé.',s:'Le code de Kenji est déjà rempli grâce à son lien.'};
  if(p&&String(p.value||'').length<6)return {el:p,t:'Choisis un mot de passe de 6 caractères.'};
  if(c&&!c.checked)return {el:c,t:'Accepte l’enregistrement de tes douleurs et ressentis.',s:'Obligatoire pour créer un compte.'};
  return {el:V('#evo [data-act=lgup]'),t:'Crée ton compte.',s:'Avec le code d’un ami, tu reçois un cadeau dès l’arrivée.'}},
 ()=>!window.__SESS?{el:null,t:''}:null,
 ()=>{const b=V('#evo [data-act=duelok]');return b&&{el:b,t:'Ton premier duel : l’Ombre, ton double, a déjà fait sa séance.',s:'Touche OK : une séance et tu reprends la tête.'}},
 ()=>{const go=V('#app [data-act=go]');return go&&{el:go,t:'Voici les exercices du jour.',s:'Touche START pour lancer la séance.'}},
 ()=>{const kg=V('#app input[data-f=kg]');if(!kg)return null;const rp=V('#app input[data-f=reps]');
  if(!F('fiche')){const f=V('#app .fiq');if(f)return {el:f,t:'Chaque exercice a sa fiche.',s:'Touche FICHE pour voir comment bien le faire.'}}
  if(empty(kg))return {el:kg,t:'Ta 1re série : entre la charge soulevée.',s:'Exemple : 40.'};
  if(rp&&empty(rp))return {el:rp,t:'Puis le nombre de répétitions.',s:'Exemple : 8.'};
  const fin=$1('#app [data-act=finish]');return fin&&{el:fin,t:'Pour la visite, une série suffit.',s:'Termine ta séance : tes XP tombent.'}},
 ()=>{const fin=V('#app [data-act=finish]');return fin&&{el:fin,t:'Termine ta séance.'}},
 ()=>{if(!sessDone()){const s=V('#app .rgcta[data-act=start]')||V('#app [data-act=start]');return s&&{el:s,t:'Lance ta séance du jour.',s:'Ton programme a été construit d’après tes réponses.'}}return null},
 ()=>{if($1('#dojo.on')){SET('dojo');const x=V('#dojo .djx,#dojo [data-dj=close],#dojo [aria-label=Fermer]');return {el:x,t:'Ton dojo : ta créature, tes trophées, ta collection.',s:x?'Ferme-le pour terminer la visite.':''}}return null},
 ()=>{if(!sessDone())return null;
  if(!F('duel')){if(V('#nav [data-v=duel].on')){const c=V('#app .d2card h2')||V('#app .d2card');if(c)return {el:c,k:'duel',t:'Ton duel de la semaine contre Kenji.',s:'Chacun est jugé sur son propre objectif : un débutant peut battre un confirmé.'};const o=V('#app .card h2')||V('#app .card')||V('#nav [data-v=duel]');return {el:o,k:'duel',t:'Ici, tes duels de la semaine.',s:'Contre l’Ombre (ton double), et contre les amis qui ont ton code.'}}return {el:V('#nav [data-v=duel]'),t:'Bravo, ta 1re séance est faite !',s:'Va voir ton duel contre Kenji.'}}
  if(!F('dojo')){const d=V('#app [data-dj=open]');if(d)return {el:d,t:'Dernière étape : ton dojo.',s:'Ta créature y vit, avec tes trophées.'};return {el:V('#nav [data-v=home]'),t:'Reviens à l’accueil.'}}
  if(!F('end')){SET('end');const m=document.createElement('div');m.id='vgend';m.innerHTML='<div><h2>VISITE TERMINÉE</h2><p>Tu as fait tout le parcours d’un nouveau joueur : quiz, créature, compte avec le code d’un ami, cadeau, première séance, duel et dojo.</p><p style="opacity:.75;font-size:13px">Tu peux continuer à explorer librement, ou tout recommencer.</p><button class="btn full" data-vgx="ok">Explorer librement</button><button class="btn ghost full" data-vgx="re">↺ Recommencer la visite</button></div>';
   m.addEventListener('click',e=>{const b=e.target.closest('[data-vgx]');if(!b)return;if(b.dataset.vgx==='re')bar.querySelector('[data-vg=reset]').click();else m.remove()});document.body.appendChild(m)}
  return null}
];
let last=null;
function tick(){if(!document.body.contains(cur))return;let g=null;if(on){for(const r of R){try{g=r()}catch(e){g=null}if(g)break}}
 if(!g||!g.el){window.__vgT=null;window.__vgTxt=g?g.t||'':'';cur.style.display='none';bub.style.display='none';last=null;return}
 const el=g.el;window.__vgT=el;window.__vgTxt=g.t;if(el!==last){last=el;const r0=el.getBoundingClientRect();if(r0.top<60||r0.bottom>innerHeight-110)el.scrollIntoView({block:'center',behavior:'smooth'})}
 const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 cur.style.display='';cur.style.left=x+'px';cur.style.top=y+'px';
 bub.style.display='';bub.innerHTML=g.t+(g.s?'<small>'+g.s+'</small>':'')+(g.k?'<button class="vgnx" data-vk="'+g.k+'">Suivant ▸</button>':'')+'<span class="vgact"><button data-vg="tog">Masquer le guide</button><button data-vg="reset">↺ Recommencer la visite</button></span>';bub.style.pointerEvents='none';
 const bh=bub.offsetHeight||60,low=y>innerHeight*.55;bub.style.top=(low?Math.max(46,Math.min(r.top-bh-30,innerHeight*.3)):Math.max(r.bottom+34,innerHeight-bh-96))+'px'}
setInterval(tick,350);addEventListener('scroll',()=>{last=last;tick()},{passive:true});addEventListener('resize',tick);
})();
