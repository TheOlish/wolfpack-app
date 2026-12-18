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
(()=>{const K='fre_evo_seen2';let n=0;const tick=()=>{n++;try{
 if(S.mode==='cloud'&&S.view==='home'&&!$('#evo').classList.contains('on')&&!document.getElementById('vr')&&!document.getElementById('nz')){
  const lv=S.st.lvl|0;let seen=localStorage.getItem(K);seen=seen==null?lv-1:+seen;
  if(lv>seen&&lv>0){localStorage.setItem(K,lv);runEvo(Math.max(0,lv-1),lv);return}
  if(seen!==lv)localStorage.setItem(K,lv);return}}catch(e){}
 if(n<60)setTimeout(tick,1500)};setTimeout(tick,2500)})();
{const _ru=runEvo;runEvo=function(f,t){try{localStorage.setItem('fre_evo_seen2',t)}catch(e){}return _ru.apply(this,arguments)}}

/* ---------- durée de séance : quand le cardio grandit, des séries d'accessoires sautent ----------
   On compare le cardio du jour au cardio d'avant le nouveau plan (semaine 5). Au-delà de 5 min en plus,
   on retire une série aux accessoires (du dernier exo vers le premier, jamais sous 2 séries,
   jamais l'exo lourd du jour), jusqu'à compenser. La durée affichée suit. */
const FRE_MIN0={};Object.keys(P).forEach(d=>{FRE_MIN0[d]=P[d].min});
const FRE_SLD=new Map();Object.keys(P).forEach(d=>P[d].ex.forEach(sl=>FRE_SLD.set(sl,d)));
function freCuts(d,c){const day=P[d],z={cut:{},extra:0,saved:0};if(!day||!c||c.W<5)return z;
 const o=FIN[day.fin]||FIN.walk,old=c.dl?o.dl:o.v[c.b-1],nw=+finOf(d,c).v||0,extra=Math.max(0,nw-old),need=extra-5;let saved=0;const cut={};
 for(let pass=0;pass<2&&saved<need;pass++)for(const sl of [...day.ex].reverse()){if(saved>=need)break;if(sl.t!=='dp')continue;
  const base=c.dl?sl.sets-1:sl.sets;if(base-(cut[sl.id]||0)<=2)continue;cut[sl.id]=(cut[sl.id]||0)+1;saved+=(45*(sl.uni?2:1)+(sl.rest||60))/60}
 return {cut,extra,saved}}
{const _pr=presc;presc=function(sl,c,soft){const r=_pr.apply(this,arguments);try{const d=FRE_SLD.get(sl);if(d&&r&&r.sets){const k=freCuts(d,c).cut[sl.id];if(k)r.sets=Math.max(2,r.sets-k)}}catch(e){}return r}}
Object.keys(P).forEach(d=>{try{Object.defineProperty(P[d],'min',{configurable:true,get(){try{const r=freCuts(d,ctx());return Math.round(FRE_MIN0[d]+r.extra-r.saved)}catch(e){return FRE_MIN0[d]}}})}catch(e){}});
