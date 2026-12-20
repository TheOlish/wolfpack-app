/* ---------- douleur pendant une séance (Gymonsters) : sur chaque exercice, « Ça fait mal » propose une version plus douce ou l'arrêt de l'exercice, sans pénalité ---------- */
const PNJ=['k','b','s','n','e','w','h','a'];
const pnFlags=k=>{const e=(typeof GLIB!=='undefined'&&GLIB[k])||null;return e?PNJ.filter(f=>(e[3]||'').includes(f)):[]};
function pnGentle(sl,cur){const pat=(GLIB[cur]||[])[1],pl=GCFG.lieu,bw=(GPROG[GCFG.prog]||{}).bw,f0=pnFlags(cur);
 const fits=k=>{const e=GLIB[k];if(!e||k===cur||e[1]!==pat)return false;if(!e[2].includes(pl)&&!(pl==='S'&&e[2].includes('H'))&&!(bw&&e[2].includes('P')))return false;return !e[3].includes('x')};
 const score=k=>{const f=pnFlags(k);return f.filter(x=>f0.includes(x)).length*10+f.length+(sl.v.includes(k)?0:.5)};
 const c=[...new Set([...sl.v,...Object.keys(GLIB)])].filter(fits).sort((a,b)=>score(a)-score(b));
 const best=c[0];if(!best)return null;return score(best)<f0.length*10?best:null}
function pnNote(t){const cur=S.cur;cur.fb=cur.fb||{};cur.fb.pain=((cur.fb.pain||'').trim()?cur.fb.pain.trim()+' · ':'')+t}
(()=>{const st=document.createElement('style');st.textContent=`.pnb{background:none;border:0;color:inherit;opacity:.65;font:inherit;font-size:13px;text-decoration:underline;padding:8px 0 0;cursor:pointer}
.pnbox{margin:10px 0 0;padding:12px;border:1px solid var(--line,#333);border-radius:12px}.pnbox .btn{margin-top:8px}.pnstop{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.05)}`;document.head.appendChild(st)})();
{const _v=vSess;vSess=function(){let h=_v.apply(this,arguments);try{const cur=S.cur;if(!cur||VIEW)return h;
 const parts=h.split('<div class="card ex">');for(let i=1;i<parts.length;i++){const m=parts[i].match(/data-k="([^"]+)" data-i="0"/);if(!m)continue;const key=m[1],ent=cur.ex[key];if(!ent||(ent.sets[0]&&ent.sets[0].k==='kb'))continue;
  const day=P[cur.day],sl=day&&day.ex.find(x=>(x.slot||x.id)===ent.slot);if(!sl)continue;
  if(ent.stop){parts[i]=parts[i].replace('<div class="sets">','<div class="sets" style="display:none">')
    .replace(/(<h3>[^<]*<\/h3>)/,`$1<div class="pnstop sm">Exercice arrêté (douleur). Aucune pénalité. <button class="pnb" data-act="pnundo" data-k="${key}">Annuler</button></div>`);continue}
  let box='';if(cur.pnOpen===key){const g=pnGentle(sl,key);
   box=`<div class="pnbox"><b>On adapte ?</b><p class="xs mut" style="margin:4px 0 0">Douleur vive, articulaire, ou qui ne passe pas : arrête, et parles-en à un professionnel de santé.</p>
   ${g?`<button class="btn full" data-act="pnswap" data-k="${key}" data-g="${g}">Remplacer par : ${esc(vName(g))}</button>`:''}
   <button class="btn ${g?'ghost ':''}full" data-act="pnstop" data-k="${key}">Arrêter cet exercice</button>
   <button class="pnb" data-act="pnclose">Fausse alerte, je continue</button></div>`}
  parts[i]=parts[i].replace('<div class="sets">',(cur.pnOpen===key?box:`<button class="pnb" data-act="pnopen" data-k="${key}">Ça fait mal ?</button>`)+'<div class="sets">')}
 h=parts.join('<div class="card ex">')}catch(e){}return h}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act^=pn]');if(!b||!S.cur||S.view!=='sess'||VIEW)return;const a=b.dataset.act;
 if(!['pnopen','pnclose','pnswap','pnstop','pnundo'].includes(a))return;ev.stopPropagation();const cur=S.cur,key=b.dataset.k,ent=key&&cur.ex[key];
 if(a==='pnopen'){cur.pnOpen=key;rerender();return}
 if(a==='pnclose'){cur.pnOpen='';rerender();return}
 if(a==='pnundo'&&ent){delete ent.stop;rerender();save();return}
 if(a==='pnstop'&&ent){ent.stop=1;cur.pnOpen='';pnNote('douleur sur '+(ent.alt||ent.n)+', exercice arrêté');try{mtr('pain',{k:key,act:'stop'})}catch(e){}toast('Exercice arrêté. Écoute ton corps, c’est ça aussi être fort.',4000);rerender();save();return}
 if(a==='pnswap'&&ent){const g=b.dataset.g,sel=document.querySelector(`.card.ex select[data-f=var] option[value="${key}"]`);const s=sel&&sel.parentElement;if(!s||!VAR[g])return;
  if(![...s.options].some(o=>o.value===g)){const o=document.createElement('option');o.value=g;o.textContent=vName(g);s.insertBefore(o,s.lastElementChild)}
  cur.pnOpen='';pnNote('douleur sur '+(ent.alt||ent.n)+', remplacé par '+vName(g));try{mtr('pain',{k:key,act:'swap',to:g})}catch(e){}
  s.value=g;s.dispatchEvent(new Event('change',{bubbles:true}));toast('Remplacé par une version plus douce, aussi pour les prochaines fois. Tu peux revenir en arrière dans le menu.',4500)}},true);
