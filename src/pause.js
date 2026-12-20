/* ---------- pause (Gymonsters) : 1 à 14 jours, prolongeable (recueil du 14 déc.). Le programme reprend où il s'est arrêté, la série de semaines est gelée,
   les semaines de pause ne comptent pas dans le bilan des duels, l'adversaire voit seulement « en pause », et Nezumi ne passe pas en mode evil. ---------- */
const PZ=()=>Array.isArray(GCFG.pauses)?GCFG.pauses:[];
const pzNow=()=>{const t=today();return PZ().find(p=>p.f<=t&&t<p.t)||null};
/* jours de pause écoulés avant aujourd'hui (pauses finies + pause en cours) */
function pzDays(upto){upto=upto||today();let n=0;for(const p of PZ()){const a=p.f,b=p.t<upto?p.t:upto;if(b>a)n+=Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5)}return n}
function pzSave(){try{GCFG.at=Date.now();localStorage.setItem('gym_cfg',JSON.stringify(GCFG));if(ME&&SB&&!VIEW)put('state','gymcfg',GCFG)}catch(e){}}
function pzStart(n){n=Math.max(1,Math.min(14,n|0));const f=today(),t=addD(f,n);GCFG.pauses=[...PZ().filter(p=>p.t<=f),{f,t,n}];pzSave();try{mtr&&mtr('pause',{n})}catch(e){}
 toast(`En pause jusqu’au ${fmtD(t)} : ton programme t’attend.`,4000);rerender()}
function pzMore(){const p=pzNow();if(!p)return;const max=addD(today(),14);p.t=addD(p.t,7)>max?max:addD(p.t,7);pzSave();try{mtr('pause_more',{})}catch(e){}toast(`Pause prolongée jusqu’au ${fmtD(p.t)}.`,4000);rerender()}
function pzStop(auto){const p=pzNow();if(!p)return;p.t=today();if(p.t<=p.f)GCFG.pauses=PZ().filter(x=>x!==p);pzSave();try{mtr&&mtr('pause_end',{auto:!!auto})}catch(e){}
 if(!auto)toast('Bon retour au dojo ! Tu reprends là où tu t’étais arrêté.',4000);rerender()}
/* le programme ne vieillit pas pendant la pause */
{const _c=ctx;ctx=function(){const off=pzDays();if(!off||!S.cfg||!S.cfg.start)return _c.apply(this,arguments);const s0=S.cfg.start;try{S.cfg.start=addD(s0,off);return _c.apply(this,arguments)}finally{S.cfg.start=s0}}}
/* bilan des duels : une semaine passée en majorité en pause ne compte ni en victoire ni en défaite */
const pzWeek=ws=>{let n=0;for(let i=0;i<7;i++){const d=addD(ws,i);if(PZ().some(p=>p.f<=d&&d<p.t))n++}return n>=4};
{const _h=duelHist;duelHist=function(){return _h.apply(this,arguments).filter(([ws])=>!pzWeek(ws))}}
/* une séance lancée pendant la pause y met fin */
{const _s=startDay;startDay=function(){if(pzNow())pzStop(true);return _s.apply(this,arguments)}}
/* écran de chargement : pas de version evil pendant la pause, ni dans les 7 jours qui suivent */
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{const p=pzNow(),last=PZ().map(q=>q.t).sort().pop(),t=today();
 const cut=p?t:(last&&last<=t?last:'');if(cut&&(localStorage.getItem('gym_last')||'')<cut)localStorage.setItem('gym_last',cut);
 if(S.view==='home'&&p){const w=document.querySelector('#app .wrap');if(w&&!w.querySelector('.pzban')){const h=`<div class="card pzban" style="border-color:var(--acc,#a68bff)"><span class="badge go">EN PAUSE</span><h3 style="margin:8px 0 4px">Jusqu’au ${fmtD(p.t)}</h3><p class="sm mut" style="margin:0 0 10px">Ton programme, ta série de semaines et ta créature t’attendent, sans pénalité. Profite.</p><button class="btn full" data-act="pzstop">Reprendre maintenant</button>${addD(p.t,1)<=addD(today(),14)?'<button class="btn ghost full" style="margin-top:8px" data-act="pzmore">Prolonger d’une semaine</button>':''}</div>`;const tp=w.querySelector('.top');if(tp)tp.insertAdjacentHTML('afterend',h);else w.insertAdjacentHTML('afterbegin',h)}}}catch(e){}return x}}
function pzCard(){if(VIEW)return '';const p=pzNow();
 if(p)return `<div class="card pzcard"><h2>En pause</h2><p class="sm mut" style="margin:0 0 10px">Jusqu’au ${fmtD(p.t)}. Rien ne se perd : ton programme reprend là où tu l’as laissé.</p><button class="btn full" data-act="pzstop">Reprendre maintenant</button>${addD(p.t,1)<=addD(today(),14)?'<button class="btn ghost full" style="margin-top:8px" data-act="pzmore">Prolonger d’une semaine</button>':''}</div>`;
 return `<div class="card pzcard"><h2>Besoin d’une pause ?</h2><p class="sm mut" style="margin:0 0 10px">Vacances, maladie, blessure, gros rush : mets le jeu en pause, de 1 à 14 jours. Ton programme reprend où tu l’as laissé, ta série de semaines est gelée et ces semaines ne comptent pas dans tes duels.</p><div class="qctl" style="margin-top:0">${[[3,'3 jours'],[7,'1 semaine'],[14,'2 semaines']].map(([n,l])=>`<button data-act="pzgo" data-w="${n}">${l}</button>`).join('')}</div><p class="xs mut" style="margin:8px 0 0">Prolongeable si besoin. La raison reste privée : ton adversaire voit seulement « en pause ».</p></div>`}
{const _vz=vzHTML;vzHTML=function(){let h=_vz.apply(this,arguments);try{const c=pzCard();const k=h.indexOf('<div class="card accard">');h=k>0?h.slice(0,k)+c+h.slice(k):h+c}catch(e){}return h}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act=pzgo],[data-act=pzstop],[data-act=pzmore]');if(!b||VIEW)return;ev.stopPropagation();
 if(b.dataset.act==='pzstop')pzStop(false);else if(b.dataset.act==='pzmore')pzMore();else{const n=+b.dataset.w;if(n>=1&&n<=14)pzStart(n)}},true);
/* l'adversaire voit seulement « en pause » (dates, jamais la raison) */
{const _dm=duelMine;duelMine=function(){const r=_dm();try{r.pz=PZ().filter(p=>p.t>=addD(today(),-21)).map(p=>({f:p.f,t:p.t}))}catch(e){}return r}}
