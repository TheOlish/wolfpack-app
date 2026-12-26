/* ---------- Gymonsters : quiz d'arrivée (avant la création du compte) ---------- */
const GQZ=[
 {k:'name',q:'Comment je dois t’appeler ?',type:'text',ph:'Ton prénom ou ton pseudo'},
 {k:'goals',q:'Tes objectifs ? (2 maximum)',multi:2,o:[['Perdre du gras','perte'],['Prendre du muscle','masse'],['Devenir plus fort','force'],['Être en forme, en meilleure santé','forme'],['Muscler fessiers et jambes','fessiers'],['Être plus explosif','explo'],['Gagner en souplesse','mobilite'],['Progresser dans mon sport','sport']]},
 {k:'sport',q:'Tu pratiques déjà un ou plusieurs de ces sports ? (3 maximum)',multi:3,o:[['Aucun pour l’instant',''],['Musculation','muscu'],['Course à pied','running'],['Natation','natation'],['Boxe ou sport de combat','combat'],['Street workout','street'],['CrossFit ou sport mixte','hybride'],['Yoga, danse ou gym douce','mobilite'],['Foot, basket, sprint (sports explosifs)','explo']]},
 {k:'prog',q:'Ton programme',o:[['Prendre du muscle','masse'],['Gagner en force','force'],['Perdre du gras','perte'],['Fessiers et jambes','fessiers'],['Être en forme','forme'],['Explosivité','explo'],['Sports de combat, boxe','combat'],['Street workout, poids du corps','street'],['Souplesse et mobilité','mobilite'],['Courir plus loin','running'],['Nager','natation'],['Un peu de tout','hybride']]},
 {k:'lvl',q:'Ton niveau en musculation ?',o:[['Débutant (jamais ou moins de 6 mois)',1],['Intermédiaire (6 mois à 2 ans)',2],['Confirmé (plus de 2 ans)',3]]},
 {k:'lieu',q:'Où tu t’entraînes surtout ?',o:[['En salle','S'],['À la maison, avec des haltères','H'],['Sans matériel (maison, parc)','P']]},
 {k:'days',q:'Combien de séances par semaine ?',o:[['2',2],['3',3],['4',4],['5',5],['6 ou plus',6]]},
 {k:'dur',q:'Combien de temps par séance ?',o:[['30 min',30],['45 min',45],['1 h',60],['Plus d’1 h',75]]},
 {k:'pains',q:'Une douleur ou une blessure à ménager ?',multi:9,o:[['Aucune',''],['Genou','genou'],['Dos','dos'],['Épaule','epaule'],['Nuque ou cou','nuque'],['Coude','coude'],['Poignet','poignet'],['Hanche','hanche'],['Cheville ou pied','cheville'],['Autre zone','autre']]},
 {k:'cardio',q:'Tes cardios préférés ? (3 maximum)',multi:3,o:[['Tapis','Tapis'],['Vélo','Vélo'],['Rameur','Rameur'],['Elliptique','Elliptique'],['Marche rapide','Marche rapide'],['Course dehors','Course dehors'],['Corde à sauter','Corde à sauter']]},
 {k:'quests',q:'Choisis tes quêtes du quotidien (3 à 10)',multi:10,fam:1,o:GQFAM.flatMap(([f,ks])=>ks.filter(k=>GQ[k]).map(k=>[GQ[k].t,k]))},
 {k:'suivi',q:'Ton suivi idéal ?',o:[['Complet : charges, séries, progression','complet'],['Simple : l’essentiel, sans prise de tête','simple']]},
 {k:'style',q:'Ton style ?',o:[['Calme et régulier','calme'],['Explosif','explo'],['Compétiteur','compet'],['À mon rythme','rythme'],['Je repousse souvent à demain','repousse']]}];
const GANI={paresseux:{n:'Le Paresseux',t:'Lent mais inarrêtable.'},gorille:{n:'Le Gorille',t:'La masse et la puissance.'},loup:{n:'Le Loup',t:'La force brute.'},lapin:{n:'Le Lapin',t:'Remise en forme et régularité.'},panthere:{n:'La Panthère',t:'Explosive et agile.'},aigle:{n:'L’Aigle',t:'L’endurance, voir loin.'},requin:{n:'Le Requin',t:'Infatigable, toujours en mouvement.'},taureau:{n:'Le Taureau',t:'Des jambes et des fessiers en acier.'},serpent:{n:'Le Serpent',t:'Souple, fluide, insaisissable.'},kangourou:{n:'Le Kangourou',t:'Les poings, les appuis et le souffle.'},chimpanze:{n:'Le Chimpanzé',t:'Maître de la barre et du poids du corps.'},araignee:{n:'L’Araignée',t:'Agile, touche-à-tout, elle grimpe partout.'}};
/* un programme nouveau n'apparaît que quand les images de sa créature sont prêtes */
function gzOk(k){const g=GPROG[k];return !g||!g.nw||GHAS(g.cr)}
/* programmes classés d'après les objectifs et le sport pratiqué : le premier est recommandé */
function gzRank(){const sc={},add=(k,v)=>{if(GPROG[k]&&gzOk(k))sc[k]=(sc[k]||0)+v};const g=GZ.a.goals||[],sps=[].concat(GZ.a.sport||[]).filter(x=>x&&x!=='aucun');
 g.forEach((x,i)=>{if(x!=='sport')add(x,i?3:4)});
 sps.forEach((sp,i)=>{const w=i?.6:1;if(sp==='muscu'){add('force',(g.includes('force')?3:1)*w);add('masse',(g.includes('masse')?3:1)*w)}else add(sp,(g.includes('sport')?7:2)*w)});
 if(!Object.keys(sc).length)add('forme',1);
 const P=GQZ.find(q=>q.k==='prog');return P.o.filter(([t,v])=>gzOk(v)).map(o=>[o,sc[o[1]]||0]).sort((a,b)=>b[1]-a[1]).map(([o,n],i)=>[o,n,i])}
const GSTY={calme:{paresseux:2,requin:2},explo:{panthere:3},compet:{loup:2,gorille:2,taureau:1},rythme:{lapin:3,paresseux:1},repousse:{paresseux:4}};
const GZ={i:0,a:{}};
const qzWait=()=>{try{return !localStorage.getItem('gym_cfg')}catch(e){return false}};
function gzShow(){if(document.getElementById('qz'))return;const el=document.createElement('div');el.id='qz';el.setAttribute('role','dialog');el.setAttribute('aria-label','Bienvenue dans Gymonsters');document.body.appendChild(el);gzStep()}
function gzHead(img,txt){return `<div class="qzhd"><img src="${img}" alt=""><div><span class="nzname">MAÎTRE NEZUMI</span><p>${txt}</p></div></div>`}
function gzStep(){const el=document.getElementById('qz');if(!el)return;const Q=GQZ[GZ.i];
 if(Q){const intro=GZ.i===0?'Bienvenue au dojo ! Quelques questions pour construire TON programme et trouver ta créature. ':Q.k==='prog'?'D’après tes objectifs, voici le programme que je te conseille. ':Q.k==='sport'?'Si tu pratiques déjà un sport, ton programme le complétera. ':Q.k==='quests'?'Marcher et boire ton eau sont déjà offerts. 5 quêtes validées par jour suffisent pour le plein de points. ':'';
  const cur=GZ.a[Q.k];
  el.innerHTML=`<div class="qzbox">${gzHead(GZ.i?'nz-pense.webp':'nz-montre.webp',`${intro}Question ${GZ.i+1} sur ${GQZ.length}.`)}<h2>${esc(Q.q)}</h2>
  ${Q.type==='text'?`<input id="gzname" maxlength="18" placeholder="${esc(Q.ph)}" value="${esc(cur||'')}" style="width:100%;font-size:17px;padding:14px;border-radius:12px"><p class="xs" style="margin:14px 2px 6px;opacity:.8">Tu es… <span style="opacity:.7">(pour accorder ton dojo, facultatif)</span></p><div class="qzg qzgen">${[['Un homme','h'],['Une femme','f'],['Je préfère ne pas dire','']].map(([t,v])=>`<button class="qzo${(GZ.a.genre||'')===v&&GZ.a.genre!==undefined?' on':''}" data-gz="genre" data-v="${v}">${t}</button>`).join('')}</div><button class="btn full" style="margin-top:12px" data-gz="next">Continuer</button>`
  :Q.k==='prog'?(()=>{const R=gzRank();GZ.po=R.map(r=>r[0]);const n=R.filter(r=>r[1]>0).length;return R.map(([[t,v],sc],j)=>`${j===n&&n?'<p class="qzsep">Autres programmes</p>':''}<button class="qzo${j===0?' rec':''}" data-gz="opt" data-j="${j}">${j===0?'<em>RECOMMANDÉ POUR TOI</em>':''}${esc((GPROG[v]||{}).n||t)}</button>`).join('')})()
  :(Q.fam?GQFAM.map(([f,ks])=>`<p class="qzsep">${esc(f)}</p><div class="qzg">${ks.map(k=>{const j=Q.o.findIndex(o=>o[1]===k);return j<0?'':`<button class="qzo${(cur||[]).includes(k)?' on':''}" data-gz="opt" data-j="${j}">${GQ[k].ic?`<i>${GQ[k].ic}</i>`:''}${esc(Q.o[j][0])}</button>`}).join('')}</div>`).join(''):Q.o.map(([t,v],j)=>`<button class="qzo${Q.multi&&(cur||[]).includes(v)?' on':''}" data-gz="opt" data-j="${j}">${esc(t)}</button>`).join(''))+(Q.k==='pains'&&(cur||[]).includes('autre')?`<input id="gzpain" maxlength="60" placeholder="Quelle zone ? (ex. : mollet, bas du dos…)" value="${esc(GZ.a.painTxt||'')}" style="width:100%;margin-top:10px;font-size:16px;padding:12px;border-radius:12px"><p class="xs mut" style="margin:6px 2px 0">Pendant tes séances, le bouton « Ça fait mal ? » remplace un exercice gênant en un toucher.</p>`:'')+(Q.multi?`<button class="btn full" style="margin-top:10px" data-gz="next">Continuer</button>`:'')}
  ${GZ.i?`<button class="mini" data-gz="back">← Retour</button>`:(ME?'':`<button class="mini" data-gz="have">J’ai déjà un compte : me connecter</button>`)}</div>`;
  if(Q.type==='text')setTimeout(()=>{const i=document.getElementById('gzname');i&&i.focus()},50);return}
 if(!GZ.crea){const sc={};const add=(k,v)=>sc[k]=(sc[k]||0)+v;
  const pc=(GPROG[GZ.a.prog]||{}).cr;if(pc&&GHAS(pc))add(pc,4);for(const [k,v] of Object.entries(GSTY[GZ.a.style]||{}))add(k,v);
  if(GZ.a.lieu!=='S')add('paresseux',1),add('lapin',1);if(GZ.a.lvl===1)add('lapin',1);if(GZ.a.lvl===3)add('loup',1),add('gorille',1);
  const top=Object.keys(GANI).filter(GHAS).sort((a,b)=>(sc[b]||0)-(sc[a]||0)).slice(0,3);
  const card=(k,i)=>`<button class="qzc" data-gz="crea" data-k="${k}"><img class="qzcr${typeof eggHatch==='function'?' qzegg':''}" src="${typeof eggHatch==='function'?'oeufs/'+eggOf(k)+'.webp':'creatures/'+k+'0.png'}" alt=""><span><b>${i===0?'<em>LE PLUS PROCHE</em>':''}${esc(gLine(k)[0])} <small class="qzan">· ${esc(GANI[k].n)}</small></b><small>${esc(GANI[k].t)}</small></span></button>`;
  const rest=Object.keys(GANI).filter(k=>GHAS(k)&&!top.includes(k));
  el.innerHTML=`<div class="qzbox">${gzHead('nz-content.webp',typeof eggHatch==='function'?'Choisis ton œuf ! Chacun cache une des 3 créatures qui te ressemblent le plus. Elle grandira et évoluera avec chacune de tes séances.':'Voilà les 3 créatures qui te ressemblent le plus. Elle grandira et évoluera avec chacune de tes séances.')}
  ${top.map(card).join('')}
  ${GZ.all?`<p class="qzsep">Toutes les autres créatures</p><div class="qzall">${rest.map(k=>`<button class="qzm" data-gz="crea" data-k="${k}"><img src="creatures/${k}0.png" alt=""><b>${esc(gLine(k)[0])}</b><small>${esc(GANI[k].n)}</small></button>`).join('')}</div>`:`<button class="btn ghost full" style="margin-top:6px" data-gz="all">Voir toutes les créatures (${rest.length+top.length})</button>`}
  <button class="mini" data-gz="back">← Retour</button></div>`;return}
 const G=GPROG[GZ.a.prog]||GPROG.forme,L=['','Débutant','Intermédiaire','Confirmé'][GZ.a.lvl],lieu={S:'en salle',H:'à la maison avec haltères',P:'sans matériel'}[GZ.a.lieu];
 el.innerHTML=`<div class="qzbox">${gzHead('nz-montre.webp',`Parfait${GZ.a.name?' '+esc(GZ.a.name):''}. Voici ton programme. Tu pourras le changer plus tard depuis le menu.`)}
 <div class="qzrec"><img class="qzcr" src="creatures/${GZ.crea}0.png" alt=""><div><b>${esc(GANI[GZ.crea].n)}</b><span>Programme <b>${esc(G.n)}</b> · ${L}</span>${G.need?`<span>${esc(G.need)}</span>`:''}<span>${GZ.a.days} séances par semaine · ${GZ.a.dur>60?'plus d’1 h':GZ.a.dur+' min'} · ${lieu}</span>${(GZ.a.pains||[]).length?`<span>Exercices adaptés : ${GZ.a.pains.map(p=>p==='autre'?(GZ.a.painTxt||'autre zone'):({genou:'genou',dos:'dos',epaule:'épaule',nuque:'nuque',coude:'coude',poignet:'poignet',hanche:'hanche',cheville:'cheville'})[p]).join(', ')}</span>`:''}</div></div>
 <label class="xs" style="display:block;margin:14px 2px 6px;opacity:.8">Changer de programme</label><select id="gzprog" style="width:100%;padding:12px;border-radius:12px;font-size:15px">${Object.entries(GPROG).filter(([k])=>gzOk(k)).map(([k,g])=>`<option value="${k}"${k===GZ.a.prog?' selected':''}>${esc(g.n)}</option>`).join('')}</select>
 ${typeof gmSrc==='function'&&gmSrc()?'':`<p class="xs" style="margin:14px 2px 6px;opacity:.8">Tu nous as connus comment ? <span style="opacity:.7">(facultatif)</span></p><div class="qzg qzgen qzsrc">${[['TikTok','tiktok'],['Instagram','instagram'],['YouTube','youtube'],['Reddit','reddit'],['Un ami','ami'],['Autre','autre']].map(([t,v])=>`<button class="qzo${GZ.a.src===v?' on':''}" data-gz="src" data-v="${v}">${t}</button>`).join('')}</div>`}
 <button class="btn full" style="margin-top:14px" data-gz="go">C’est parti !</button><button class="mini" data-gz="back">← Retour</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gz]');if(!b)return;e.preventDefault();e.stopPropagation();const act=b.dataset.gz,Q=GQZ[GZ.i];
 if(act==='src'){GZ.a.src=b.dataset.v;document.querySelectorAll('#qz .qzsrc .qzo').forEach(x=>x.classList.toggle('on',x===b));return}
 if(act==='genre'){GZ.a.genre=b.dataset.v;document.querySelectorAll('#qz .qzgen .qzo').forEach(x=>x.classList.toggle('on',x===b));return}
 if(act==='back'){if(GZ.crea&&GZ.i>=GQZ.length)GZ.crea=null;else GZ.i=Math.max(0,GZ.i-1);return gzStep()}
 if(act==='opt'){const v=(Q.k==='prog'&&GZ.po?GZ.po:Q.o)[+b.dataset.j][1];
  if(Q.multi){{const t=document.getElementById('gzpain');if(t)GZ.a.painTxt=t.value}let cur=GZ.a[Q.k]||[];if(v===''){cur=[]}else{cur=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v];if(Q.multi>1&&cur.length>Q.multi)cur=cur.slice(-Q.multi)}GZ.a[Q.k]=cur;return gzStep()}
  GZ.a[Q.k]=v;GZ.i++;return gzStep()}
 if(act==='next'){if(Q&&Q.type==='text'){const v=(document.getElementById('gzname').value||'').trim();if(!v){toast('Écris ton prénom ou ton pseudo.');return}GZ.a.name=v}
  if(Q&&Q.k==='quests'&&(GZ.a.quests||[]).length<3){toast('Choisis au moins 3 quêtes.');return}
  if(Q&&Q.k==='goals'&&!(GZ.a.goals||[]).length){toast('Choisis au moins un objectif.');return}
  if(Q&&Q.k==='cardio'&&!(GZ.a.cardio||[]).length){toast('Choisis au moins un cardio.');return}
  if(Q&&Q.k==='pains'){GZ.a.pains=GZ.a.pains||[];const t=document.getElementById('gzpain');GZ.a.painTxt=t?(t.value||'').trim().slice(0,60):'';if(!GZ.a.pains.includes('autre'))GZ.a.painTxt=''}
  GZ.i++;return gzStep()}
 if(act==='have'){try{sessionStorage.setItem('gz_have','1')}catch(e){}const q=document.getElementById('qz');q&&q.remove();if(!ME&&typeof loginView==='function')loginView();return}
 if(act==='all'){GZ.all=1;return gzStep()}
 if(act==='crea'){if(typeof eggHatch==='function'&&!window.__noEgg){eggHatch(b.dataset.k);return}GZ.crea=b.dataset.k;return gzStep()}
 if(act==='eggok'){GZ.crea=b.dataset.k;document.getElementById('egg')?.remove();return gzStep()}
 if(act==='eggno'){document.getElementById('egg')?.remove();return}
 if(act==='go'){const prog=(document.getElementById('gzprog')||{}).value||GZ.a.prog;
  const cfg={...GDEF,...GZ.a,prog,crea:GZ.crea,start:today(),at:Date.now()};delete cfg.style;
  try{localStorage.setItem('gym_cfg',JSON.stringify(cfg));if(!ME)localStorage.setItem('gz_anon','1')}catch(_){}
  try{mtr('quiz_done',{prog:cfg.prog,lvl:cfg.lvl,lieu:cfg.lieu,days:cfg.days,goals:cfg.goals,sport:cfg.sport,rec:(gzRank()[0]||[[0,'']])[0][1],src:(typeof gmSrc==='function'&&gmSrc())||GZ.a.src||''})}catch(_){}
  document.getElementById('qz').innerHTML=`<div class="qzbox" style="text-align:center"><img src="dojo-${GZ.crea}.jpg" alt="" style="width:100%;border-radius:12px;max-height:46vh;object-fit:cover"><h2 style="margin:14px 0 4px">Ton dojo est prêt !</h2><p class="sm">Dernière étape : créer ton compte, pour garder ta progression.</p></div>`;
  setTimeout(()=>location.reload(),1600)}},true);
(()=>{const st=document.createElement('style');st.textContent=`#qz{position:fixed;inset:0;z-index:99000;background:radial-gradient(circle at 50% 0%,#2a2140,#0b0a10 70%);overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 24px);color:#f6efe2}
#qz .qzbox{max-width:440px;margin:0 auto}#qz .qzhd{display:flex;gap:10px;align-items:flex-end;margin-bottom:14px}#qz .qzhd img{width:84px;height:84px;object-fit:contain;flex:none}
#qz .qzhd>div{flex:1;background:linear-gradient(180deg,#221a12,#140f0a);border:2px solid #c9a24a;border-radius:14px;padding:14px 12px 10px;position:relative}
#qz .nzname{position:absolute;top:-11px;left:12px;background:#c9a24a;color:#1a1208;font:900 10px/1 Inter,sans-serif;letter-spacing:.14em;padding:5px 8px;border-radius:6px}#qz .qzhd p{margin:0;font:500 14px/1.4 Inter,sans-serif}
#qz h2{font-size:22px;margin:6px 2px 12px;color:#f6efe2;text-transform:none}
#qz .qzo{display:block;width:100%;text-align:left;margin:8px 0;padding:14px 16px;border-radius:12px;border:1.5px solid rgba(201,162,74,.55);background:rgba(255,255,255,.04);color:#f6efe2;font:700 16px Inter,sans-serif;cursor:pointer}
#qz .qzg{display:grid;grid-template-columns:1fr 1fr;gap:8px}#qz .qzgen{grid-template-columns:1fr 1fr 1fr}#qz .qzgen .qzo{margin:0;padding:10px 6px;text-align:center;font-size:13px}#qz .qzg .qzo{margin:0;padding:11px 12px;font-size:14px;line-height:1.25}#qz .qzo i{display:block;font-style:normal;font-size:20px;margin-bottom:3px}
#qz .qzc img.qzcr,#qz .qzrec img.qzcr{object-fit:contain;background:radial-gradient(circle at 50% 60%,rgba(245,196,81,.18),transparent 70%)}#qz .qzan{display:inline;font-weight:600;opacity:.7}
#qz .qzall{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}#qz .qzm{appearance:none;border:1.5px solid rgba(201,162,74,.45);background:rgba(255,255,255,.04);border-radius:12px;padding:8px 4px;color:#f6efe2;text-align:center}
#qz .qzm img{width:100%;aspect-ratio:1;object-fit:contain}#qz .qzm b{display:block;font:800 13px Inter,sans-serif}#qz .qzm small{display:block;font-size:11px;opacity:.7}
#qz .qzo.rec{border-color:#f5c451;background:rgba(245,196,81,.12)}#qz .qzo em{display:block;font-style:normal;font-size:10px;letter-spacing:.14em;color:#f5c451;margin-bottom:3px}#qz .qzsep{margin:16px 2px 2px;font:700 11px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.6}
#qz .qzo.on{background:rgba(245,196,81,.2);border-color:#f5c451}#qz .qzo.on::after{content:' ✓';color:#f5c451}
#qz .qzc{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;width:100%;text-align:left;margin:10px 0;padding:8px;border-radius:14px;border:1.5px solid rgba(201,162,74,.55);background:rgba(255,255,255,.04);color:#f6efe2;cursor:pointer}
#qz .qzc img{width:96px;height:120px;object-fit:cover;border-radius:10px}#qz .qzc b{display:block;font-size:18px}#qz .qzc em{display:block;font-style:normal;font-size:10px;letter-spacing:.14em;color:#f5c451;margin-bottom:2px}#qz .qzc small{display:block;font-size:13px;line-height:1.35;opacity:.8;margin-top:3px}
#qz .qzrec{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;background:rgba(255,255,255,.05);border:1.5px solid rgba(201,162,74,.55);border-radius:14px;padding:8px}#qz .qzrec img{width:96px;height:120px;object-fit:cover;border-radius:10px}
#qz .qzrec b{font-size:18px}#qz .qzrec span{display:block;font-size:13.5px;line-height:1.4;margin-top:4px;opacity:.9}#qz .qzrec span b{font-size:inherit}
#qz .mini{display:block;margin:14px auto 0;background:none;border:0;color:#b9a888;font:600 13px Inter,sans-serif;cursor:pointer}`;document.head.appendChild(st)})();
/* le quiz passe avant la création du compte ; la visite de Nezumi et le popup du duel attendent */
/* un joueur qui a déjà un compte (nouveau téléphone, icône d'écran d'accueil) retrouve son programme au lieu de refaire le quiz */
const gzSess=()=>{try{return !!localStorage.getItem('sb-'+SB_URL.split('//')[1].split('.')[0]+'-auth-token')}catch(e){return false}};
let gzCloud=0;
(()=>{let n=0;const go=()=>{n++;if(!qzWait())return;
 let hold=false;try{hold=sessionStorage.getItem('gz_have')==='1'||gzSess()}catch(e){}
 if(hold){if(!(ME&&S.mode==='cloud'&&window.GSYNCED)){if(n<900)setTimeout(go,700);return}if(++gzCloud<5){setTimeout(go,700);return}}
 if(!document.getElementById('acc')&&!document.getElementById('ob'))gzShow();else if(n<900)setTimeout(go,700)};setTimeout(go,900)})();
{const _bp=bootPopup;bootPopup=function(){if(qzWait())return;return _bp()}}
