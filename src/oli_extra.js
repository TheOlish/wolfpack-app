const APP='oli',APP_WHO='Oli',APP_FOR='d’Oli',APP_TITLE='Oli · Wolfpack',APP_OWNER=true;
/* ---------- duel avec Fré ---------- */
let OPP_REV='';
const OPP={name:'Fré',crea:'Taurette',status:'Avion de chasse',logs:[],chk:[],quests:{}};
const FREI=`<svg viewBox="0 0 120 120" aria-label="Fré"><path d="M30 30c-10-14-8-24 2-26-2 10 4 18 14 22ZM90 30c10-14 8-24-2-26 2 10-4 18-14 22Z" fill="#f5c451" stroke="#15161c" stroke-width="2.5"/><path d="M60 26c24 0 36 18 36 38 0 24-17 42-36 42S24 88 24 64c0-20 12-38 36-38Z" fill="#ff8cc6" stroke="#15161c" stroke-width="2.5"/><path d="M60 74c12 0 20 6 20 14s-9 14-20 14-20-6-20-14 8-14 20-14Z" fill="#ffd1e6"/><circle cx="53" cy="88" r="3" fill="#15161c"/><circle cx="67" cy="88" r="3" fill="#15161c"/><circle cx="46" cy="60" r="5" fill="#15161c"/><circle cx="74" cy="60" r="5" fill="#15161c"/><circle cx="48" cy="58" r="1.6" fill="#fff"/><circle cx="76" cy="58" r="1.6" fill="#fff"/><path d="M56 34l4-8 4 8" fill="#ff3d9a"/></svg>`;
const wkStart=d=>{const x=new Date(d+'T12:00');const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);return iso(x)};
const addD=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
function duelPts(sessions,chk,quests,ws,otherDates){
 const we=addD(ws,6),inW=d=>d>=ws&&d<=we;const ss=sessions.filter(x=>inW(x.date)).slice(0,4);
 const r={s:ss.length*100,c:Math.min(4,ss.filter(x=>x.cardio).length)*50,b:chk.some(c=>inW(c.date))?30:0,q:0,duo:0};
 for(const [d,n] of Object.entries(quests))if(inW(d))r.q+=Math.min(4,n)*10;
 r.duo=[...new Set(ss.map(x=>x.date))].filter(d=>otherDates.includes(d)).length*40;r.x=ss.reduce((a,x)=>a+(x.b||0),0);r.t=r.s+r.c+r.b+r.q+r.duo+r.x;return r}
function mySess(){return doneLogs().map(l=>({date:l.date,n:P[l.day]?P[l.day].n:l.day,cardio:cardioDone(l),b:bonusOf(l)}))}
function myQ(){const c=ctx(),o={};for(const [d,q] of Object.entries(S.quests))o[d]=Object.values(qDone(q,c)).filter(Boolean).length;return o}
function duelWeek(ws){const ms=mySess(),os=OPP.logs;
 return {m:duelPts(ms,S.checkins,myQ(),ws,os.map(x=>x.date)),o:duelPts(os,OPP.chk,OPP.quests,ws,ms.map(x=>x.date))}}
function duelLine(w,ws,past){const d=w.m.t-w.o.t,a=Math.abs(d);
 if(past)return d>0?`Semaine du ${fmtD(ws)} : victoire d’Oli, ${w.m.t} à ${w.o.t}.`:d<0?`Semaine du ${fmtD(ws)} : Fré l’emporte, ${w.o.t} à ${w.m.t}. Revanche cette semaine.`:`Semaine du ${fmtD(ws)} : égalité parfaite, ${w.m.t} partout.`;
 if(!w.m.t&&!w.o.t)return 'Nouvelle semaine, compteurs à zéro. Le premier qui s’entraîne prend la tête.';
 if(d>200)return `Oli creuse l’écart : ${a} points d’avance. Fré va devoir sortir le grand jeu.`;
 if(d>50)return `Oli mène de ${a} points. Rien n’est joué.`;
 if(d>=-50)return a?`Coude à coude ! ${a} points d’écart seulement. Un cardio peut tout changer.`:'Égalité parfaite. Qui va craquer en premier ?';
 if(d>=-200)return `Fré passe devant de ${a} points. Une séance et tu reprends la tête.`;
 return `Fré s’envole avec ${a} points d’avance. La meute doit lancer la remontada.`}
function duelHist(){const out=[];let ws=wkStart('2026-11-30');const cur=wkStart(today());while(ws<cur){out.push([ws,duelWeek(ws)]);ws=addD(ws,7)}return out.reverse()}
function vDuel(){
 const ws=wkStart(today()),w=duelWeek(ws),T=Math.max(1,w.m.t+w.o.t),pm=Math.round(w.m.t/T*100);
 const rows=[['Séances (100)','s'],['Cardio (50)','c'],['Quêtes (10)','q'],['Bilan (30)','b'],['Séance duo (40)','duo'],['Bonus effort','x'],['Challenges (30)','ch']];
 const os=OPP.logs.filter(x=>x.date>=ws).sort((a,b)=>b.date.localeCompare(a.date));const md=mySess().map(x=>x.date);const hist=duelHist();
 return `<div class="wrap"><div class="top"><span class="pill">Duel</span><span class="pill">Semaine du ${fmtD(ws)}</span></div>
 <div class="panel"><div class="burst"></div><div style="position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;padding:14px">
 <div style="text-align:center">${sprite(S.st.lvl,'','vs')}<div class="it" style="font-size:22px">Oli</div><div class="num" style="font-size:44px;color:var(--acc2)">${w.m.t}</div></div>
 <div class="it" style="font-size:30px;color:var(--steel)">VS</div>
 <div style="text-align:center"><div class="vs" style="margin:0 auto">${FREI}</div><div class="it" style="font-size:22px">Fré</div><div class="num" style="font-size:44px;color:#ff8cc6">${w.o.t}</div></div></div>
 <div style="position:relative;margin:0 14px 14px;height:14px;border-radius:3px;overflow:hidden;background:#ff3d9a;transform:skew(-15deg)"><i style="display:block;height:100%;width:${pm}%;background:linear-gradient(90deg,var(--acc),var(--acc2))"></i></div>
 <p class="sm mut" style="position:relative;text-align:center;margin:0 0 12px">Fré · statut ${esc(OPP.crea)} (${esc(OPP.status)})</p></div>
 <div class="card love"><p>${esc(duelLine(w,ws))}</p><span class="sig">— Le commentateur du duel</span></div>
 <div class="card"><h2>Le détail</h2>${rows.map(([n,k])=>`<div class="bar"><div><span>${n}</span><b><span style="color:var(--acc2)">${w.m[k]}</span> · <span style="color:#ff8cc6">${w.o[k]}</span></b></div></div>`).join('')}
 <p class="xs mut" style="margin:12px 0 0">Score équilibré : séances (4 max), cardio, quêtes (4 par jour max), bilan. Une séance faite le même jour que l’autre = séance duo, +40 pour chacun. Bonus effort : +15 par exo en plus (2 max), +25 pour un cardio en plus.</p></div>
 <div class="card"><h2>Les séances de Fré</h2>${os.length?os.map(x=>`<div class="li"><span>${fmtD(x.date)} · <b>${esc(x.n)}</b>${md.includes(x.date)?' <span class="badge go">DUO</span>':''}</span><b>+${100+(x.cardio?50:0)+(x.b||0)}</b></div>`).join(''):'<p class="sm mut">Pas encore de séance cette semaine.</p>'}</div>
 ${hist.length?`<div class="card"><h2>Semaines passées</h2>${hist.map(([d,h])=>`<div class="li"><span>${fmtD(d)}</span><b>${h.m.t>h.o.t?'Oli':h.m.t<h.o.t?'Fré':'Égalité'} · ${h.m.t} – ${h.o.t}</b></div>`).join('')}</div>`:''}
 <p class="ver">Version ${VERSION}</p></div>`;
}
const DUEL_KEY='wlf_duel';
function duelUnseen(){try{return localStorage.getItem(DUEL_KEY)!==OPP_REV+'|'+wkStart(today())}catch(e){return false}}
function duelPop(){const ws=wkStart(today()),w=duelWeek(ws),last=duelHist()[0];const ov=$('#evo');
 const fresh=OPP.logs.filter(x=>x.date>=ws).sort((a,b)=>b.date.localeCompare(a.date))[0];
 const lines=[];if(last&&last[0]===addD(ws,-7))lines.push(duelLine(last[1],last[0],true));if(fresh)lines.push(`Pendant ce temps, Fré a bouclé sa séance ${fresh.n}.`);lines.push(duelLine(w,ws));
 ov.innerHTML=`<div class="news"><span class="badge go">DUEL</span><div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin:10px 0"><div style="text-align:center">${sprite(S.st.lvl,'','vs')}<b class="num" style="font-size:34px;color:var(--acc2)">${w.m.t}</b></div><b class="it" style="color:var(--steel);font-size:24px">VS</b><div style="text-align:center"><div class="vs" style="margin:0 auto">${FREI}</div><b class="num" style="font-size:34px;color:#ff8cc6">${w.o.t}</b></div></div>
 ${lines.map(l=>`<p style="font:700 18px/1.3 Oswald,Inter,sans-serif;margin:8px 0">${esc(l)}</p>`).join('')}<button class="btn full" data-act="duelgo" style="margin-top:12px">Voir le duel</button><button class="btn ghost full" style="margin-top:8px" data-act="duelok">OK</button></div>`;
 ov.classList.add('on');paintAll()}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='duelok'||a==='duelgo'){ev.stopPropagation();try{localStorage.setItem(DUEL_KEY,OPP_REV+'|'+wkStart(today()))}catch(e){}$('#evo').classList.remove('on');$('#evo').innerHTML='';if(a==='duelgo'){S.view='duel';render();scrollTo(0,0)}}
 else if(a==='newsok')setTimeout(()=>{if(duelUnseen()&&!$('#evo').classList.contains('on'))duelPop()},600)},true);
function duelMine(){const dl=doneLogs().slice().sort((a,b)=>lkey(a).localeCompare(lkey(b)));const last=dl[dl.length-1];
 return {name:'Oli',crea:CREA[S.st.lvl],status:STATUS[S.st.lvl].n,lvl:S.st.lvl,logs:mySess(),chk:S.checkins.map(c=>({date:c.date})),quests:myQ(),rev:dl.length+'|'+(last?last.id:''),upd:Date.now()}}
function setOpp(d,live){const prev=OPP_REV;
 Object.assign(OPP,{lvl:d.lvl|0,name:d.name||'Fré',crea:d.crea||'Taurette',status:d.status||'Avion de chasse',logs:d.logs||[],chk:d.chk||[],quests:d.quests||{}});OPP_REV=d.rev||'';
 if(live&&!VIEW&&prev!==OPP_REV){const f=OPP.logs.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(S.view==='sess'||$('#evo').classList.contains('on'))toast(`Fré vient de boucler sa séance${f?' '+f.n:''} !`,5000);else duelPop()}
 if(S.view!=='sess')rerender()}
function bootPopup(){if(VIEW)return;if(!newsSeen())return showNews();if(duelUnseen())duelPop()}
