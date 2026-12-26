/* 26 déc. : évolution façon anime (codes des pubs).
   Par-dessus l'écran d'évolution existant (#evo) : charge (silhouette qui tremble, aura, ゴゴゴ, lignes de vitesse),
   écran d'impact noir et blanc « ドン!! », puis révélation de la nouvelle forme (rayons, aura dorée, étincelles).
   ~5 s, puis l'écran habituel (texte, Partager, Continuer) est déjà prêt dessous.
   « Réduire les animations » activé sur le téléphone : on garde l'ancienne évolution, sans cette séquence. */
function evaOn(){try{return !matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return true}}
function evaEase(x){x=Math.min(1,Math.max(0,x));return 1-Math.pow(1-x,3)}
function evaBack(x){x=Math.min(1,Math.max(0,x));const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
async function evaPlay(from,to){
 const A=await Promise.all([sprSrc(from),sprSrc(to)]);if(!A[0]||!A[1]){snd&&snd('evolve');return}
 document.getElementById('eva')?.remove();
 const cv=document.createElement('canvas');cv.id='eva';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99400;pointer-events:auto;touch-action:none;background:#000';
 document.body.appendChild(cv);
 const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(innerWidth*dpr),H=Math.round(innerHeight*dpr);cv.width=W;cv.height=H;
 const c=cv.getContext('2d'),S=Math.min(W*.8,H*.46),cx=W/2,cy=H*.46;
 /* version noircie d'une forme (silhouette), recalculée à la demande */
 const off=document.createElement('canvas');off.width=off.height=Math.ceil(S);const oc=off.getContext('2d');
 function shade(im,d,col){oc.globalCompositeOperation='source-over';oc.clearRect(0,0,off.width,off.height);oc.drawImage(im,0,0,off.width,off.height);
  if(d>0){oc.globalCompositeOperation='source-atop';oc.fillStyle=col||`rgba(0,0,0,${d})`;oc.fillRect(0,0,off.width,off.height)}oc.globalCompositeOperation='source-over';return off}
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const LN=Array.from({length:96},()=>({a:rnd()*Math.PI*2,w:(1+rnd()*4)*dpr,r:(.32+rnd()*.25)*Math.min(W,H)}));
 const SP=Array.from({length:70},()=>({x:rnd()*W,y:rnd()*H,v:(40+rnd()*160)*dpr,r:(1+rnd()*2.6)*dpr,p:rnd()*6}));
 const name=(typeof CREA!=='undefined'&&CREA[to])?String(CREA[to]):'';
 const fJP=(px)=>`900 ${Math.round(px*dpr)}px "Hiragino Sans","Noto Sans JP","Noto Sans CJK JP","Yu Gothic",sans-serif`;
 const fUI=(px)=>`900 ${Math.round(px*dpr)}px Oswald,Inter,system-ui,sans-serif`;
 function lines(alpha,rot,col){if(alpha<=0)return;c.save();c.translate(cx,cy);c.rotate(rot);c.strokeStyle=col||'#fff';c.globalAlpha=alpha;c.lineCap='round';
  for(const l of LN){c.lineWidth=l.w;c.beginPath();c.moveTo(Math.cos(l.a)*l.r,Math.sin(l.a)*l.r);c.lineTo(Math.cos(l.a)*W*1.6,Math.sin(l.a)*W*1.6);c.stroke()}c.restore()}
 function txt(s,x,y,font,fill,stroke,lw,rot,alpha){c.save();c.globalAlpha=alpha==null?1:alpha;c.translate(x,y);c.rotate(rot||0);c.font=font;c.textAlign='center';c.textBaseline='middle';
  if(stroke){c.lineJoin='round';c.lineWidth=lw*dpr;c.strokeStyle=stroke;c.strokeText(s,0,0)}c.fillStyle=fill;c.fillText(s,0,0);c.restore()}
 function sprite(img,x,y,sc,glow,gcol,d,dcol){const s=S*sc;c.save();if(glow>0){c.shadowColor=gcol;c.shadowBlur=glow*dpr}
  const src=(d>0||dcol)?shade(img,d,dcol):img;c.drawImage(src,x-s/2,y-s/2,s,s);if(glow>0)c.drawImage(src,x-s/2,y-s/2,s,s);c.restore()}
 const T0=performance.now(),TC=.25,TI=2.45,TR=2.62,TE=4.75,TEND=5.1;let fired={},raf=0;
 const once=(k,f)=>{if(!fired[k]){fired[k]=1;try{f()}catch(e){}}};
 function frame(now){const t=(now-T0)/1000;
  if(t>=TEND){cv.remove();return}
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
  if(t<TI){ /* charge */
   const p=evaEase((t-TC)/(TI-TC)),g=c.createRadialGradient(cx,cy,0,cx,cy,H*.7);g.addColorStop(0,`rgba(${60+90*p|0},20,${110-40*p|0},1)`);g.addColorStop(1,'#050307');c.fillStyle=g;c.fillRect(0,0,W,H);
   lines(.12+.35*p,t*.15,p>.6?'#d9c2ff':'#fff');
   const a=(4+26*p)*dpr,sx=(rnd()-.5)*2*a*(t>TC?1:0),sy=(rnd()-.5)*2*a*(t>TC?1:0);
   sprite(A[0],cx+sx,cy+sy,1+.05*p,20+70*p,`rgba(${150+100*p|0},${90-60*p|0},255,1)`,.15+.8*p);
   [[.27,.22,-.14],[.73,.35,.14],[.26,.68,-.1],[.72,.78,.12]].forEach(([x,y,r],j)=>{if(p>j*.2){const k=evaEase((p-j*.2)/.2);txt('ゴゴゴ',W*x+(rnd()-.5)*6*dpr,H*y+(rnd()-.5)*6*dpr,fJP(46+6*Math.sin(t*18+j)),'#d7c4ff','#1a0730',8,r,k)}});
   if(t<.25)c.fillStyle=`rgba(0,0,0,${1-t/.25})`,c.fillRect(0,0,W,H);
   once('r',()=>snd('riser'));if(t>1.15)once('r2',()=>snd('riser'));
  }else if(t<TR){ /* impact */
   once('b',()=>{snd('boom');snd('hit');try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}});
   c.fillStyle='#fff';c.fillRect(0,0,W,H);lines(.9,0,'#000');
   sprite(A[1],cx,cy,1.08,0,'',1,'#000');
   txt('ドン!!',W/2,H*.83,fJP(96),'#000','#fff',10,-.1);
  }else{ /* révélation */
   const lt=t-TR,k=evaBack(lt/.35),pulse=1+.25*Math.sin(lt*7);
   const g=c.createRadialGradient(cx,cy,0,cx,cy,H*.75);g.addColorStop(0,'#3b2606');g.addColorStop(.5,'#160c1f');g.addColorStop(1,'#030205');c.fillStyle=g;c.fillRect(0,0,W,H);
   c.save();c.translate(cx,cy);c.rotate(lt*.35);c.globalAlpha=.22;c.fillStyle='#f5c451';for(let i=0;i<14;i++){c.rotate(Math.PI*2/14);c.beginPath();c.moveTo(0,0);c.lineTo(W*1.5,-W*.11);c.lineTo(W*1.5,W*.11);c.closePath();c.fill()}c.restore();
   lines(.55*(1-evaEase(lt/.9)),0,'#fff');
   sprite(A[1],cx,cy+Math.sin(lt*2.5)*6*dpr,.62+.4*k,45*pulse,'rgba(245,196,81,1)',0);
   c.save();c.globalCompositeOperation='lighter';for(const s of SP){const y=(s.y-s.v*lt+H)%H,x=s.x+Math.sin(lt*2+s.p)*12*dpr;c.fillStyle=`rgba(255,${200+40*Math.sin(s.p)|0},120,.85)`;c.beginPath();c.arc(x,y,s.r,0,7);c.fill()}c.restore();
   if(lt>.18){const a=evaEase((lt-.18)/.2),sc=1+.35*(1-evaEase((lt-.18)/.25));c.save();c.translate(W/2,H*.8);c.scale(sc,sc);txt('ÉVOLUTION !',0,0,fUI(52),'#f5c451','#1a0a00',10,0,a);c.restore()}
   if(name&&lt>.45)txt(name.toUpperCase(),W/2,H*.8+58*dpr,fUI(26),'#fff','#000',6,0,evaEase((lt-.45)/.3));
   if(lt<.08){c.fillStyle=`rgba(255,255,255,${1-lt/.08})`;c.fillRect(0,0,W,H)}
   once('l',()=>snd('levelup'));if(lt>.3)once('tr',()=>snd('trophy'));
   if(t>TE){c.fillStyle=`rgba(0,0,0,0)`;cv.style.opacity=String(Math.max(0,1-(t-TE)/(TEND-TE)))}
  }
  raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame);
 try{mtr('evolution_anime',{to})}catch(e){}
}
if(typeof runEvo==='function'){const _r=runEvo;runEvo=function(from,to){const r=_r.apply(this,arguments);if(evaOn())evaPlay(from,to);else try{snd('evolve')}catch(e){}return r}}
