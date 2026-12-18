const APP='fre',APP_WHO='Fré',APP_FOR='de Fré',APP_TITLE='Fré · Glute Club',APP_OWNER=false;
function duelMine(){const dl=doneLogs().slice().sort((a,b)=>lkey(a).localeCompare(lkey(b)));const last=dl[dl.length-1];
 return {name:'Fré',crea:CREA[S.st.lvl],status:STATUS[S.st.lvl].n,lvl:S.st.lvl,logs:freSess(),chk:S.checkins.map(c=>({date:c.date})),quests:freQ(),rev:dl.length+'|'+(last?last.id:''),upd:Date.now()}}
function setOpp(d,live){const prev=OPP_REV;
 Object.assign(OPP,{lvl:d.lvl|0,name:d.name||'Oli',crea:d.crea||'Louvi',status:d.status||'Louveteau',logs:d.logs||[],chk:d.chk||[],quests:d.quests||{}});OPP_REV=d.rev||'';
 if(live&&!VIEW&&prev!==OPP_REV){const f=OPP.logs.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(S.view==='sess'||$('#evo').classList.contains('on'))toast(`Oli vient de boucler sa séance${f?' '+f.n:''} ! Regarde le duel après ta séance.`,5000);else duelPop()}
 if(S.view!=='sess')rerender()}
function bootPopup(){if(!VIEW)nextPopup()}
/* évolution validée depuis un autre appareil (ou par Oli) : l'animation façon Game Boy se joue à la prochaine ouverture */
(()=>{const K='fre_evo_seen';let n=0;const tick=()=>{n++;try{
 if(S.mode==='cloud'&&S.view==='home'&&!$('#evo').classList.contains('on')&&!document.getElementById('vr')&&!document.getElementById('nz')){
  const lv=S.st.lvl|0;let seen=localStorage.getItem(K);seen=seen==null?lv-1:+seen;
  if(lv>seen&&lv>0){localStorage.setItem(K,lv);runEvo(Math.max(0,lv-1),lv);return}
  if(seen!==lv)localStorage.setItem(K,lv);return}}catch(e){}
 if(n<60)setTimeout(tick,1500)};setTimeout(tick,2500)})();
{const _ru=runEvo;runEvo=function(f,t){try{localStorage.setItem('fre_evo_seen',t)}catch(e){}return _ru.apply(this,arguments)}}
