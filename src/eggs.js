/* 26 déc. : « Choisis ton œuf » (fin du quiz Gymonsters).
   Les 3 créatures proposées sont cachées dans 3 œufs (feu, glace, ombre, foudre selon la lignée).
   On touche un œuf : il tremble, se fissure, éclot, la forme 1 apparaît. On garde, ou on regarde un autre œuf.
   Toucher l'écran pendant l'animation passe directement à l'éclosion. */
const EGGEL={gorille:'feu',taureau:'feu',kangourou:'feu',requin:'glace',aigle:'glace',paresseux:'glace',loup:'ombre',panthere:'ombre',serpent:'ombre',araignee:'ombre',chimpanze:'foudre',lapin:'foudre'};
const EGGCOL={feu:'255,120,40',glace:'120,200,255',ombre:'170,110,255',foudre:'255,215,80'};
function eggOf(k){return EGGEL[k]||'ombre'}
function eggImg(src){return new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src})}
async function eggHatch(k){
 document.getElementById('egg')?.remove();
 const el=document.createElement('div');el.id='egg';el.setAttribute('role','dialog');el.setAttribute('aria-label','Éclosion de ta créature');
 el.innerHTML=`<canvas></canvas><div class="eggp"></div>`;document.body.appendChild(el);
 const [E,C]=await Promise.all([eggImg('oeufs/'+eggOf(k)+'.webp'),eggImg('creatures/'+k+'0.png')]);
 const cv=el.querySelector('canvas'),dpr=Math.min(2,devicePixelRatio||1),W=Math.round(innerWidth*dpr),H=Math.round(innerHeight*dpr);cv.width=W;cv.height=H;
 const c=cv.getContext('2d'),col=EGGCOL[eggOf(k)],cx=W/2,cy=H*.42,eh=Math.min(H*.36,W*.62),ew=E?eh*E.width/E.height:eh*.75,cs=Math.min(W*.72,H*.4);
 const reduce=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
 let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 /* fissures : 3 vagues, chacune un trait en zigzag qui part d'un point de la coquille */
 const CR=[0,1,2].map(i=>{const pts=[];let x=(i-1)*ew*.16+(rnd()-.5)*ew*.08,y=-eh*(.3-.12*i);for(let j=0;j<6;j++){pts.push([x,y]);x+=(rnd()-.5)*ew*.2;x=Math.max(-ew*.3,Math.min(ew*.3,x));y+=eh*(.05+.04*rnd())}return pts});
 const SP=Array.from({length:60},()=>({a:rnd()*6.28,v:(.4+rnd()*1.1)*Math.min(W,H),r:(1.2+rnd()*2.4)*dpr}));
 const T0=performance.now(),TH=reduce?.4:1.85;let skip=false,done=false,fired={};
 const once=(n,f)=>{if(!fired[n]){fired[n]=1;try{f()}catch(e){}}};
 cv.addEventListener('pointerdown',()=>{skip=true},{passive:true});
 function bg(glow){const g=c.createRadialGradient(cx,cy,0,cx,cy,H*.7);g.addColorStop(0,`rgba(${col},${.12+.3*glow})`);g.addColorStop(.55,'#120b1c');g.addColorStop(1,'#050308');c.fillStyle=g;c.fillRect(0,0,W,H)}
 function drawEgg(rot,dy,glow,clip){if(!E)return;c.save();c.translate(cx,cy+dy);c.rotate(rot);c.shadowColor=`rgba(${col},1)`;c.shadowBlur=(18+50*glow)*dpr;
  if(clip){c.beginPath();clip===1?c.rect(-ew,-eh,ew*2,eh*1.02):c.rect(-ew,eh*.02,ew*2,eh);c.clip()}c.drawImage(E,-ew/2,-eh/2,ew,eh);c.restore()}
 function cracks(n,rot,glow){c.save();c.translate(cx,cy);c.rotate(rot);c.lineJoin='round';c.lineCap='round';
  for(let i=0;i<n;i++){const P=CR[i];c.strokeStyle=`rgba(255,250,230,${.75+.25*glow})`;c.shadowColor=`rgba(${col},1)`;c.shadowBlur=14*dpr;c.lineWidth=3.2*dpr;c.beginPath();P.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}c.restore()}
 function panel(){if(done)return;done=true;const p=el.querySelector('.eggp');const nm=(typeof gLine==='function'?gLine(k)[0]:'')||'',an=(GANI[k]||{}).n||'',tg=(GANI[k]||{}).t||'';
  p.innerHTML=`<b class="eggn">${esc(nm)}</b><span class="egga">${esc(an)}</span><p>${esc(tg)}</p>
  <button class="btn gold full" data-gz="eggok" data-k="${k}">C’est ma créature !</button><button class="btn ghost full" style="margin-top:8px" data-gz="eggno">Voir un autre œuf</button>`;p.classList.add('on');
  try{mtr('oeuf_eclos',{k})}catch(e){}}
 function frame(now){if(!document.getElementById('egg'))return;let t=(now-T0)/1000;if(skip&&t<TH){skip=false;fired={w1:1,w2:1,w3:1};T0x=now-TH*1000}
  if(typeof T0x!=='undefined')t=(now-T0x)/1000;
  c.setTransform(1,0,0,1,0,0);
  if(t<TH){const p=t/TH,glow=p*p;bg(glow);
   let rot=0;[[.42,'w1'],[.95,'w2'],[1.45,'w3']].forEach(([s,n],i)=>{if(t>=s){once(n,()=>{snd('hit');try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}});const d=t-s;if(d<.35)rot=Math.sin(d*42)*(.09+.03*i)*(1-d/.35)}});
   const n=t>1.45?3:t>.95?2:t>.42?1:0,s=evaEase(t/.3);c.globalAlpha=s;drawEgg(rot,Math.sin(t*3)*4*dpr,glow,0);cracks(n,rot,glow);c.globalAlpha=1;
  }else{const lt=t-TH,k2=evaBack(lt/.45);bg(1-evaEase(lt/1.2)*.6);
   once('pop',()=>{snd('levelup');setTimeout(()=>snd('trophy'),250)});
   c.save();c.translate(cx,cy);c.rotate(lt*.4);c.globalAlpha=.18*(1-evaEase(lt/2));c.fillStyle=`rgb(${col})`;for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(0,0);c.lineTo(W*1.4,-W*.1);c.lineTo(W*1.4,W*.1);c.closePath();c.fill()}c.restore();
   const fl=evaEase(lt/.7);if(fl<1){c.globalAlpha=1-fl;drawEgg(-.5*fl,-eh*.9*fl,1,1);drawEgg(.35*fl,eh*.5*fl,1,2);c.globalAlpha=1}
   if(C){const s=cs*(.4+.6*k2);c.save();c.shadowColor=`rgba(${col},.9)`;c.shadowBlur=30*dpr;c.drawImage(C,cx-s/2,cy-s/2+Math.sin(lt*2.4)*5*dpr,s,s);c.restore()}
   c.save();c.globalCompositeOperation='lighter';for(const sp of SP){const d=sp.v*evaEase(lt/1.4),a=1-evaEase(lt/1.6);if(a<=0)continue;c.fillStyle=`rgba(${col},${a})`;c.beginPath();c.arc(cx+Math.cos(sp.a)*d,cy+Math.sin(sp.a)*d,sp.r,0,7);c.fill()}c.restore();
   if(lt<.1){c.fillStyle=`rgba(255,255,255,${1-lt/.1})`;c.fillRect(0,0,W,H)}
   if(lt>.55)panel()}
  requestAnimationFrame(frame)}
 let T0x;requestAnimationFrame(frame);
}
(()=>{const st=document.createElement('style');st.textContent=`#egg{position:fixed;inset:0;z-index:99350;background:#050308}#egg canvas{position:absolute;inset:0;width:100%;height:100%}
#egg .eggp{position:absolute;left:0;right:0;bottom:0;padding:18px 20px calc(22px + env(safe-area-inset-bottom,0px));text-align:center;opacity:0;transform:translateY(20px);transition:opacity .35s,transform .35s;pointer-events:none}
#egg .eggp.on{opacity:1;transform:none;pointer-events:auto}#egg .eggn{display:block;font:900 30px/1.1 Oswald,Inter,sans-serif;color:#f5c451;letter-spacing:.02em}#egg .egga{display:block;font-size:13px;opacity:.75;margin-top:2px}#egg .eggp p{margin:8px auto 14px;max-width:420px;font-size:15px;opacity:.9}
#qz .qzc img.qzegg{object-fit:contain;filter:drop-shadow(0 0 10px rgba(255,255,255,.12))}`;document.head.appendChild(st)})();
