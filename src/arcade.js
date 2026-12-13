/* ---------- arcade : pop-up XP + salle des trophées ---------- */
const FEM=APP==='fre',TIER=['Bronze','Argent','Or'],TCOL=['#cd7f32','#c9ccd2','#f5c451'];
const hrOf=l=>{try{return l.doneAt?new Date(l.doneAt).getHours():12}catch(e){return 12}};
const qCount=k=>{const c=ctx();return Object.values(S.quests||{}).filter(q=>qDone(q,c)[k]).length};
const fullWeeks=()=>{const w={};doneLogs().forEach(l=>{if(l.day!=='J4')w[l.week]=(w[l.week]||0)+1});return Object.values(w).filter(n=>n>=3).length};
const TRO=[
 {id:'gym',ic:'🏋️',n:'Gym rat',d:'Séances terminées',t:[10,25,50],v:()=>doneLogs().length},
 {id:'cardio',ic:'🔥',n:'Cardio addict',d:'Séances avec cardio',t:[5,15,30],v:()=>doneLogs().filter(cardioDone).length},
 {id:'eau',ic:'💧',n:FEM?'Grande buveuse':'Grand buveur',d:'Jours objectif eau atteint',t:[7,20,50],v:()=>qCount('eau')},
 {id:'pas',ic:'👟',n:FEM?'Marcheuse':'Marcheur',d:'Jours objectif pas atteint',t:[7,20,50],v:()=>qCount('pas')},
 FEM?{id:'lect',ic:'📖',n:'Rat de bibliothèque',d:'Jours de lecture',t:[7,20,50],v:()=>qCount('lecture')}:{id:'som',ic:'😴',n:'Marmotte',d:'Nuits de 7 h validées',t:[7,20,50],v:()=>qCount('sommeil')},
 {id:'sem',ic:'📅',n:FEM?'Régulière':'Régulier',d:'Semaines à 3 séances',t:[2,4,8],v:fullWeeks},
 {id:'rec',ic:'🏆',n:FEM?'Recordwoman':'Recordman',d:'Records battus',t:[3,10,25],v:()=>doneLogs().filter(l=>l.pr).length},
 {id:'plus',ic:'➕',n:'Insatiable',d:'Séances avec un exo ou un cardio en plus',t:[1,5,15],v:()=>doneLogs().filter(l=>bonusOf(l)>0).length},
 {id:'duo',ic:'🤝',n:'Duo de choc',d:'Séances le même jour que '+OP_N,t:[1,5,15],v:()=>{const od=(OPP.logs||[]).map(x=>x.date);return new Set(doneLogs().filter(l=>od.includes(l.date)).map(l=>l.date)).size}},
 {id:'duel',ic:'⚔️',n:FEM?'Championne':'Champion',d:'Semaines de duel gagnées',t:[1,4,10],v:()=>{try{return duelHist().filter(([w,h])=>(h.m||h.f).t>h.o.t).length}catch(e){return 0}}},
 {id:'tot',ic:'🌅',n:'Lève-tôt',d:'Séance terminée avant 9 h',t:[1],sec:1,v:()=>doneLogs().filter(l=>hrOf(l)<9).length},
 {id:'nuit',ic:'🌙',n:'Oiseau de nuit',d:'Séance terminée après 22 h',t:[1],sec:1,v:()=>doneLogs().filter(l=>hrOf(l)>=22).length}];
const troLv=t=>{const v=t.v();return {v,lv:t.t.filter(x=>v>=x).length}};
(()=>{const st=document.createElement('style');st.textContent=`#arc{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translate(-50%,-160%);transition:transform .4s cubic-bezier(.2,1.4,.4,1);z-index:9999;width:min(92vw,420px);background:var(--card2);border:2px solid var(--acc);border-radius:16px;padding:12px 14px;box-shadow:0 12px 30px #000a;color:var(--ink);pointer-events:none}#arc.on{transform:translate(-50%,0)}
.troom{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tro{background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:10px 6px;text-align:center}.tro .i{font-size:28px;line-height:1.2}.tro.off .i{filter:grayscale(1);opacity:.35}.tro b{display:block;font-size:12px;margin-top:4px;line-height:1.2}.tro small{display:block;font-size:11px;color:var(--mut);margin-top:3px}.tro em{display:inline-block;font-style:normal;font-size:10px;font-weight:800;letter-spacing:.06em;border-radius:6px;padding:1px 6px;margin-top:4px;color:#111}`;document.head.appendChild(st)})();
const AQ=[];let aOn=false;
function arcade(h,long){AQ.push([h,long]);if(!aOn)aNext()}
function aNext(){const it=AQ.shift();if(!it){aOn=false;return}aOn=true;let el=document.getElementById('arc');
 if(!el){el=document.createElement('div');el.id='arc';document.body.appendChild(el)}
 el.innerHTML=it[0];el.className='';void el.offsetWidth;el.className='on';
 const bar=el.querySelector('[data-to]');if(bar)setTimeout(()=>{bar.style.width=bar.dataset.to},300);
 try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}
 setTimeout(()=>{el.className='';setTimeout(aNext,420)},it[1]?3600:2700)}
const pct=a=>{const L=lvlAt(a);return Math.max(0,Math.min(100,Math.round((a-xpFor(L))/(xpFor(L+1)-xpFor(L))*100)))};
function xpPop(a0,a1){const L0=lvlAt(a0),L1=lvlAt(a1),up=L1>L0;
 arcade(`<div style="display:flex;align-items:center;gap:10px"><b style="font:900 30px/1 Oswald,Inter,sans-serif;color:var(--acc2)">+${a1-a0} XP</b><span style="margin-left:auto;font-weight:800">LV ${up?L0+' → '+L1:L1}</span></div>
 <div style="height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin-top:8px"><i data-to="${pct(a1)}%" style="display:block;height:100%;width:${up?0:pct(a0)}%;background:linear-gradient(90deg,var(--acc),var(--acc2));transition:width 1.3s ease-out"></i></div>
 ${up?`<div style="text-align:center;font:900 20px Oswald,Inter,sans-serif;color:#f5c451;margin-top:6px;letter-spacing:.08em">LEVEL UP !</div>`:`<div style="font-size:12px;color:var(--mut);margin-top:5px">${xpFor(L1+1)-a1} XP avant LV ${L1+1}</div>`}`,up)}
function troPop(t,lv,v){arcade(`<div style="display:flex;gap:12px;align-items:center"><span style="font-size:38px">${t.ic}</span><div><div style="font-size:11px;letter-spacing:.12em;font-weight:900;color:${TCOL[t.sec?2:lv-1]}">TROPHÉE DÉBLOQUÉ${t.sec?' · SECRET':' · '+TIER[lv-1].toUpperCase()}</div><b style="font-size:19px">${esc(t.n)}</b><div style="font-size:12px;color:var(--mut)">${esc(t.d)} : ${v}</div></div></div>`,1)}
let XB=null;const TK=()=>LK+'_tro';
function troState(){try{return JSON.parse(localStorage.getItem(TK()))}catch(e){return null}}
function arcadeReady(){if(VIEW)return;XB=xpCalc().all;const seen=troState(),now={};let got=[];
 TRO.forEach(t=>{const r=troLv(t);now[t.id]=r.lv;if(r.lv>(seen?seen[t.id]||0:0))got.push([t,r.lv,r.v])});
 try{localStorage.setItem(TK(),JSON.stringify(now))}catch(e){}
 if(!seen&&got.length)arcade(`<div style="text-align:center"><div style="font-size:30px">🏆</div><b style="font-size:18px">Salle des trophées ouverte !</b><div style="font-size:13px;color:var(--mut);margin-top:4px">${got.length} trophée${got.length>1?'s':''} déjà gagné${got.length>1?'s':''} : ${got.map(g=>g[0].ic).join(' ')}<br>Tout est dans « Ma semaine ».</div></div>`,1);
 else got.forEach(g=>troPop(...g))}
function arcadeWatch(){if(VIEW||XB==null)return;const a=xpCalc().all;if(a>XB)xpPop(XB,a);XB=a;
 const seen=troState()||{},now={...seen};let ch=0;TRO.forEach(t=>{const r=troLv(t);if(r.lv>(seen[t.id]||0)){troPop(t,r.lv,r.v);now[t.id]=r.lv;ch=1}});if(ch)try{localStorage.setItem(TK(),JSON.stringify(now))}catch(e){}}
function troRoom(){if(S.view!=='suivi')return;const w=document.querySelector('#app .wrap');if(!w||w.querySelector('.troom'))return;
 const n=TRO.filter(t=>troLv(t).lv>0).length;
 const h=`<div class="card"><h2>🏆 Salle des trophées</h2><p class="sm mut" style="margin:-6px 0 10px">${n}/${TRO.length} débloqués</p><div class="troom">${TRO.map(t=>{const r=troLv(t),on=r.lv>0,hid=t.sec&&!on,nx=t.t[Math.min(r.lv,t.t.length-1)];
  return `<div class="tro${on?'':' off'}"><div class="i">${hid?'❓':t.ic}</div><b>${hid?'???':esc(t.n)}</b>${on?`<em style="background:${TCOL[t.sec?2:r.lv-1]}">${t.sec?'SECRET':TIER[r.lv-1].toUpperCase()}</em>`:''}<small>${hid?'Trophée secret':r.lv>=t.t.length?'Max !':Math.min(r.v,nx)+' / '+nx}</small></div>`}).join('')}</div></div>`;
 const pg=[...w.querySelectorAll('h2')].find(x=>/progrès/i.test(x.textContent));const anchor=pg?pg.closest('.card'):w.querySelector('.top');
 if(anchor)anchor.insertAdjacentHTML('afterend',h);else w.insertAdjacentHTML('afterbegin',h)}
/* ---------- bannières de quêtes (estampes) ---------- */
const QIMG={pas:'q-pas.jpg?v=2',eau:'q-eau.jpg?v=2',prot:'q-prot.jpg?v=2',vert:'q-vert.jpg?v=2',sommeil:'q-sommeil.jpg?v=2',lecture:'q-lecture.jpg?v=2',cig:'q-cig.jpg?v=2'};
const qArt=k=>QIMG[k]?`<img class="bgart qimg" src="${QIMG[k]}" alt="" loading="lazy"><i class="qshade"></i>`:ART[k];
(()=>{const st=document.createElement('style');st.textContent=`.qcard:has(.qimg){min-height:168px;border:0;background:#111}
.qcard .qimg{object-fit:cover}.qcard .qshade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.72) 0%,rgba(0,0,0,.38) 55%,rgba(0,0,0,.05) 100%),linear-gradient(0deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 45%)}
.qcard:has(.qimg) h3{font-family:'Dela Gothic One',Rubik,Oswald,sans-serif;font-weight:400;font-size:27px;line-height:1.08;color:#fff;letter-spacing:.01em;text-shadow:0 2px 0 rgba(0,0,0,.85),0 0 14px rgba(0,0,0,.6)}
.qcard:has(.qimg) .qmeta{color:#f1f1f1;text-shadow:0 1px 3px rgba(0,0,0,.9)}
.qcard.done:has(.qimg){opacity:.85}.qcard.done .qimg{filter:grayscale(.5) brightness(.8)}`;document.head.appendChild(st)})();
