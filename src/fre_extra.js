const APP='fre',APP_WHO='Fré',APP_FOR='de Fré',APP_TITLE='Fré · Glute Club',APP_OWNER=false;
function duelMine(){const dl=doneLogs().slice().sort((a,b)=>lkey(a).localeCompare(lkey(b)));const last=dl[dl.length-1];
 return {name:'Fré',crea:CREA[S.st.lvl],status:STATUS[S.st.lvl].n,lvl:S.st.lvl,logs:freSess(),chk:S.checkins.map(c=>({date:c.date})),quests:freQ(),rev:dl.length+'|'+(last?last.id:''),upd:Date.now()}}
function setOpp(d,live){const prev=OPP_REV;
 Object.assign(OPP,{lvl:d.lvl|0,name:d.name||'Oli',crea:d.crea||'Louvi',status:d.status||'Louveteau',logs:d.logs||[],chk:d.chk||[],quests:d.quests||{}});OPP_REV=d.rev||'';
 if(live&&!VIEW&&prev!==OPP_REV){const f=OPP.logs.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(S.view==='sess'||$('#evo').classList.contains('on'))toast(`Oli vient de boucler sa séance${f?' '+f.n:''} ! Regarde le duel après ta séance.`,5000);else duelPop()}
 if(S.view!=='sess')rerender()}
function bootPopup(){if(!VIEW)nextPopup()}
