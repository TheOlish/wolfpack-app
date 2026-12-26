/* 25 déc. : sons courts.
   Tout est synthétisé en direct (Web Audio) : aucun fichier, aucun droit d'auteur, ~0 Ko de plus.
   Les sons se mélangent à la musique de l'utilisateur (Spotify, Apple Music…) sans la couper :
   navigator.audioSession.type='ambient' sur iPhone (respecte aussi le bouton silencieux), Android ne prend pas la main sur l'audio.
   Bouton ☰ → Sons pour couper. Rien ne joue quand l'appli est en arrière-plan. */
const SNK='gm_sons';
function sndOn(){try{return localStorage.getItem(SNK)!=='0'}catch(e){return true}}
let SNX=null,SNM=null;
function sndCtx(){if(SNX)return SNX;const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
 try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
 try{SNX=new C();SNM=SNX.createGain();SNM.gain.value=.6;const cp=SNX.createDynamicsCompressor();SNM.connect(cp);cp.connect(SNX.destination)}catch(e){SNX=null}
 return SNX}
['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{const c=sndCtx();if(c&&c.state==='suspended')c.resume().catch(()=>{})},{passive:true,capture:true}));
/* une note : fréquence, départ (s), durée (s), forme, volume, glissé optionnel */
function sTone(f,t,d,type,v,f2){const c=SNX,o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+t;
 o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v||.5,t0+.008);g.gain.exponentialRampToValueAtTime(.0008,t0+d);
 o.connect(g);g.connect(SNM);o.start(t0);o.stop(t0+d+.05)}
/* cloche : partiels inharmoniques, pour les trophées */
function sBell(f,t,d,v){[[1,1],[2.76,.45],[5.4,.22],[8.93,.1]].forEach(([m,a])=>sTone(f*m,t,d*(1.2-m/10),'sine',(v||.4)*a))}
/* souffle filtré : coffre, évolution */
function sNoise(t,d,v,f0,f1){const c=SNX,n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
 const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain(),t0=c.currentTime+t;s.buffer=b;fl.type='bandpass';fl.Q.value=1.2;
 fl.frequency.setValueAtTime(f0||400,t0);fl.frequency.exponentialRampToValueAtTime(f1||3000,t0+d);
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v||.3,t0+d*.6);g.gain.exponentialRampToValueAtTime(.0008,t0+d);
 s.connect(fl);fl.connect(g);g.connect(SNM);s.start(t0);s.stop(t0+d+.05)}
const SND={
 set:()=>{sTone(1320,0,.08,'sine',.9);sTone(1980,.02,.07,'sine',.3)},
 tick:()=>sTone(760,0,.07,'sine',.6),
 go:()=>{sTone(988,0,.12,'square',.18);sTone(1319,.14,.22,'square',.2)},
 quest:()=>{sTone(1047,0,.12,'triangle',.4);sTone(1319,.08,.22,'triangle',.4)},
 xp:()=>{sTone(988,0,.07,'square',.28);sTone(1319,.07,.28,'square',.32)},
 levelup:()=>{[523,659,784,1047].forEach((f,i)=>sTone(f,i*.09,.3,'triangle',.4));sTone(1568,.38,.5,'sine',.25);sTone(2093,.44,.45,'sine',.12)},
 trophy:()=>{sBell(1568,0,1.4,.35);sBell(2093,.12,1.2,.25);[2637,3136,3520].forEach((f,i)=>sTone(f,.25+i*.07,.25,'sine',.1))},
 finish:()=>{[131,262,392].forEach(f=>sTone(f,0,1.1,'sawtooth',.08));sTone(523,.05,.9,'triangle',.3);sTone(784,.18,.9,'triangle',.25);sTone(1047,.3,1,'sine',.2)},
 evolve:()=>{sNoise(0,1,.25,200,4000);sTone(220,0,1,'sawtooth',.06,880);[523,659,784,1047,1319].forEach((f,i)=>sTone(f,1+i*.06,.6,'triangle',.3))},
 victory:()=>{[[392,0],[523,.12],[659,.24],[784,.36]].forEach(([f,t])=>sTone(f,t,.2,'square',.12));sTone(1047,.5,.9,'triangle',.4);sTone(784,.5,.9,'triangle',.25);sTone(523,.5,.9,'triangle',.2)},
 defeat:()=>{sTone(392,0,.3,'triangle',.3);sTone(311,.25,.6,'triangle',.3)},
 chest:()=>{sNoise(0,.45,.22,300,2500);sTone(784,.42,.18,'triangle',.3);sTone(1175,.5,.5,'sine',.25);[1568,2093,2637].forEach((f,i)=>sTone(f,.55+i*.06,.3,'sine',.12))},
 love:()=>{sTone(880,0,.25,'sine',.3);sTone(1109,.12,.35,'sine',.25)},
 riser:()=>{sNoise(0,1.3,.45,150,6000);sTone(110,0,1.3,'sawtooth',.08,880);sTone(220,.2,1.1,'sine',.2,1760)},
 boom:()=>{sTone(110,0,1.2,'sine',1.0,32);sTone(55,0,1.4,'sine',.8,30);sNoise(0,.5,.5,2000,120)},
 hit:()=>{sTone(180,0,.18,'sine',.9,60);sNoise(0,.12,.35,3000,800)}};
let SNL={};
function snd(k){if(!sndOn()||document.visibilityState==='hidden'||!SND[k])return;const now=Date.now();if(SNL[k]&&now-SNL[k]<120)return;SNL[k]=now;
 const c=sndCtx();if(!c)return;if(c.state==='suspended')c.resume().catch(()=>{});try{SND[k]();if(window.__SNDT)window.__SNDT.push(k)}catch(e){if(window.__SNDT)window.__SNDT.push('ERR:'+k+':'+e.message)}}

/* --- branchements --- */
/* bandeau du haut : niveau, trophée, XP (le son part quand le bandeau s'affiche, pas quand il est mis en file) */
if(typeof aNext==='function'){const _n=aNext;aNext=function(){const r=_n.apply(this,arguments);try{const el=document.getElementById('arc');if(el&&el.className==='on'){const h=el.innerHTML;
 snd(/LEVEL UP/.test(h)?'levelup':/TROPHÉE DÉBLOQUÉ/.test(h)?'trophy':/\+\d+ XP/.test(h)?'xp':'quest')}}catch(e){}return r}}
/* évolution : les sons sont joués par evo_anime.js (séquence anime) */
if(typeof vrShow==='function'){const _v=vrShow;vrShow=function(last){try{snd(last&&last.me>=last.op?'victory':'defeat')}catch(e){}return _v.apply(this,arguments)}}
if(typeof szModal==='function'){const _z=szModal;szModal=function(){snd('chest');return _z.apply(this,arguments)}}
if(typeof toast==='function'){const _t=toast;toast=function(m){try{if(/^Quête validée/.test(m))snd('quest');else if(/^Envoyé 💌/.test(m))snd('love')}catch(e){}return _t.apply(this,arguments)}}
/* série remplie, fin de séance */
document.addEventListener('change',e=>{const el=e.target;if(el&&el.matches&&el.matches('[data-f=reps]')&&String(el.value).trim()!=='')snd('set')},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=finish]');if(b&&!b.disabled)snd('finish')},true);
/* minuteur de repos : 3, 2, 1, GO */
(()=>{let last='';const w=()=>{const n=document.getElementById('tnum');if(!n)return;new MutationObserver(()=>{const t=n.textContent.trim();if(t===last)return;last=t;
 const tm=document.getElementById('timer');if(!tm||!tm.classList.contains('on'))return;
 if(t==='GO !')snd('go');else if(t==='0:03'||t==='0:02'||t==='0:01')snd('tick')}).observe(n,{childList:true,characterData:true,subtree:true})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',w);else w()})();
/* menu ☰ → Sons : activés / coupés */
if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-act=sndtog]'))a.insertAdjacentHTML('beforebegin',`<button class="rgmi" data-act="sndtog"><span>${sndOn()?'🔊':'🔇'}</span><div>Sons : ${sndOn()?'activés':'coupés'}<small>Petits sons de jeu, ta musique continue</small></div></button>`)}catch(e){}}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act=sndtog]');if(!b)return;e.preventDefault();e.stopPropagation();const on=!sndOn();
 try{localStorage.setItem(SNK,on?'1':'0')}catch(x){}b.querySelector('span').textContent=on?'🔊':'🔇';b.querySelector('div').firstChild.textContent='Sons : '+(on?'activés':'coupés');
 if(on)snd('quest');try{mtr('sons',{on:on?1:0})}catch(x){}},true);
