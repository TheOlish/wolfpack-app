/* ---------- 23 déc. : « Objectif Pro, bientôt » (fausse porte pendant la bêta, Gymonsters seulement) ----------
   Mesure la demande et le prix avant de coder le Pro : moitié des joueurs voit 7,99 €, l'autre 9,99 € (tirage fixe par compte).
   Événements : pro_vu (fiche ouverte), pro_choix {prix, choix: abo | pass | non}. Rien n'est vendu, rien n'est débité. */
const PROK='gz_pro_choix';
const proPrix=()=>{const id=String((typeof ME!=='undefined'&&ME)||'x');let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;return h%2?'9,99':'7,99'};
function proOpen(){document.getElementById('hw')?.remove();const p=proPrix(),ch=localStorage.getItem(PROK);const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Objectif Pro');
 el.innerHTML=`<div class="hwbox"><h2>⭐ Objectif Pro <span style="font:700 12px Inter;background:#f5c451;color:#111;border-radius:99px;padding:3px 8px;vertical-align:middle">BIENTÔT</span></h2>
 <p class="sm">Tu choisis un objectif et une date (« 130 kg au couché en mars », « -6 kg avant l’été », « finir un semi »). L’appli construit ton plan à rebours et l’adapte chaque semaine.</p>
 <ul class="sm" style="margin:6px 0 10px 18px;line-height:1.55"><li>Plan ajusté selon tes vraies séances, tes ratés et tes records</li><li>Prévision : « à ce rythme, tu y es le 15 mars »</li><li>Bilan de la semaine fait par Nezumi</li><li>Tests de max au bon moment</li><li>Sans aucune pub</li></ul>
 <p class="xs mut">Le jeu reste le même pour tout le monde : le Pro ne donne ni XP ni points en plus.</p>
 ${ch?`<p class="sm" style="margin-top:12px"><b>Merci, c’est noté.</b> On te prévient dans l’appli dès que ça sort, avec le tarif fondateur.</p><button class="btn gold full" data-act="hwclose">OK</button>`
 :`<h3>Comment tu préférerais y accéder ?</h3>
 <div style="display:flex;flex-direction:column;gap:8px;margin:8px 0 6px">
  <button class="btn gold full" data-pro="abo">${p} €/mois (ou 59,99 €/an)</button>
  <button class="btn full" data-pro="pass">Regarder une pub = 24 h de Pro</button>
  <button class="btn full" data-pro="non" style="opacity:.75">Ça ne m’intéresse pas</button></div>
 <p class="xs mut">Rien n’est payé aujourd’hui : on veut juste savoir ce qui te plairait.</p>`}</div>`;
 document.body.appendChild(el);try{mtr('pro_vu',{prix:p,deja:!!ch})}catch(e){}}
document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest)return;
 if(t.closest('[data-act=proopen]')){ev.preventDefault();ev.stopPropagation();proOpen();return}
 const b=t.closest('[data-pro]');if(b){ev.stopPropagation();const c=b.dataset.pro;try{localStorage.setItem(PROK,c);mtr('pro_choix',{prix:proPrix(),choix:c})}catch(e){}proOpen()}},true);
if(APP==='gym'){
 (()=>{const st=document.createElement('style');st.textContent=`.procard{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0;border:1px solid #c9a24a;border-radius:16px;padding:12px 14px;background:linear-gradient(135deg,rgba(245,196,81,.14),rgba(245,196,81,.03));color:inherit;text-align:left;cursor:pointer}
 .procard b{display:block;font:800 15px Inter,sans-serif;color:#f5c451}.procard small{display:block;font:500 12.5px Inter,sans-serif;opacity:.8;margin-top:2px}.procard>span{font-size:26px}`;document.head.appendChild(st)})();
 /* une entrée dans le menu, et une carte discrète en bas de l'accueil */
 if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-act=proopen]'))a.insertAdjacentHTML('beforebegin','<button class="rgmi" data-act="proopen"><span>⭐</span><div>Objectif Pro<small>Bientôt : ton plan construit autour de ton objectif</small></div></button>')}catch(e){}}}
 if(typeof render==='function'){const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S.view!=='home'||VIEW)return r;const app=document.getElementById('app');if(app&&!app.querySelector('.procard')&&!localStorage.getItem(PROK)&&(typeof doneLogs!=='function'||doneLogs().length>=2))app.insertAdjacentHTML('beforeend','<button class="procard" data-act="proopen"><span>⭐</span><div><b>Objectif Pro · bientôt</b><small>Un objectif, une date, un plan qui s’adapte. Dis-nous ce que tu en penses.</small></div></button>')}catch(e){}return r}}
}
