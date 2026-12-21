/* ---------- ligue (Fré, Oli, Darli) + 2e duel d'Oli contre Darli ---------- */
const LG={rows:null,at:0,busy:0};
async function lgLoad(force){if(typeof SB==='undefined'||!SB||!ME||LG.busy)return;if(!force&&Date.now()-LG.at<60e3)return;LG.busy=1;
 try{const {data,error}=await SB.rpc('league');if(!error&&Array.isArray(data)){LG.rows=data;LG.at=Date.now();if(S.view==='duel')rerender()}}catch(e){}LG.busy=0}
function lgMine(ws){try{const w=duelWeek(ws);return (w.f||w.m).t}catch(e){return 0}}
/* dès le lundi 21 décembre : une seule ligue, tous les joueurs (Gymonsters + Fré et Oli), score sur 1000 */
const LG_ALL='2026-12-21';
const lgPts=(r,ws)=>{const w=r.wk||{};return r.app==='gym'?w[ws]:w['k:'+ws]};
function lgHTML(){
 if(!LG.rows){setTimeout(()=>lgLoad(),30);return ''}
 const ws=wkStart(today()),lw=addD(ws,-7),all=ws>=LG_ALL;
 if(all&&APP==='dar')return '';
 const GRP=all?['gym','fre','oli']:APP==='gym'?['gym']:['fre','oli','dar'];
 const rows0=LG.rows.filter(r=>GRP.includes(r.app));
 if(!all&&rows0.length<(APP==='gym'?1:3))return '';
 const me=VIEW?'':APP;const isMe=r=>APP==='gym'?(r.app==='gym'&&r.name===GN0):r.app===me;
 const mine=w=>{try{if(APP==='gym')return lgMine(w);if(all){const k=typeof k1Week==='function'?k1Week(w):null;return k?k.t:0}return lgMine(w)}catch(e){return 0}};
 const R=rows0.map(r=>{const p=isMe(r)?mine(ws):(all?lgPts(r,ws):(r.wk||{})[ws]);const l=all?(isMe(r)&&APP!=='gym'?(lw>=LG_ALL?mine(lw):undefined):(lw>=LG_ALL||r.app==='gym'?lgPts(r,lw):undefined)):(r.wk||{})[lw];return {...r,pts:+(p||0),last:l}}).sort((a,b)=>b.pts-a.pts||String(a.name).localeCompare(String(b.name)));
 /* 21 déc. : classement par palier d'objectif (à effort égal, un petit objectif n'avantage plus), puis divisions de 30 */
 const tierOf=r=>lgTier(isMe(r)?lgObj():(((r.wk||{}).o|0)||3)),myT=lgTier(lgObj()),selT=(all||APP==='gym')?(LG.t||myT):null;
 const cnt={rep:0,reg:0,int:0};if(selT)R.forEach(r=>cnt[tierOf(r)]++);
 let RT=selT?R.filter(r=>tierOf(r)===selT):R,nd=1,dv=0;
 if(RT.length>30){const byLast=RT.slice().sort((a,b)=>(+b.last||0)-(+a.last||0)||String(a.name).localeCompare(String(b.name)));nd=Math.ceil(byLast.length/30);const di=new Map();byLast.forEach((r,i)=>di.set(r,Math.min(nd-1,Math.floor(i/30))));const m=RT.find(isMe);dv=m?di.get(m):0;RT=RT.filter(r=>di.get(r)===dv)}
 const md=['🥇','🥈','🥉'];
 const lastOk=RT.length>1&&RT.every(r=>typeof r.last==='number'),lastW=lastOk?RT.slice().sort((a,b)=>b.last-a.last)[0]:null;
 const mv=i=>nd<2?'':(dv>0&&i<3?' <small class="lgup">▲</small>':(dv<nd-1&&i>=RT.length-3?' <small class="lgdn">▼</small>':''));
 const img=r=>r.app==='gym'?(typeof gRowImg==='function'?`<img src="${gRowImg(r.crea,r.lvl)}" alt="" style="width:100%;height:100%;object-fit:contain">`:''):oppImg(r.app,r.lvl);
 const title=all||APP==='gym'?'Ligue Gymonsters':'Ligue';
 return `<div class="card lgcard"><h2>${title} · semaine du ${fmtD(ws)}</h2>${selT?`<div class="lgtiers">${['rep','reg','int'].map(k=>`<button class="lgt${k===selT?' on':''}" data-lgt="${k}">${LGT[k]}${k===myT?' · toi':''} <small>${cnt[k]}</small></button>`).join('')}</div>${nd>1?`<p class="xs mut" style="margin:0 0 6px">Division ${dv+1} sur ${nd}${dv>0?' · les 3 premiers montent':''}${dv<nd-1?' · les 3 derniers descendent':''}, lundi.</p>`:''}`:''}${RT.length?'':'<p class="sm mut">Personne dans ce palier pour l’instant.</p>'}${RT.map((r,i)=>`<div class="lgrow${isMe(r)?' me':''}"><span class="lgm">${md[i]||i+1}</span><span class="lgi">${img(r)}</span><span class="lgn"><b>${esc(r.name||'')}${isMe(r)?' <small>(toi)</small>':''}</b><small>${esc(typeof r.crea==='string'?r.crea:'')}${r.status?' · '+esc(r.status):''}</small>${typeof dfBtn==='function'?dfBtn(r):''}</span><b class="lgp">${r.pts}${mv(i)}</b></div>`).join('')}
 ${lastW&&lastW.last>0?`<p class="xs mut" style="margin:10px 0 0">Semaine dernière : ${esc(lastW.name)} en tête avec ${lastW.last} pts.</p>`:''}
 ${all||APP==='gym'?`<p class="xs mut" style="margin:10px 0 0">Tu es classé avec les joueurs qui visent le même nombre de séances que toi : à effort égal, un petit objectif n’avantage personne.${R.length<10?' Invite tes potes avec ton code : plus vous êtes, plus la ligue est chaude.':''}</p>`:''}
 <p class="xs mut" style="margin:6px 0 0">${all&&APP!=='gym'?'Ce score sert à la ligue. Votre duel Fré/Oli garde ses points habituels.':'Mêmes points que le duel.'} Les scores des autres se mettent à jour quand ils ouvrent leur appli.</p></div>`}
const LGT={rep:'Reprise 1–2',reg:'Régulier 3',int:'Intense 4+'};
const lgObj=()=>{try{return APP==='gym'?grO():3}catch(e){return 3}};
const lgTier=o=>o<=2?'rep':o===3?'reg':'int';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lgt]');if(!b)return;e.stopPropagation();LG.t=b.dataset.lgt;try{rerender()}catch(_){}},true);
/* 21 déc. : l'objectif de séances part avec le score, pour classer la ligue par palier */
{const _dm=duelMine;duelMine=function(){const r=_dm();try{r.wk={...(r.wk||{}),o:(typeof lgObj==='function'?lgObj():3)}}catch(e){}return r}}
/* 2e duel d'Oli */
const OPP2={name:'Darli',lvl:0,crea:'',status:'',logs:[],chk:[],quests:{},ch:{}};let OPP2_ID=null,OPP2_ON=false;
function withOpp(O,fn){const keep={...OPP};Object.assign(OPP,O);try{return fn()}finally{Object.assign(OPP,keep)}}
function setOpp2(d){if(!d)return;Object.assign(OPP2,{lvl:d.lvl|0,name:d.name||'Darli',crea:d.crea||'',status:d.status||'',logs:d.logs||[],chk:d.chk||[],quests:d.quests||{},ch:d.ch||{}});OPP2_ON=true;if(S.view==='duel')rerender()}
async function loadOpp2(){if(APP!=='oli'||VIEW||!SB||!ME)return;const m=(window.MEMBERS||[]).find(x=>x.app==='dar');if(!m)return;
 if(OPP2_ID!==m.user_id){OPP2_ID=m.user_id;try{SB.channel('duel2-'+m.user_id).on('postgres_changes',{event:'*',schema:'public',table:'state',filter:'owner=eq.'+m.user_id},p=>{const r=p.new;if(r&&r.key==='duel')setOpp2(r.data)}).subscribe()}catch(e){}}
 try{const {data}=await SB.from('state').select('data').eq('owner',m.user_id).eq('key','duel').maybeSingle();if(data)setOpp2(data.data)}catch(e){}}
function duel2HTML(){if(APP!=='oli'||VIEW||!OPP2_ON)return '';
 const ws=wkStart(today());let w;try{w=withOpp(OPP2,()=>duelWeek(ws))}catch(e){return ''}
 const a=w.m.t,b=w.o.t,T=Math.max(1,a+b),p=Math.round(a/T*100),d=a-b,n=OPP2.name;
 const line=!a&&!b?`Nouvelle semaine contre ${n}. Le premier qui s’entraîne prend la tête.`:d>0?`Tu mènes de ${d} points contre ${n}.`:d<0?`${n} mène de ${-d} points. À toi de jouer.`:`Égalité parfaite avec ${n}.`;
 const rows=[['Séances','s'],['Cardio','c'],['Quêtes','q'],['Séance duo','duo'],['Challenges','ch']];
 return `<div class="card d2card"><h2>2e duel · contre ${esc(n)}</h2><div class="d2"><div><span class="vs">${sprite(S.st.lvl,'','')}</span><b style="color:#6b9dff">${a}</b><small>Toi</small></div><span class="it" style="font-size:22px;color:var(--gold)">VS</span><div><span class="vs">${oppImg('dar',OPP2.lvl)}</span><b style="color:#4cd38a">${b}</b><small>${esc(n)}</small></div></div>
 <div class="d2bar"><i style="width:${p}%"></i></div><p class="sm" style="margin:8px 0 6px">${esc(line)}</p>
 ${rows.map(([t,k])=>`<div class="bar"><div><span>${t}</span><b><span style="color:#6b9dff">${w.m[k]||0}</span> · <span style="color:#4cd38a">${w.o[k]||0}</span></b></div></div>`).join('')}</div>`}
(()=>{const st=document.createElement('style');st.textContent=`
.lgrow{display:grid;grid-template-columns:28px 44px 1fr auto;align-items:center;gap:8px;padding:8px 6px;border-radius:10px}.lgrow+.lgrow{border-top:1px solid var(--line)}
.lgtiers{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.lgt{background:transparent;border:1px solid var(--line);color:var(--mut);border-radius:999px;padding:5px 10px;font:600 12px Inter,sans-serif;cursor:pointer}.lgt.on{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.35)}.lgt small{opacity:.7}.lgup{color:#4cd38a;font-size:12px}.lgdn{color:#ff6b6b;font-size:12px}
.lgrow.me{background:rgba(255,255,255,.05)}.lgm{font-size:20px;text-align:center}.lgi{width:44px;height:44px;display:block}.lgn b{display:block;font-size:15px}.lgn small{display:block;font-size:11.5px;color:var(--mut)}.lgn b small{display:inline;color:var(--mut);font-weight:500}.lgp{font-size:22px;font-weight:900}
.d2{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;gap:6px}.d2 .vs{display:block;width:72px;height:72px;margin:0 auto}.d2 .vs canvas{width:100%;height:100%}.d2 b{display:block;font-size:30px;font-weight:900}.d2 small{color:var(--mut);font-size:12px}
.d2bar{height:10px;border-radius:3px;overflow:hidden;background:#1f9d55;transform:skew(-15deg);margin:10px 4px 0}.d2bar i{display:block;height:100%;background:linear-gradient(90deg,#2563ff,#6b9dff)}`;document.head.appendChild(st)})();
{const _vd=vDuel;vDuel=function(){let h=_vd();try{lgLoad();if(APP==='oli')loadOpp2Soon();const add=duel2HTML()+lgHTML();if(add){const k=h.search(/<div class="card"><h2>Les séances/);h=k>0?h.slice(0,k)+add+h.slice(k):h.replace(/<\/div>\s*$/,add+'</div>')}}catch(e){}return h}}
let O2T=0;function loadOpp2Soon(){if(Date.now()-O2T<60e3)return;O2T=Date.now();setTimeout(loadOpp2,20)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){LG.at=0;O2T=0}});
