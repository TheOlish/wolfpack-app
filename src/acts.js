/* ---------- activités en plus : séance libre, course, autre sport ----------
   XP : 7 séances max par semaine (programme + activités) ; les séances du programme comptent toujours.
   Duel : une activité de 30 min et plus compte comme une séance, sauf dans le duel Fré <-> Oli. */
let ACTX=0;
const ACT={t:'run',del:''};
const ASP={boxe:['Boxe','🥊'],combat:['MMA / lutte','🤼'],foot:['Foot','⚽'],basket:['Basket','🏀'],natation:['Natation','🏊'],velo:['Vélo','🚴'],raquette:['Tennis / padel','🎾'],yoga:['Yoga / mobilité','🧘'],rando:['Randonnée','🥾'],danse:['Danse','💃'],pole:['Pole dance','💫'],escalade:['Escalade','🧗'],autre:['Autre sport','⭐']};
const ASP_TOP={fre:['pole','yoga','danse']};
const aspLast=()=>{try{const L=ACTS().filter(x=>x.t==='sport'&&x.sp).sort((a,b)=>String(a.date).localeCompare(String(b.date)));return L.length?L[L.length-1].sp:((ASP_TOP[APP]||[])[0]||'')}catch(e){return ''}};
const aspOrder=()=>{const top=ASP_TOP[APP]||[],E=Object.entries(ASP);return E.filter(([k])=>top.includes(k)).sort((a,b)=>top.indexOf(a[0])-top.indexOf(b[0])).concat(E.filter(([k])=>!top.includes(k)))};
{const _la=lapply;lapply=function(){_la();try{S.acts=(((lload().state||{}).acts||{}).list)||[]}catch(e){S.acts=[]}}}
try{S.acts=(((lload().state||{}).acts||{}).list)||[]}catch(e){S.acts=[]}
const ACTS=()=>Array.isArray(S.acts)?S.acts:[];
const actName=x=>x.t==='run'?`Course${x.km?' '+fr(x.km)+' km':''}`:x.t==='muscu'?'Séance libre':(x.sp==='autre'&&x.spx?x.spx:(ASP[x.sp]||ASP.autre)[0]);
const actIc=x=>x.t==='run'?'🏃':x.t==='muscu'?'🏋️':(ASP[x.sp]||ASP.autre)[1];
const actCardio=x=>x.t==='run'||(x.t==='sport'&&(x.rpe|0)>=7);
const actXP=x=>Math.round(40+Math.min(120,Math.max(0,x.min|0))+(x.t==='run'?80:0)+(x.t==='sport'&&(x.rpe|0)>=7?40:0)+(x.t==='muscu'&&(x.rpe|0)>=7?20:0));
const actOrd=(a,b)=>(a.date+String(a.at||0).padStart(15,'0')).localeCompare(b.date+String(b.at||0).padStart(15,'0'));
/* ids des activités qui rapportent de l'XP : on remplit jusqu'à 7 séances par semaine */
function actCounted(){const n={};for(const l of doneLogs()){const w=wkStart(l.date);n[w]=(n[w]||0)+1}
 const ok=new Set();for(const x of ACTS().slice().sort(actOrd)){const w=wkStart(x.date);if((n[w]||0)<7){n[w]=(n[w]||0)+1;ok.add(x.id)}}return ok}
{const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const ok=actCounted(),t=today();for(const x of ACTS())if(ok.has(x.id)){const v=actXP(x);r.all+=v;if(x.date===t)r.day+=v}}catch(e){}return r}}
/* activités au format « séance » du duel (30 min et plus) */
const actSess=()=>ACTS().filter(x=>(x.min|0)>=30).sort(actOrd).map(x=>({date:x.date,n:actName(x),cardio:actCardio(x),b:0,a:1}));
const actMerge=(logs,act)=>(logs||[]).concat(act||[]).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)));
function mySessAll(){return mySess()}
const ACT_DUEL_FROM='2026-12-14';
if(APP==='oli'||APP==='fre'){
 /* Fré <-> Oli : les activités comptent dans votre duel à partir du lundi 14 déc. (semaines passées inchangées).
    Les activités d'avant cette date sont publiées à part (champ act) : seuls Darli et les amis les lisent. */
 const _ms=APP==='fre'?freSess:mySess,post=()=>actSess().filter(x=>x.date>=ACT_DUEL_FROM),pre=()=>actSess().filter(x=>x.date<ACT_DUEL_FROM);
 const f=function(){const r=_ms();return actMerge(r,ACTX?actSess():post())};
 if(APP==='fre')freSess=f;else mySess=f;
 mySessAll=function(){return actMerge(_ms(),actSess())};
 {const _dm=duelMine;duelMine=function(){const r=_dm();try{r.act=pre();const n=post().length;if(n)r.rev=(r.rev||'')+'|a'+n}catch(e){}return r}}
 {const _d2=duel2HTML;duel2HTML=function(){ACTX=1;try{return _d2()}finally{ACTX=0}}}
}else{
 /* Gymonsters et Darli : les activités comptent comme des séances partout */
 {const _ms=mySess;mySess=function(){return actMerge(_ms(),actSess())}}
 {const _dm=duelMine;duelMine=function(){const r=_dm();try{r.rev=(r.rev||'')+'|a'+actSess().length}catch(e){}return r}}
 {const _so=setOpp;setOpp=function(d,live){if(d&&Array.isArray(d.act))d={...d,logs:actMerge(d.logs,d.act)};return _so(d,live)}}
}
/* carte dans l'onglet Séance */
function actCard(){const ws=wkStart(today()),we=addD(ws,6),A=ACTS().filter(x=>x.date>=ws&&x.date<=we).sort(actOrd).reverse(),ok=actCounted();
 const run=d0=>ACTS().filter(x=>x.t==='run'&&x.date>=d0&&x.date<=we).reduce((a,x)=>a+(+x.km||0),0);const kw=run(ws),k4=run(addD(ws,-21));
 const row=x=>{const pace=x.t==='run'&&x.km>0?(()=>{const s=Math.round(x.min*60/x.km);return ` · ${Math.floor(s/60)}’${String(s%60).padStart(2,'0')}/km`})():'';
  return `<div class="actrow"><span class="ai">${actIc(x)}</span><span class="an"><b>${esc(actName(x))}</b><small>${fmtD(x.date)} · ${x.min} min${pace}${x.note?' · '+esc(x.note):''}${(x.min|0)<30?' · hors duel (moins de 30 min)':''}</small></span><span class="ax">${ok.has(x.id)?'+'+actXP(x)+' XP':'<span title="7 séances déjà comptées cette semaine">0 XP</span>'}</span><button class="adel" data-act="actdel" data-id="${x.id}" aria-label="Supprimer">${ACT.del===x.id?'Sûr ?':'✕'}</button></div>`};
 return `<div class="card actcard"><h2>Activités en plus</h2><p class="sm mut" style="margin:0 0 10px">Course, sport, séance hors programme : tout rapporte de l’XP, jusqu’à 7 séances par semaine${(APP==='oli'||APP==='fre')&&today()<ACT_DUEL_FROM?`. Dans le duel ${APP==='oli'?'contre Fré':'contre Oli'} : dès le lundi 14 décembre`:'. Dans le duel, 30 min et plus = une séance (4 max par semaine)'}.</p>
 ${A.length?A.map(row).join(''):''}${kw||k4?`<p class="xs mut" style="margin:8px 0 0">🏃 Course : ${fr(Math.round(kw*10)/10)} km cette semaine · ${fr(Math.round(k4*10)/10)} km sur 4 semaines</p>`:''}
 <button class="btn full" data-act="actnew" style="margin-top:12px">+ Ajouter une activité</button></div>`}
{const _vp=vPlan;vPlan=function(){const h=_vp();try{if(VIEW)return h;return h.replace(/<\/div>\s*$/,actCard()+'</div>')}catch(e){return h}}}
/* formulaire */
function actForm(){const t=ACT.t,days=[0,1,2,3,4,5,6].map(i=>addD(today(),-i));
 const seg=[['run','🏃 Course'],['sport','⚽ Sport'],['muscu','🏋️ Séance libre']].map(([k,l])=>`<button data-at="${k}" class="${t===k?'on':''}">${l}</button>`).join('');
 return `<div class="actbox" role="dialog" aria-label="Ajouter une activité"><h2>Ajouter une activité</h2><div class="actseg">${seg}</div>
 ${t==='sport'?`<label>Sport</label><select id="acsp">${aspOrder().map(([k,[n,i]])=>`<option value="${k}"${k===aspLast()?' selected':''}>${i} ${n}</option>`).join('')}</select><input id="acspx" maxlength="30" placeholder="Lequel ?" style="display:none">`:''}
 <label>Quand</label><select id="acday">${days.map((d,i)=>`<option value="${d}">${i===0?'Aujourd’hui':i===1?'Hier':fmtD(d)}</option>`).join('')}</select>
 <div class="acgrid"><div><label>Durée (min)</label><input id="acmin" inputmode="numeric" placeholder="${t==='run'?'45':'60'}"></div>${t==='run'?`<div><label>Distance (km)</label><input id="ackm" inputmode="decimal" placeholder="8"></div>`:''}</div>
 ${t!=='run'?`<label>Intensité ressentie : <b id="acrv">6</b>/10</label><input type="range" id="acrpe" min="1" max="10" value="6">`:''}
 <label>Note (facultatif)</label><input id="acnote" maxlength="80" placeholder="${t==='run'?'Ex : footing tranquille':t==='sport'?'Ex : sparring 5 rounds':'Ex : bras + abdos'}">
 <p id="acerr" class="sm" style="color:var(--red2);margin:8px 0 0;min-height:1em"></p>
 <div class="actbtns"><button class="btn ghost" data-act="actx">Annuler</button><button class="btn" data-act="actsave">Enregistrer</button></div></div>`}
function actOpen(){let m=$('#actm');if(!m){m=document.createElement('div');m.id='actm';document.body.appendChild(m)}m.innerHTML=actForm();m.classList.add('on')}
const actClose=()=>{const m=$('#actm');if(m)m.remove()};
async function actSave(){const v=id=>{const e=$('#'+id);return e?e.value.trim():''},err=t=>{const e=$('#acerr');if(e)e.textContent=t};
 const min=Math.round(num(v('acmin').replace(',','.')));if(!(min>=5&&min<=300))return err('Indique une durée entre 5 et 300 minutes.');
 const x={id:'a'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36),t:ACT.t,date:v('acday')||today(),min,at:Date.now()};
 if(x.t==='run'){const km=num(v('ackm').replace(',','.'));if(!(km>=0.5&&km<=100))return err('Indique la distance en km.');x.km=Math.round(km*100)/100}
 else x.rpe=Math.max(1,Math.min(10,+v('acrpe')||6));
 if(x.t==='sport'){x.sp=v('acsp')||'autre';if(x.sp==='autre'&&v('acspx'))x.spx=v('acspx').slice(0,30)}
 if(v('acnote'))x.note=v('acnote').slice(0,80);
 const list=ACTS().concat([x]).sort(actOrd).slice(-400);S.acts=list;await put('state','acts',{list});
 actClose();const ok=actCounted().has(x.id);toast(ok?`${actName(x)} ajoutée : +${actXP(x)} XP`:`${actName(x)} ajoutée. 7 séances déjà comptées cette semaine : pas d’XP en plus.`,4000);rerender()}
document.addEventListener('click',async e=>{if(VIEW)return;const at=e.target.closest('#actm [data-at]');if(at){e.preventDefault();ACT.t=at.dataset.at;actOpen();return}
 const b=e.target.closest('[data-act^=act]');if(!b)return;const a=b.dataset.act;if(!['actnew','actx','actsave','actdel'].includes(a))return;e.preventDefault();e.stopPropagation();
 if(a==='actnew')actOpen();else if(a==='actx')actClose();else if(a==='actsave')await actSave();
 else if(a==='actdel'){const id=b.dataset.id;if(ACT.del!==id){ACT.del=id;rerender();setTimeout(()=>{if(ACT.del===id){ACT.del='';if(S.view==='plan')rerender()}},4000);return}
  ACT.del='';const list=ACTS().filter(x=>x.id!==id);S.acts=list;await put('state','acts',{list});toast('Activité supprimée');rerender()}},true);
document.addEventListener('input',e=>{if(e.target.id==='acrpe'){const o=$('#acrv');if(o)o.textContent=e.target.value}});
document.addEventListener('change',e=>{if(e.target.id==='acsp'){const x=$('#acspx');if(x)x.style.display=e.target.value==='autre'?'block':'none'}});
document.addEventListener('click',e=>{const m=$('#actm');if(m&&e.target===m)actClose()});
(()=>{const st=document.createElement('style');st.textContent=`
.actrow{display:grid;grid-template-columns:34px 1fr auto 30px;align-items:center;gap:8px;padding:9px 0}.actrow+.actrow{border-top:1px solid var(--line)}
.actrow .ai{font-size:24px;text-align:center}.actrow .an b{display:block;font-size:15px}.actrow .an small{display:block;font-size:12px;color:var(--mut)}.actrow .ax{font-weight:800;font-size:13px;color:var(--gold2,#f5c451);white-space:nowrap}
.adel{appearance:none;border:0;background:transparent;color:var(--mut);font:700 13px Inter;padding:6px 0;white-space:nowrap}
#actm{position:fixed;inset:0;z-index:98000;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center}
.actbox{width:100%;max-width:520px;max-height:92vh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:18px 18px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom))}
.actbox h2{margin:0 0 12px}.actbox label{display:block;font-size:13px;color:var(--mut);margin:12px 0 6px}
.actbox input,.actbox select{width:100%;box-sizing:border-box;min-height:48px;border-radius:10px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--ink);font:600 16px Inter;padding:0 12px}
.actbox input[type=range]{padding:0;min-height:32px;accent-color:var(--acc)}.actbox #acspx{margin-top:8px}
.actseg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.actseg button{appearance:none;min-height:46px;border-radius:10px;border:1px solid var(--line);background:transparent;color:var(--ink);font:700 14px Inter}
.actseg button.on{background:var(--acc);border-color:var(--acc);color:#fff}.acgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.acgrid>div:only-child{grid-column:1/-1}
.actbtns{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:16px}`;document.head.appendChild(st)})();
/* Progrès : les activités comptent dans « Séances par semaine » et « Course par semaine » */
{const _vw=vzWeekly;vzWeekly=function(ty){const r=_vw(ty);if(ty!=='run'&&ty!=='sess')return r;
 try{return r.map(p=>{const A=ACTS().filter(x=>vzInW(x.date,p.d));if(ty==='sess')return {...p,v:p.v+A.length};
  const km=A.filter(x=>x.t==='run').reduce((a,x)=>a+(+x.km||0),0);return {...p,v:Math.round((p.v+km)*10)/10,...(APP==='oli'?{}:{tg:null})}})}catch(e){return r}}}
{const _vh=vzHTML;vzHTML=function(){try{if(APP!=='oli'&&!VZPROG.c.some(c=>c.ty==='run')&&ACTS().some(x=>x.t==='run')){const i=VZPROG.c.findIndex(c=>c.ty==='sess');VZPROG.c.splice(i<0?VZPROG.c.length:i,0,{t:'Course par semaine',ty:'run'})}}catch(e){}
 let h=_vh();if(APP!=='oli'){try{const p=vzWeekly('run'),n=p.length-1,avg=p.slice(0,-1).reduce((a,x)=>a+x.v,0)/Math.max(1,n);h=h.replace(/cette semaine · objectif [^<]*?cap semi puis marathon/g,`cette semaine · moyenne ${vzF(avg,1)} km sur les ${n} précédentes`)}catch(e){}}return h}}
/* Défi course (Oli) : à partir du lundi 14 déc. 2026, les courses ajoutées en activité comptent toutes seules et la case « km hors séance » disparaît */
if(APP==='oli'||APP==='fre'){try{const ACT_RUN_FROM='2026-12-14',c=(typeof CHDEF!=='undefined'?CHDEF:[]).find(x=>x.k==='run');
 if(c){const old=c.val,how=c.how,on=()=>wkStart(today())>=ACT_RUN_FROM;
  c.val=d=>{if(!on())return old(d);const ws=wkStart(today()),we=addD(ws,6),km=ACTS().filter(x=>x.t==='run'&&x.date>=ws&&x.date<=we).reduce((a,x)=>a+(+x.km||0),0);return Math.round((old({...(d||{}),runx:0})+km)*10)/10};
  Object.defineProperty(c,'runx',{configurable:true,get:()=>on()?0:1});
  Object.defineProperty(c,'how',{configurable:true,get:()=>on()?'Tapis et course en séance comptent tout seuls, et tes sorties ajoutées en activité (onglet Séance) aussi.':how});}}catch(e){}}
/* Progrès : minutes d'activité par semaine (séances du programme + activités) */
const actLogMin=l=>{const st=l.tf||l.t0;let m=l.doneAt&&st?Math.round((new Date(l.doneAt)-st)/6e4):0;if(!(m>=10&&m<=240))m=(P[l.day]&&P[l.day].min)||60;return m};
{const _vw=vzWeekly;vzWeekly=function(ty){if(ty!=='mins')return _vw(ty);
 return vzWeeks().map(ws=>({d:ws,v:doneLogs().filter(l=>vzInW(l.date,ws)).reduce((a,l)=>a+actLogMin(l),0)+ACTS().filter(x=>vzInW(x.date,ws)).reduce((a,x)=>a+(x.min|0),0)}))}}
{const _vc=vzCard;vzCard=function(c){if(c.ty!=='mins')return _vc(c);let h=_vc(c);try{const id=VZN;if(VZD[id])VZD[id].tip=x=>`<b>Semaine du ${vzDay(x.d)}</b><br>${vzF(x.v)} min`}catch(e){}
 return h.replace(/(\d)\s+séances?/g,'$1 min').replace(/(moyenne [\d,]+) sur/,'$1 min sur')}}
/* courbe des minutes retirée (13 déc.) : durée des séances pas assez fiable */
/* records de course (activités « Course ») */
const actPace=s=>`${Math.floor(s/60)}’${String(Math.round(s%60)).padStart(2,'0')}/km`;
function actRecs(list){const R=(list||ACTS()).filter(x=>x.t==='run'&&+x.km>0&&(x.min|0)>0);if(!R.length)return null;
 const best=d=>{const c=R.filter(x=>+x.km>=d);if(!c.length)return null;return c.reduce((a,x)=>x.min*60/x.km<a.min*60/a.km?x:a)};
 const wk={};for(const x of R){const w=wkStart(x.date);wk[w]=(wk[w]||0)+(+x.km)}const bw=Object.entries(wk).sort((a,b)=>b[1]-a[1])[0];
 return {long:R.reduce((a,x)=>+x.km>+a.km?x:a),p5:best(5),p10:best(10),p21:best(21.1),week:bw?{w:bw[0],km:Math.round(bw[1]*10)/10}:null,tot:Math.round(R.reduce((a,x)=>a+(+x.km),0)*10)/10,n:R.length}}
function actRecCard(){const r=actRecs();if(!r)return '';const row=(ic,t,v,s)=>`<div class="arec"><span>${ic}</span><div><small>${t}</small><b>${v}</b>${s?`<em>${s}</em>`:''}</div></div>`;
 const pr=(x,d)=>x?row('⚡',`Meilleure allure sur ${d}`,actPace(x.min*60/x.km),`${fr(x.km)} km en ${x.min} min · ${fmtD(x.date)}`):row('⚡',`Meilleure allure sur ${d}`,'—',`Cours au moins ${d} pour l’établir`);
 return `<div class="card arecs"><h2>🏃 Tes records de course</h2>
 ${row('📏','Plus longue sortie',fr(r.long.km)+' km',`${r.long.min} min · ${fmtD(r.long.date)}`)}${pr(r.p5,'5 km')}${pr(r.p10,'10 km')}${r.p21?pr(r.p21,'semi-marathon'):''}
 ${r.week?row('📅','Plus grosse semaine',fr(r.week.km)+' km','semaine du '+fmtD(r.week.w)):''}
 <p class="xs mut" style="margin:10px 0 0">${r.n} sortie${r.n>1?'s':''} enregistrée${r.n>1?'s':''} · ${fr(r.tot)} km au total</p></div>`}
{const _vh2=vzHTML;vzHTML=function(){let h=_vh2();try{const rc=actRecCard();if(rc){const k=h.indexOf('<div class="card accard">');h=k>0?h.slice(0,k)+rc+h.slice(k):h+rc}}catch(e){}return h}}
/* nouveau record : message à l'enregistrement d'une course */
{const _sv=actSave;actSave=async function(){const before=actRecs();const ids0=new Set(ACTS().map(y=>y.id));await _sv();try{const x=ACTS().find(y=>!ids0.has(y.id));if(!x)return;const a=actRecs();if(!a||!x||x.t!=='run')return;
 const msgs=[];if(!before||+a.long.km>+before.long.km)msgs.push(`plus longue sortie (${fr(a.long.km)} km)`);
 for(const [k,d] of [['p5','5 km'],['p10','10 km'],['p21','semi']])if(a[k]&&(!before||!before[k]||a[k].id!==before[k].id)&&a[k].id===x.id)msgs.push(`meilleure allure sur ${d} (${actPace(a[k].min*60/a[k].km)})`);
 if(before&&msgs.length)setTimeout(()=>toast('🏆 Nouveau record : '+msgs.join(', ')+' !',5000),900)}catch(e){}}}
(()=>{const st=document.createElement('style');st.textContent=`.arec{display:grid;grid-template-columns:30px 1fr;gap:8px;align-items:center;padding:8px 0}.arec+.arec{border-top:1px solid var(--line)}.arec>span{font-size:20px;text-align:center}.arec small{display:block;font-size:12px;color:var(--mut)}.arec b{display:block;font-size:19px}.arec em{display:block;font-style:normal;font-size:12px;color:var(--mut)}`;document.head.appendChild(st)})();

/* Semaines du programme alignées sur le lundi, comme le duel : la 1re semaine va du début du programme jusqu'au dimanche suivant */
{const _cx=ctx;ctx=function(){const r=_cx();try{const s=S.cfg&&S.cfg.start;if(!s)return r;const dow=(new Date(s+'T00:00').getDay()+6)%7,s0=dow?addD(s,7-dow):s;
 const d0=Math.floor((new Date(today()+'T00:00')-new Date(s0+'T00:00'))/864e5),W=Math.max(1,Math.floor(d0/7)+1),b=Math.min(3,Math.ceil(W/4)),wib=((W-1)%4)+1;
 return {...r,W,b,wib,dl:wib===4}}catch(e){return r}}}
