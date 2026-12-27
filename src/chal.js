/* ---------- challenges de la semaine (2 par personne, mesurables) ---------- */
const CH0='2026-12-07';
const chWeekN=()=>Math.max(1,Math.round((new Date(wkStart(today())+'T12:00')-new Date(CH0+'T12:00'))/(7*864e5))+1);
const chWk=()=>wkStart(today());
const chData=()=>((S.quests[chWk()]||{}).ch)||{};
function chWeekLogs(){const a=chWk(),b=iso(new Date(new Date(a+'T12:00').getTime()+7*864e5));return doneLogs().filter(l=>l.date>=a&&l.date<b)}
/* km d'un cardio course : vitesse (sp, km/h) ; sinon l'allure saisie dans lv : « 8:19 » = min/km, « 9,5 » = km/h */
function chKm(c){const q=parseFloat(String(c.q||'').replace(',','.'))||0;if(!q)return 0;const sp=parseFloat(String(c.sp||'').replace(',','.'));if(sp>0)return q*sp/60;
 const lv=String(c.lv||'').trim().replace(',','.'),m=lv.match(/^(\d{1,2})\s*[:'’h]\s*(\d{1,2})/);if(m){const p=+m[1]+(+m[2])/60;return p>=2.5&&p<=15?q/p:0}
 const v=parseFloat(lv);return v>=3&&v<=30?q*v/60:0}
function chRunTarget(n){let t=5,pk=5;for(let i=2;i<=n;i++){if(i%4===0)t=pk*.8;else{const was=pk;pk=Math.min(42.2,pk*1.1);if(was<21.1&&pk>21.1)pk=21.1;t=pk}}return t>=21.1&&(t===21.1||t===42.2)?t:Math.round(t*2)/2}
/* 27 déc. : le palier ne monte qu'après une semaine réussie (les semaines ratées gardent le même objectif) */
function chRunIdx(){const cur=chWk();let n=1;for(const [d,q] of Object.entries(S.quests||{})){if(d<cur&&q&&q.ch&&q.ch.ok_run)n++}return n}
const chRunGoal=t=>t>=42.2?'Marathon sur la semaine !':t>=21.1?'Semi-marathon sur la semaine ! Prochain cap : 42,2 km.':`Cap : semi-marathon sur la semaine (21,1 km), puis marathon (42,2 km).`;
function chRecords(){const a=chWk(),b=iso(new Date(new Date(a+'T12:00').getTime()+7*864e5));let n=0;const seen=[];
 for(const l of doneLogs().filter(l=>l.date>=a&&l.date<b)){for(const [k,e] of Object.entries(l.ex||{})){if(!e||e.alt)continue;const ss=doneSets(e).filter(s=>num(s.kg)>0&&num(s.reps)>0);if(!ss.length)continue;const best=Math.max(...ss.map(setE1));
  const prev=hist(k).filter(x=>lkey(x)<lkey(l));if(!prev.length)continue;const pm=Math.max(...prev.map(x=>Math.max(0,...doneSets(x.ex[k]).filter(s=>num(s.kg)>0).map(setE1))));
  if(best>pm+0.5){n++;seen.push(VAR[k]?VAR[k].n:k)}}}return {n,seen}}
const CHREC={k:'rec',t:'Battre un record',u:'record',tgt:()=>1,val:()=>chRecords().n,how:'Se remplit tout seul : fais mieux que ta meilleure série sur n’importe quel exercice (plus lourd, ou plus de reps au même poids).'};
const CHDEF=APP==='gym'?[
 {k:'ses',t:GCFG.days+' séances dans la semaine',u:'séances',tgt:()=>GCFG.days,val:()=>chWeekLogs().length,how:'Se remplit tout seul à chaque séance terminée.'},CHREC
]:APP==='dar'?[
 {k:'ses',t:'3 séances dans la semaine',u:'séances',tgt:()=>3,val:()=>chWeekLogs().length,how:'Se remplit tout seul à chaque séance terminée. Même 30 minutes à la maison, ça compte.'},CHREC
]:APP==='fre'?[
 {k:'veg',t:'Des légumes 5 jours sur 7',u:'jours',tgt:()=>5,val:d=>{const a=chWk();let n=0;for(let i=0;i<7;i++){const q=S.quests[iso(new Date(new Date(a+'T12:00').getTime()+i*864e5))];if(q&&q.vert)n++}return n},how:'Se remplit tout seul : coche ta quête « Manger du vert » chaque jour où il y a des légumes dans ton assiette.'},CHREC
]:[
 {k:'run',t:'Course de la semaine',u:'km',tgt:()=>chRunTarget(chRunIdx()),val:d=>Math.round((chWeekLogs().reduce((a,l)=>a+(l.cardio||[]).filter(c=>c.m==='Tapis'||c.m==='Course').reduce((x,c)=>x+chKm(c),0),0)+(num(d.runx)||0))*10)/10,runx:1,how:'Tapis et course en séance comptent tout seuls (durée × vitesse). Ajoute ici tes sorties hors séance.',goal:1},
 {k:'vege',t:'Une journée 100 % végétale',u:'jour',tgt:()=>1,val:d=>d.vege||0,man:1,how:'Aucun produit d’origine animale de la journée : ni viande, ni poisson, ni œufs, ni produits laitiers, ni miel. Appuie sur le bouton le soir venu.'}
];
/* défis retirés : leur XP déjà gagnée reste, et ils comptent encore au duel des semaines d'avant le retrait */
const CHOLD=APP==='oli'?[{k:'rec',until:'2026-12-21'}]:[];
async function chSave(patch){const d=chWk();const q={...(S.quests[d]||{})};q.ch={...(q.ch||{}),...patch};S.quests={...S.quests,[d]:q};try{await put('quests',d,q)}catch(e){}}
function chCheck(){if(VIEW)return;const d=chData(),n=chWeekN();for(const c of CHDEF){const v=c.val(d),t=c.tgt(n);if(v>=t&&!d['ok_'+c.k]){chSave({['ok_'+c.k]:today()});try{arcade(`<div style="display:flex;gap:12px;align-items:center"><img src="nz-content.webp" alt="" style="width:56px;height:56px;object-fit:contain"><div><div style="font-size:11px;letter-spacing:.12em;font-weight:900;color:var(--acc2)">CHALLENGE RÉUSSI</div><b style="font-size:18px">${esc(c.t)}</b><div style="font-size:12px;color:var(--mut)">+60 XP</div></div></div>`,1)}catch(e){}}}}
function chHTML(){const d=chData(),n=chWeekN();
 return `<div class="chsec"><div class="chhd"><span>CHALLENGES DE LA SEMAINE</span><small>Remise à zéro lundi · +60 XP${CHDEF.some(c=>!c.nd)?' et +30 pts de duel':''} chacun${CHDEF.some(c=>c.nd)?' (sauf hors duel)':''}</small></div>${CHDEF.map(c=>{const v=c.val(d),t=c.tgt(n),ok=v>=t,p=Math.min(100,Math.round(v/t*100));
  return `<div class="chcard${ok?' ok':''}"><div class="chtop"><h3>${esc(c.t)}</h3><b>${fr(v)}<span>/${fr(t)} ${c.u}</span></b></div><div class="chbar"><i style="width:${p}%"></i></div><p>${ok?'Réussi ✓'+(c.k==='rec'?' '+esc(chRecords().seen.slice(0,2).join(', ')):''):esc(c.how)}</p>${c.goal?`<p class="chgoal">${esc(chRunGoal(t))}</p>`:''}
  ${c.man&&!VIEW&&!ok?`<div class="chctl"><button data-ch="minus" data-k="${c.k}" aria-label="Retirer un">−</button><button data-ch="plus" data-k="${c.k}">${c.u==='jour'?'Journée végé faite ✓':'+ 1 '+(c.u==='repas'?'repas':'séance')}</button></div>`:''}
  ${c.runx&&!VIEW?`<div class="chctl"><input inputmode="decimal" data-ch="runx" value="${esc(d.runx||'')}" placeholder="km hors séance" aria-label="Kilomètres courus hors séance"></div>`:''}</div>`}).join('')}</div>`}
(()=>{const st=document.createElement('style');st.textContent=`
.chsec{margin:10px 0 14px}.chhd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:4px 2px 8px}.chhd span{font:900 12px Inter,sans-serif;letter-spacing:.12em;color:#f5c451}.chhd small{font-size:11px;color:var(--mut)}
.chcard{border:1.5px solid #c9a24a;border-radius:10px;padding:12px 14px;margin:8px 0;background:linear-gradient(180deg,rgba(201,162,74,.12),rgba(201,162,74,.03))}
.chcard.ok{border-color:#2bb673;background:linear-gradient(180deg,rgba(43,182,115,.16),rgba(43,182,115,.04))}
.chtop{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.chtop h3{margin:0;font-size:16px}.chtop b{font-size:20px;white-space:nowrap}.chtop b span{font-size:12px;color:var(--mut);font-weight:600}
.chbar{height:8px;border-radius:99px;background:rgba(255,255,255,.08);margin:8px 0 6px;overflow:hidden}.chbar i{display:block;height:100%;background:#f5c451;border-radius:99px}.chcard.ok .chbar i{background:#2bb673}
.chgoal{margin-top:4px!important;color:#f5c451!important;font-weight:600}.chcard p{margin:0;font-size:12.5px;color:var(--mut);line-height:1.35}
.chctl{display:flex;gap:8px;margin-top:10px}.chctl button{min-height:40px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--tx,#fff);font:700 14px Inter,sans-serif;padding:0 14px;cursor:pointer}.chctl button[data-ch=plus]{flex:1;background:#f5c451;color:#1a1208;border-color:#f5c451}
.chctl input{flex:1;min-height:40px}`;document.head.appendChild(st)})();
{const _vQ=vQuests;vQuests=function(...a){try{setTimeout(chCheck,300);return chHTML()+_vQ(...a)}catch(e){return _vQ(...a)}}}
{const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const t=today();for(const q of Object.values(S.quests)){const ch=(q&&q.ch)||{};for(const c of [...CHDEF,...CHOLD]){const v=ch['ok_'+c.k];if(v){r.all+=60;if(v===t)r.day+=60}}}}catch(e){}return r}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-ch]');if(!b||b.tagName==='INPUT')return;e.preventDefault();if(VIEW)return;const d=chData(),k=b.dataset.k;
 if(b.dataset.ch==='plus')await chSave({[k]:(d[k]||0)+1});else if(b.dataset.ch==='minus')await chSave({[k]:Math.max(0,(d[k]||0)-1)});rerender()});
document.addEventListener('change',async e=>{const el=e.target;if(el.dataset.ch!=='runx'||VIEW)return;await chSave({runx:num(el.value)||0});rerender()});

function chWeeksDone(){const o={};for(const [dt,q] of Object.entries(S.quests||{})){const ch=(q&&q.ch)||{};const n=CHDEF.filter(c=>!c.nd&&ch['ok_'+c.k]).length+CHOLD.filter(c=>dt<c.until&&ch['ok_'+c.k]).length;if(n)o[dt]=n}return o}
{const _dm=duelMine;duelMine=function(){const r=_dm();try{r.ch=chWeeksDone()}catch(e){}try{const w0=wkStart(today()),w1=iso(new Date(new Date(w0+'T12:00').getTime()-7*864e5));r.wk={};for(const ws of [w1,w0]){const w=duelWeek(ws);r.wk[ws]=(w.f||w.m).t}}catch(e){window.__wkErr=String(e&&e.stack||e)}try{r.pr=BUSTX.reduce((a,[k])=>a+djRecs(k).n,0)}catch(e){}return r}}
{const _so=setOpp;setOpp=function(d,live){OPP.ch=(d&&d.ch)||{};return _so(d,live)}}
{const _dw=duelWeek;duelWeek=function(ws){const w=_dw(ws);try{const me=w.f||w.m,add=(r,n)=>{r.ch=30*Math.min(2,(+n)||0);r.t+=r.ch};add(me,chWeeksDone()[ws]);add(w.o,(OPP.ch||{})[ws])}catch(e){}return w}}
