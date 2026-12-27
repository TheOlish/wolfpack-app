/* ---------- Maître Nezumi : présentation progressive (démo via ?nezumi=1..7) ---------- */
(()=>{const st=document.createElement('style');st.textContent=`
#nz{position:fixed;inset:0;z-index:9500;pointer-events:auto}
#nz .nzspot{position:fixed;border-radius:16px;box-shadow:0 0 0 9999px rgba(4,2,6,.74);border:2px solid #f5c451;transition:all .35s cubic-bezier(.3,1.2,.4,1);pointer-events:none;animation:nzpulse 1.6s ease-in-out infinite}
#nz .nzspot.none{left:50%!important;top:40%!important;width:0!important;height:0!important;border:0}
@keyframes nzpulse{0%,100%{outline:0 solid rgba(245,196,81,.5)}50%{outline:6px solid rgba(245,196,81,0)}}
#nz .nzbox{position:fixed;left:50%;transform:translateX(-50%);width:min(94vw,440px);display:flex;align-items:flex-end;gap:0}
#nz .nzbox.bot{bottom:calc(env(safe-area-inset-bottom,0px) + 74px)}#nz .nzbox.top{top:calc(env(safe-area-inset-top,0px) + 50px)}
#nz .nzimg{width:112px;height:112px;object-fit:contain;flex:none;margin-right:-14px;margin-bottom:-4px;position:relative;z-index:2;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6));animation:nzin .35s cubic-bezier(.3,1.5,.5,1)}
@keyframes nzin{from{transform:translateY(14px) scale(.9);opacity:0}to{transform:none;opacity:1}}
#nz .nzdlg{flex:1;background:linear-gradient(180deg,#221a12,#140f0a);border:2px solid #c9a24a;border-radius:14px;padding:12px 14px 10px 22px;color:#f6efe2;box-shadow:0 12px 30px rgba(0,0,0,.6);position:relative;min-height:96px}
#nz .nzname{position:absolute;top:-12px;left:18px;background:#c9a24a;color:#1a1208;font:900 10px/1 Inter,sans-serif;letter-spacing:.14em;padding:5px 8px;border-radius:6px}
#nz .nztxt{font:500 15px/1.42 Inter,sans-serif;margin:4px 0 10px;min-height:42px}
#nz .nztxt b{color:#f5c451}
#nz .nzrow{display:flex;align-items:center;gap:8px}
#nz .nzdots{display:flex;gap:4px;margin-right:auto}#nz .nzdots i{width:6px;height:6px;border-radius:50%;background:#5a4a33}#nz .nzdots i.on{background:#f5c451}#nz .nzn{font:800 12px Inter,sans-serif;color:#c9a24a;font-style:normal}
#nz .nzskip{background:none;border:0;color:#b9a888;font:600 12px Inter,sans-serif;cursor:pointer;padding:8px}
#nz .nznext{background:#f5c451;color:#1a1208;border:0;border-radius:10px;font:800 13px Inter,sans-serif;padding:9px 14px;cursor:pointer}
#nz .nzquit{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:10px;background:rgba(0,0,0,.6);color:#f6efe2;border:1px solid rgba(255,255,255,.35);border-radius:999px;font:700 12px Inter,sans-serif;padding:7px 12px;cursor:pointer;z-index:2}#nz .nzday{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;background:rgba(0,0,0,.6);color:#f5c451;border:1px solid #c9a24a;border-radius:999px;font:800 11px Inter,sans-serif;padding:5px 9px;letter-spacing:.08em}`;document.head.appendChild(st)})();
const NZI=k=>`nz-${k}.webp`;
const nzNav=v=>{const b=document.querySelector(`#nav [data-act=nav][data-v=${v}]`);if(b&&!b.classList.contains('on'))b.click()};
const nzTab=v=>{nzNav('home');const b=document.querySelector(`[data-act=tab][data-v=${v}]`);if(b&&!b.classList.contains('on'))b.click()};
function nzLessons(){const who=ME_N,opp=OP_N,cr=CREA[S.st.lvl],e=FEM?'e':'';
 return {
 1:{t:'Bienvenue',s:[
  {go:()=>nzNav('home'),sel:'#app .panel',i:'content',x:`Bienvenue dans mon dojo, <b>${who}</b>. Je suis Maître Nezumi. Cette créature, c’est toi : <b>${cr}</b>. Chaque effort la fait grandir.`},
  {go:()=>nzNav('home'),sel:'#app .rgcta',i:'montre',x:`Ton programme est prêt. Ta prochaine séance t’attend ici. Touche-la pour voir les exercices avant de commencer. Toutes tes séances sont dans l’onglet Séance.`},
  {go:()=>nzNav('home'),sel:null,i:'content',x:`Termine ta première séance et tu gagneras tes premiers points d’XP. Reviens demain : j’aurai autre chose à te montrer.`,xa:`Termine une séance et tu gagnes de l’XP. Mais ce n’est pas tout, suis-moi.`}]},
 2:{t:'Les quêtes',s:[
  {go:()=>nzNav('home'),sel:'#app .rgday',i:'montre',x:APP==='gym'?`Aujourd’hui, tes <b>quêtes du jour</b> : celles que tu as choisies au quiz. Valides-en 5 chaque jour et tu prends tous les points de quêtes du duel.`:`Aujourd’hui, tes <b>quêtes du jour</b>. Il y en a 4 chaque jour : boucle-les toutes et tu gagnes un bonus.`},
  {go:()=>{nzNav('home');try{a2Expand(true)}catch(e){}},sel:'#app .qcard:has([data-k=eau])',i:'pense',x:APP==='gym'?`L’eau et les pas sont les mêmes pour tout le monde. Les autres, tu les as choisies au quiz selon les habitudes que tu veux changer. Tu peux les modifier dans « Tes quêtes ».`:`L’eau et les pas sont les mêmes pour tout le monde. Les 2 autres, je les ai choisies pour toi, selon les habitudes que tu veux changer.`},
  {go:()=>nzNav('home'),sel:'#app .rgchest',i:'content',x:`Et chaque jour, j’ai un coffre pour toi. Même un jour de repos, tes quêtes te rapportent de l’XP.`}]},
 3:{t:'Le duel',s:[
  {go:()=>nzNav('home'),sel:'#nav [data-v=duel]',i:'montre',x:`Il est temps de parler du <b>duel</b>. Chaque semaine, tu affrontes <b>${opp}</b>.`},
  {go:()=>nzNav('duel'),sel:'#app .panel',i:'pense',x:`Séances, cardio, bilans, quêtes : tout rapporte des points. Le compteur repart à zéro chaque lundi.`},
  {go:()=>nzNav('duel'),sel:null,i:'content',x:`Que ${FEM?'la':'le'} meilleur${e} gagne… gentiment. Le but est de se tirer vers le haut, pas de s’écraser.`}]},
 4:{t:'Ton dojo',s:[
  {go:()=>nzNav('home'),sel:'#app .djgo',i:'montre',x:`Ce dojo est le tien. Touche ici pour y entrer.`},
  {go:()=>nzNav('home'),sel:'#app .djgo',i:'content',x:`Dans ton dojo, choisis sa couleur, et regarde tes trophées s’installer sur l’étagère au fil des semaines.`}]},
 5:{t:'Ta semaine',s:[
  {go:()=>nzNav('home'),sel:'#nav [data-v=suivi]',i:'montre',x:`Ici, <b>tes progrès</b> : ton évolution, tes courbes, ta salle des trophées et ton bilan.`},
  {go:()=>nzNav('suivi'),sel:null,i:'pense',x:`Remplis ton bilan à la fin de chaque semaine. C’est lui qui ajuste ton programme, et il rapporte de l’XP.`}]},
 6:{t:'Tes stats',s:[
  {go:()=>nzNav('suivi'),sel:'#app .a2stats',i:'pense',x:`FOR, CAR, RÉG, TEC, MEN… Ce sont tes 5 forces. Chacune grandit avec un type d’effort.`},
  {go:()=>nzNav('suivi'),sel:'#app .a2stats .infob',i:'montre',x:`Touche ici si tu oublies ce que chacune veut dire. Même un vieux maître a besoin de ses notes.`}]},
 7:{t:'L’évolution',s:[
  {go:()=>nzNav('suivi'),sel:'#app .dex',i:'surpris',x:`Oh ! Personne ne te l’a dit ? Ta créature peut <b>évoluer</b> !`},
  {go:()=>nzNav('suivi'),sel:'#app .dex',i:'content',x:`Regarde ici ce qu’il te faut pour la prochaine forme. Ta première semaine est terminée : tu connais maintenant tout mon dojo. À toi de jouer.`,xa:`Regarde ici ce qu’il te faut pour la prochaine forme. Le reste, je te le montrerai en chemin. À toi de jouer : ta séance du jour t’attend au dojo.`}]},
 j1fin:{t:'Premier pas',s:[
  {go:()=>nzNav('home'),sel:null,i:'surpris',x:`Tu as senti le sol trembler ? Ta première séance a réveillé quelque chose au fond de la jungle…`},
  {go:()=>nzNav('home'),sel:'#app .voyc',i:'pense',x:`Un gardien. Il t’attend pour te mettre à l’épreuve. <b>Reviens demain</b>, et sois prêt${FEM?'e':''}.`}]}}}
let NZ=null;
function nzNext(){try{const st=JSON.parse(localStorage.getItem(LK+'_nzd')||'{"n":0,"at":""}');if(st.at===today()||localStorage.getItem(LK+'_evd')===today())return 0;const n=(st.n|0)+1;return n<=7?n:0}catch(e){return 0}}
function nzStart(day){if(NZ){clearInterval(NZ.tm);NZ=null}const A=nzLessons();let L=A[day];
 if(day==='all'){const KEEP={1:[0,1,2],2:[0,2],3:[0,1],7:[0,1]};L={t:'Bienvenue',s:[]};Object.keys(KEEP).forEach(k=>KEEP[k].forEach(j=>{const s=A[k].s[j];L.s.push({...s,x:s.xa||s.x,tag:A[k].t})}))}
 if(!L)return;NZ={day,L,i:0};let el=document.getElementById('nz');if(!el){el=document.createElement('div');el.id='nz';el.setAttribute('role','dialog');el.setAttribute('aria-label','Maître Nezumi');document.body.appendChild(el)}
 el.innerHTML=`<i class="nzspot none"></i><button class="nzquit" data-nz="skip">Passer le guide ✕</button><span class="nzday">${typeof day==='number'?`JOUR ${day} · ${L.t.toUpperCase()}`:day==='all'?'':L.t.toUpperCase()}</span><div class="nzbox bot"><img class="nzimg" alt=""><div class="nzdlg"><span class="nzname">MAÎTRE NEZUMI</span><p class="nztxt"></p><div class="nzrow"><span class="nzdots">${L.s.length>8?'<em class="nzn"></em>':L.s.map(()=>'<i></i>').join('')}</span><button class="nzskip" data-nz="skip">Passer</button><button class="nznext" data-nz="next">Suivant ▸</button></div></div></div>`;
 nzStep()}
function nzStep(){const el=document.getElementById('nz'),s=NZ.L.s[NZ.i],my=NZ;try{s.go()}catch(e){}
 setTimeout(()=>{if(NZ!==my||!el.isConnected)return;const t=s.sel?document.querySelector(s.sel):null,sp=el.querySelector('.nzspot'),box=el.querySelector('.nzbox'),p=el.querySelector('.nztxt');
  if(t){const r0=t.getBoundingClientRect();t.scrollIntoView({block:r0.height>innerHeight*.45?'start':'center',behavior:'instant'})}
  setTimeout(()=>{if(NZ!==my||!el.isConnected)return;
   el.querySelectorAll('.nzdots i').forEach((d,k)=>d.classList.toggle('on',k<=NZ.i));const nn=el.querySelector('.nzn');if(nn)nn.textContent=`${NZ.i+1}/${NZ.L.s.length}`;
   if(s.tag)el.querySelector('.nzday').textContent=s.tag.toUpperCase();
   el.querySelector('.nznext').textContent=NZ.i===NZ.L.s.length-1?'Compris !':'Suivant ▸';
   clearInterval(NZ.tm);p.style.minHeight='';p.innerHTML=s.x;const ph=p.offsetHeight;p.style.minHeight=ph+'px';
   const H=innerHeight;box.className='nzbox bot';const botTop=box.getBoundingClientRect().top;box.className='nzbox top';const topBot=box.getBoundingClientRect().bottom;
   if(t){const r=t.getBoundingClientRect(),pd=6;let T=Math.max(r.top-pd,4),B=Math.min(r.bottom+pd,H-2);
    const below=botTop-8>=B,above=topBot+8<=T;let pos=below?'bot':above?'top':null;
    if(!pos){const spBelow=(botTop-8)-T,spAbove=B-(topBot+8);if(spBelow>=spAbove){pos='bot';B=Math.max(T+44,botTop-8)}else{pos='top';T=Math.min(B-44,topBot+8)}}
    sp.classList.remove('none');Object.assign(sp.style,{left:Math.max(r.left-pd,4)+'px',top:T+'px',width:(Math.min(r.right+pd,innerWidth-4)-Math.max(r.left-pd,4))+'px',height:(B-T)+'px'});box.className='nzbox '+pos}
   else{sp.classList.add('none');box.className='nzbox bot'}
   const im=el.querySelector('.nzimg');im.style.animation='none';im.offsetWidth;im.style.animation='';im.src=NZI(s.i);
   nzType(p,s.x)},t?140:0)},60)}
function nzType(p,html){if(!NZ)return;clearInterval(NZ.tm);const tmp=document.createElement('div');tmp.innerHTML=html;const full=tmp.textContent;let n=0;p.dataset.full=html;p.textContent='';
 NZ.tm=setInterval(()=>{if(!NZ)return;n+=2;if(n>=full.length){clearInterval(NZ.tm);p.innerHTML=html}else p.textContent=full.slice(0,n)},16)}
function nzEnd(){if(NZ&&NZ.day==='all'){try{localStorage.setItem(LK+'_nztest','1')}catch(e){}}
 if(NZ&&NZ.drip){try{localStorage.setItem(LK+'_nzd',JSON.stringify({n:NZ.day,at:today()}));if(NZ.day>=7)localStorage.setItem(LK+'_nztest','1')}catch(e){}}clearInterval(NZ&&NZ.tm);const el=document.getElementById('nz');if(el)el.remove();NZ=null;nzNav('home');try{const u=new URL(location.href);u.searchParams.delete('nezumi');history.replaceState(null,'',u)}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nz]');if(!b||!NZ)return;e.preventDefault();e.stopPropagation();
 const p=document.querySelector('#nz .nztxt');if(b.dataset.nz==='skip')return nzEnd();
 if(p&&p.dataset.full&&p.innerHTML!==p.dataset.full){clearInterval(NZ.tm);p.innerHTML=p.dataset.full;return}
 if(NZ.i<NZ.L.s.length-1){NZ.i++;nzStep()}else nzEnd()},true);
(()=>{let d=+new URLSearchParams(location.search).get('nezumi');
 let drip=false;if(!d){let done=0;try{done=localStorage.getItem(LK+'_nztest')}catch(e){}if(done)return;if(APP==='gym'){d=nzNext();if(!d)return;drip=true}else d='all'}let n=0;
 const go=()=>{n++;if(NZ)return;if(d==='all'&&(VIEW||localStorage.getItem(LK+'_nztest')))return;if(document.getElementById('acc')||document.getElementById('qz')||(typeof qzWait==='function'&&qzWait())){if(n<600)setTimeout(go,1000);return}
  if(S.view==='home'&&document.querySelector('#app .panel')&&!document.querySelector('#evo.on')&&!document.querySelector('#dojo.on')){if(drip){if(nzNext()!==d)return;if(typeof styRencDue==='function'&&styRencDue()){if(n<600)setTimeout(go,1500);return}}nzStart(d);if(drip&&NZ)NZ.drip=true}else if(n<600)setTimeout(go,1000)};setTimeout(go,2500)})();
window.nzStart=nzStart;
