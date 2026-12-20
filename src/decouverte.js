/* ---------- séance découverte (Gymonsters) : 20 min au poids du corps, sans matériel, faisable dès le jour de l'inscription ----------
   Elle n'entre pas dans la rotation du programme (propriété non énumérable de P) mais compte comme une vraie séance. */
(()=>{try{if(P.DEC)return;
 const mk=(p,i,k,sets,rr,rest)=>({id:p+'D'+i,v:[k],t:'dp',sets,rr,rpe:6,rest,c:GLIB[k][6]});
 const ex=[mk('MO',0,'g_cat',1,[8,10],20),mk('SQ',1,'g_bwsq',2,[10,15],45),mk('PH',2,'g_pu',2,[5,12],45),mk('GL',3,'g_gb',2,[12,15],45),mk('CO',4,'g_dbug',2,[6,10],30),mk('CO',5,'g_plank',2,[20,30],30)];
 Object.defineProperty(P,'DEC',{value:{n:'Séance découverte',s:'Poids du corps, sans matériel, à la maison ou en salle',min:20,fin:'fDEC',ex},enumerable:false});
 FIN.fDEC={m:'Autre',v:[5,5,5],dl:5}}catch(e){}})();
const decOffer=()=>{try{return !VIEW&&!doneLogs().length&&!S.logs.some(l=>l.day==='DEC'&&l.status==='done')}catch(e){return false}};
{const _c=rgCTA;rgCTA=function(){let h=_c.apply(this,arguments);try{if(decOffer())h+=`<button class="card rgdec" data-act="start" data-d="DEC"><small>PAS ENCORE PRÊT POUR LA SALLE ?</small><b>Séance découverte · 20 min</b><span>Au poids du corps, sans matériel, même dans ton salon. Elle compte comme une vraie séance, avec +100 XP de bonus « premier pas ».</span><i aria-hidden="true">▶</i></button>`}catch(e){}return h}}
(()=>{const st=document.createElement('style');st.textContent=`.rgdec{display:block;width:100%;text-align:left;position:relative;cursor:pointer;color:inherit;font:inherit;padding:14px 48px 14px 16px}.rgdec small{display:block;font-size:11px;letter-spacing:.08em;opacity:.7;font-weight:700}.rgdec b{display:block;font-size:18px;margin:4px 0 2px}.rgdec span{display:block;font-size:13px;opacity:.75}.rgdec i{position:absolute;right:16px;top:50%;transform:translateY(-50%);font-style:normal;opacity:.8}`;document.head.appendChild(st)})();
{const _v=vSess;vSess=function(){let h=_v.apply(this,arguments);try{if(S.cur&&S.cur.day==='DEC')h=h.replace(/Objectif : autre, 5 min/,'Bonus : 5 min de marche rapide ou de montée d’escaliers. À noter dans « Autre ».').replace(/<p class="sm mut" style="margin:0 0 10px">/,'<p class="sm mut" style="margin:0 0 10px">Ta première séance : vas-y tranquille, l’important c’est de la finir. ')}catch(e){}return h}}
/* aperçu et séance : « Découverte » au lieu du code DEC, et les exercices en secondes affichés en secondes */
const decFix=h=>{h=h.replace(/<span class="pill">DEC<\/span>/g,'<span class="pill">Découverte</span>');
 return h.replace(/(\(secondes[^<]*<\/[^>]+>[\s\S]{0,400}?)(\d+)-(\d+) reps à poids du corps/g,'$1$2-$3 s')};
{const _p=vPrev;vPrev=function(){let h=_p.apply(this,arguments);try{h=decFix(h)}catch(e){}return h}}
{const _v=vSess;vSess=function(){let h=_v.apply(this,arguments);try{h=h.replace(/<span class="pill">DEC<\/span>/,'<span class="pill">Découverte</span>')}catch(e){}return h}}
