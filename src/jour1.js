/* jour1.js — un premier jour léger, et une raison de revenir chaque jour (Gymonsters)
   - Jour 1 : quiz, œuf, 3 bulles de Nezumi, une séance. Pas de popup de duel (l'Ombre a déjà des points le soir), pas de boss.
   - La carte garde le boss secret : « il se réveille demain ».
   - Après la 1re séance du jour 1 : Nezumi annonce le réveil du gardien, et un rappel téléphone part pour le lendemain.
   - Ensuite, un seul moment guidé par jour : le boss (jour 2), puis une leçon de Nezumi par jour. */
function j1Start(){try{return APP==='gym'&&typeof GCFG!=='undefined'&&GCFG&&GCFG.start||''}catch(e){return ''}}
function j1Day(){const s=j1Start();return !!s&&s===today()}
/* 1. pas de popup de duel le jour de l'inscription : le compteur est vu comme lu pour cette semaine */
if(typeof duelPop==='function'){const _d=duelPop;duelPop=function(){if(j1Day()){try{localStorage.setItem(DUEL_KEY,OPP_REV+'|'+wkStart(today()))}catch(e){}return}return _d.apply(this,arguments)}}
/* 2. la carte : le boss dort encore le premier jour */
if(typeof voyCard==='function'){const _c=voyCard;voyCard=function(){let h=_c.apply(this,arguments);try{if(j1Day())h=h.replace(/<small class="voyk">[\s\S]*?<\/small>/,'<small class="voyk">⚔️ Un gardien dort au fond de la jungle… Il se réveille demain.</small>')}catch(e){}return h}}
/* 3. après la première séance du jour 1 : l'annonce, une seule fois */
(()=>{const K=()=>LK+'_j1fin';let n=0,calm=0;const tick=()=>{n++;try{
 if(!j1Day()||VIEW||localStorage.getItem(K()))return;
 if(!(typeof doneLogs==='function'&&doneLogs().some(l=>l.date===today())))return;
 if(S.view!=='home'||(typeof NZ!=='undefined'&&NZ)||document.querySelector('#evo.on,#eva,#vr,#szm,#story,#qz,#egg,#bilp,#trs,#dp,#hw')||(S.cur&&S.view==='sess')){calm=0;return}
 if(++calm<2)return;/* 4 s de calme sur l'accueil après la séance */
 localStorage.setItem(K(),today());nzStart('j1fin');try{if(typeof natSched==='function')natSched()}catch(e){}try{mtr('j1_tease')}catch(e){}
}catch(e){}};setInterval(tick,2000)})();
/* 4. « Défie un proche » : pas le premier jour, mais après la 2e séance, quand le joueur est lancé */
if(typeof dpCheck==='function'){const _p=dpCheck;dpCheck=function(){try{if(j1Day()||!(typeof doneLogs==='function'&&doneLogs().length>=2))return}catch(e){return}return _p.apply(this,arguments)}}
