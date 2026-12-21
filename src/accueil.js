/* ---------- écran d'accueil (première ouverture seulement) ---------- */
(function(){const ACCK='accueil_'+APP,force=new URLSearchParams(location.search).get('accueil')==='1';
 let seen=0;try{seen=localStorage.getItem(ACCK)}catch(e){}
 if((seen||new URLSearchParams(location.search).get('nezumi')||window.OB_HOLD)&&!force)return;
 const st=document.createElement('style');st.textContent="#acc #sc{position:fixed;inset:0;width:100%;height:100%;display:block}\n#acc #ui{position:fixed;inset:0;display:flex;flex-direction:column;pointer-events:none;padding:calc(env(safe-area-inset-top,0px) + 22px) 18px calc(env(safe-area-inset-bottom,0px) + 34px)}\n#acc .brand{text-align:center;opacity:0;animation:accup .9s .2s ease-out forwards}\n#acc .brand small{display:block;font:800 11px/1 Inter;letter-spacing:.32em;color:rgba(246,239,226,.72);text-transform:uppercase}\n#acc .brand h1{text-transform:none;font:400 clamp(30px,9vw,44px)/1.05 'Dela Gothic One',sans-serif;margin-top:8px;letter-spacing:.01em;text-shadow:0 2px 0 rgba(0,0,0,.35),0 8px 28px rgba(0,0,0,.45)}\n#acc .brand h1 b{font-weight:400;color:var(--acc)}\n#acc .sp{flex:1}\n#acc .dlg{pointer-events:auto;position:relative;width:min(100%,440px);margin:0 auto;background:linear-gradient(180deg,rgba(34,26,18,.94),rgba(20,15,10,.96));border:2px solid var(--gold);border-radius:16px;padding:20px 18px 16px;box-shadow:0 14px 40px rgba(0,0,0,.55);opacity:0;animation:accup .8s 1s ease-out forwards}\n#acc .dlg .nm{position:absolute;top:-12px;left:18px;background:var(--gold);color:#1a1208;font:900 10px/1 Inter;letter-spacing:.14em;padding:5px 8px;border-radius:6px}\n#acc .dlg p{font:500 16px/1.45 Inter;color:#f6efe2}\n#acc .dlg p b{color:var(--gold2);font-weight:700}\n#acc .goals{display:flex;gap:8px;margin:14px 0 14px}\n#acc .goals div{flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(201,162,74,.35);border-radius:10px;padding:8px 6px;text-align:center;font:700 11px/1.25 Inter;color:#e9dcc3;opacity:0;transform:translateY(6px);transition:.5s}\n#acc .goals div i{display:block;font-style:normal;font-size:18px;margin-bottom:3px}\n#acc .goals.on div{opacity:1;transform:none}\n#acc .goals.on div:nth-child(2){transition-delay:.12s}\n#acc .goals.on div:nth-child(3){transition-delay:.24s}\n#acc .enter{display:block;width:100%;border:0;border-radius:12px;background:var(--gold2);color:#1a1208;font:900 17px/1 Inter;letter-spacing:.14em;padding:16px;cursor:pointer;box-shadow:0 4px 0 #9b7424,0 10px 24px rgba(245,196,81,.25);transition:transform .12s,box-shadow .12s;opacity:.35}\n#acc .enter.on{opacity:1;animation:accpulse 2.4s 1s ease-in-out infinite}\n#acc .enter:active{transform:translateY(3px);box-shadow:0 1px 0 #9b7424}\n#acc .skip{display:block;margin:10px auto 0;background:none;border:0;color:#b9a888;font:600 12px Inter;cursor:pointer}\n@keyframes accup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n@keyframes accpulse{0%,100%{box-shadow:0 4px 0 #9b7424,0 10px 24px rgba(245,196,81,.22)}50%{box-shadow:0 4px 0 #9b7424,0 10px 34px rgba(245,196,81,.5)}}\n#acc{position:fixed;inset:0;z-index:99990;background:#0d0b14;color:#f6efe2;font-family:Inter,system-ui,sans-serif;transition:opacity .6s;--acc:#2f7bff;--gold:#c9a24a;--gold2:#f5c451}#acc.off{opacity:0;pointer-events:none}#acc *{box-sizing:border-box;margin:0;padding:0}";document.head.appendChild(st);
 const ROOT=document.createElement('div');ROOT.id='acc';ROOT.setAttribute('role','dialog');ROOT.setAttribute('aria-label','Accueil');ROOT.innerHTML='<canvas id="sc"></canvas>\n<div id="ui">\n  <div class="brand"><small id="sub">Oli · Wolfpack</small><h1 id="ttl">Le dojo<br>t\'attend</h1></div>\n  <div class="sp"></div>\n  <div class="dlg">\n    <span class="nm">MAÎTRE NEZUMI</span>\n    <p id="txt"></p>\n    <div class="goals" id="goals"><div><i>🏋️</i>Séances</div><div><i>🎯</i>Quêtes du jour</div><div><i>⚔️</i>Duel de la semaine</div></div>\n    <button class="enter" id="enter">ENTRER</button>\n  </div>\n</div>\n';
 (document.body||document.documentElement).appendChild(ROOT);let STOP=0;


const CFG=({
 oli:{acc:'#2f7bff',sub:'Oli · Wolfpack',name:'Oli',opp:'Fré',to:'./oli.html',petal:'#e9eef8'},
 fre:{acc:'#ff3d9a',sub:'Fré · Glute Club',name:'Fré',opp:'Oli',to:'./',petal:'#ffc3dc'},
 dar:{acc:'#22a866',sub:'Darli · Gymonsters',name:'Darli',opp:'Oli',to:'./darli.html',petal:'#d6f2c2'},
 gym:{acc:'#a68bff',sub:'Gymonsters',name:'',opp:'',to:'./gym.html',petal:'#ffd6e6'}})[APP]||{};
ROOT.style.setProperty('--acc',CFG.acc);
ROOT.querySelector('#'+'sub').textContent=CFG.sub;
const MSG=APP==='gym'
 ?`Bienvenue. Entraîne-toi, fais grandir ta créature et <b>gagne ton duel de la semaine</b>.`
 :`Bienvenue, ${CFG.name}. Entraîne-toi, fais grandir ta créature et <b>bats ${CFG.opp} au duel</b>.`;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --- texte tapé à la machine, comme les bulles de Nezumi --- */
(function(){const el=ROOT.querySelector('#'+'txt'),btn=ROOT.querySelector('#'+'enter');
 el.innerHTML=MSG;el.style.minHeight=el.offsetHeight+'px';el.innerHTML='';const plain=MSG.replace(/<[^>]+>/g,'');let i=0;
 const done=()=>{if(!el.isConnected)return;el.innerHTML=MSG;const g=ROOT.querySelector('#'+'goals');if(g)g.classList.add('on');if(btn)btn.classList.add('on')};
 if(RM){done();return}
 setTimeout(function tick(){i+=2;if(i>=plain.length)return done();
  let n=0,out='';for(const part of MSG.split(/(<[^>]+>)/)){if(part.startsWith('<')){out+=part;continue}const take=Math.max(0,Math.min(part.length,i-n));out+=part.slice(0,take);n+=part.length}
  el.innerHTML=out+'<span style="opacity:.6">▍</span>';setTimeout(tick,28)},1500);
 el.parentElement.addEventListener('click',e=>{if(e.target!==btn)i=plain.length});
})();
ROOT.querySelector('#'+'enter').onclick=()=>{try{localStorage.setItem(ACCK,String(Date.now()))}catch(e){}ROOT.classList.add('off');setTimeout(()=>{STOP=1;removeEventListener('resize',resize);ROOT.remove()},650)};

/* ================= SCÈNE ================= */
const cv=ROOT.querySelector('#'+'sc'),cx=cv.getContext('2d');
let W,H,DPR,bg,FY,TB,t0=performance.now();
const rnd=(a,b)=>a+Math.random()*(b-a),ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};

/* vent : une base qui respire + des rafales régulières (robe, pétales et nuages suivent la même valeur) */
function wind(t){const g=Math.max(0,Math.sin(t*.45))**6;return .45+.25*Math.sin(t*.9)+.15*Math.sin(t*2.3+1)+.9*g}

function buildBg(){bg=document.createElement('canvas');bg.width=W*DPR;bg.height=H*DPR;const g=bg.getContext('2d');g.scale(DPR,DPR);
 const G0=Math.min(.95,Math.max(.5,FY/H)),sk=g.createLinearGradient(0,0,0,H),cs=(x)=>Math.min(.99,Math.max(.01,x));sk.addColorStop(0,'#141a3a');sk.addColorStop(cs(G0-.42),'#2c2a55');sk.addColorStop(cs(G0-.24),'#6a4466');sk.addColorStop(cs(G0-.13),'#d07a54');sk.addColorStop(cs(G0-.04),'#f2aa62');sk.addColorStop(1,'#f6c27a');
 g.fillStyle=sk;g.fillRect(0,0,W,H);
 // étoiles qui s'effacent vers l'horizon
 for(let i=0;i<70;i++){const y=rnd(0,FY*.45);g.globalAlpha=(1-y/(FY*.45))*rnd(.25,.8);g.fillStyle='#fff';g.fillRect(rnd(0,W),y,1.2,1.2)}g.globalAlpha=1;
 // soleil bas, façon estampe
 const G=FY/H,sx=W*.74,sy=H*(G-.2),sr=Math.min(W,H)*.13,sg=g.createRadialGradient(sx,sy,sr*.2,sx,sy,sr*3.2);sg.addColorStop(0,'rgba(255,214,150,.55)');sg.addColorStop(1,'rgba(255,170,100,0)');
 g.fillStyle=sg;g.fillRect(0,0,W,H);g.fillStyle='#ffd9a0';g.beginPath();g.arc(sx,sy,sr,0,7);g.fill();
 // montagnes à l'encre, 4 plans
 const cols=['#9a5a63','#6c3f57','#432a48','#251a33'],base=[G-.17,G-.12,G-.065,G-.01];
 cols.forEach((c,k)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);let y0=H*base[k];g.lineTo(0,y0);
  const seed=k*13.7;for(let x=0;x<=W;x+=4){const y=H*base[k]-(Math.sin(x*.006+seed)*.5+Math.sin(x*.017+seed*2)*.28+Math.sin(x*.041+seed)*.1+.4)*H*(.07+k*.012);g.lineTo(x,y)}
  g.lineTo(W,H);g.fill();
  const m=g.createLinearGradient(0,H*base[k]-H*.05,0,H*base[k]+H*.06);m.addColorStop(0,'rgba(246,194,122,0)');m.addColorStop(1,`rgba(246,194,122,${.22-k*.04})`);g.fillStyle=m;g.fillRect(0,H*base[k]-H*.05,W,H*.11)});
 // rocher de premier plan où se tient Nezumi
 const rx=W/2,ry=FY;g.fillStyle='#17111f';g.beginPath();g.moveTo(rx-W*.42,H);g.quadraticCurveTo(rx-W*.36,ry+8,rx-W*.12,ry);g.quadraticCurveTo(rx,ry-8,rx+W*.16,ry+2);g.quadraticCurveTo(rx+W*.38,ry+10,rx+W*.46,H);g.fill();
 g.fillStyle='#120d18';g.fillRect(0,ry+6,W,H);g.fillStyle='rgba(255,200,140,.12)';g.beginPath();g.moveTo(rx-W*.12,ry+1);g.quadraticCurveTo(rx,ry-7,rx+W*.16,ry+3);g.quadraticCurveTo(rx,ry+3,rx-W*.12,ry+1);g.fill();
 }

/* nuages doux qui dérivent */
const clouds=[];function initClouds(){clouds.length=0;for(let i=0;i<7;i++)clouds.push({x:rnd(-.2,1.1),y:rnd(.08,FY/H-.2),w:rnd(.35,.7),h:rnd(.025,.05),a:rnd(.18,.4),v:rnd(.004,.01)})}
function drawClouds(dt,w){for(const c of clouds){c.x+=c.v*dt*(.6+w*.5);if(c.x>1.3)c.x=-.6;
 const X=c.x*W,Y=c.y*H,cw=c.w*W,ch=c.h*H;const gr=cx.createRadialGradient(X,Y,0,X,Y,cw/2);
 const warm=c.y>FY/H*.45;gr.addColorStop(0,warm?`rgba(255,196,150,${c.a})`:`rgba(190,170,220,${c.a*.8})`);gr.addColorStop(1,'rgba(255,190,150,0)');
 cx.save();cx.translate(X,Y);cx.scale(1,ch/(cw/2));cx.translate(-X,-Y);cx.fillStyle=gr;cx.beginPath();cx.arc(X,Y,cw/2,0,7);cx.fill();cx.restore()}}

/* oiseaux : petites volées en V qui traversent contre le vent */
const flocks=[];let nextFlock=1.2;
function spawnFlock(){const n=Math.random()<.3?1:3+(Math.random()*4|0),near=n===1,s=near?rnd(10,14):rnd(4.5,7),y=rnd(TB+20,FY*.62),v=rnd(34,52)*(near?1.6:1),birds=[];
 for(let i=0;i<n;i++){const r=Math.ceil(i/2)*(i%2?1:-1);birds.push({dx:Math.abs(r)*s*3.2,dy:r*s*1.8,ph:rnd(0,6),f:rnd(7,9)})}
 flocks.push({x:W+60,y,s,v,birds,bob:rnd(0,6)})}
function drawBird(x,y,s,ph){const a=Math.sin(ph),lift=a*s*.7;cx.beginPath();cx.moveTo(x-s*1.6,y-lift);cx.quadraticCurveTo(x-s*.7,y-s*.35-lift*.5,x,y);cx.quadraticCurveTo(x+s*.7,y-s*.35-lift*.5,x+s*1.6,y-lift);cx.stroke()}
function drawFlocks(t,dt){nextFlock-=dt;if(nextFlock<=0){spawnFlock();nextFlock=rnd(5,10)}
 cx.strokeStyle='rgba(28,18,36,.85)';cx.lineCap='round';
 for(let k=flocks.length-1;k>=0;k--){const f=flocks[k];f.x-=f.v*dt;const by=Math.sin(t*1.3+f.bob)*f.s;cx.lineWidth=Math.max(1.2,f.s*.28);
  for(const b of f.birds){b.ph+=b.f*dt*(Math.sin(t*.6+b.dx)>.6?.25:1);drawBird(f.x+b.dx,f.y+b.dy+by,f.s,b.ph)}
  if(f.x<-300)flocks.splice(k,1)}}

/* pétales portés par le vent */
const petals=[];function initPetals(){petals.length=0;for(let i=0;i<16;i++)petals.push(newPetal(true))}
function newPetal(any){return{x:any?rnd(0,W):-20,y:rnd(.15,.9)*H,s:rnd(3,6),r:rnd(0,6),vr:rnd(-3,3),vy:rnd(6,18),ph:rnd(0,6)}}
function drawPetals(t,dt,w){cx.fillStyle=CFG.petal;for(const p of petals){p.x+=(18+w*90)*dt;p.y+=(p.vy+Math.sin(t*2+p.ph)*14)*dt;p.r+=p.vr*dt*(1+w);
 if(p.x>W+20||p.y>H+20)Object.assign(p,newPetal(false));
 cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.scale(1,.55+.45*Math.sin(t*3+p.ph));cx.globalAlpha=.85;cx.beginPath();cx.ellipse(0,0,p.s,p.s*.6,0,0,7);cx.fill();cx.restore()}cx.globalAlpha=1}

/* ===== Nezumi : la robe, la ceinture et la queue ondulent avec le vent, la tête et le bâton restent fixes ===== */
const nz=new Image();nz.src='nz-full.webp';let src=null,wcv,wctx,out,mask,NS=420;
nz.onload=()=>{NS=nz.naturalWidth;const c=document.createElement('canvas');c.width=c.height=NS;const g=c.getContext('2d');g.drawImage(nz,0,0);src=g.getImageData(0,0,NS,NS);
 wcv=document.createElement('canvas');wcv.width=wcv.height=NS;wctx=wcv.getContext('2d');out=wctx.createImageData(NS,NS);
 // masque de mouvement (calculé une seule fois)
 const k=NS/420;mask=new Float32Array(NS*NS);
 for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){const X=x/k,Y=y/k;
  let m=ss(205,305,Y)*(1-ss(342,366,Y))*ss(128,165,X);               // robe : 0 au torse, max à l'ourlet, 0 aux sandales ; bâton exclu
  const tail=ss(292,345,X)*ss(296,330,Y)*1.5;                           // queue : plus souple
  const sleeve=ss(260,300,X)*ss(190,235,Y)*(1-ss(262,290,Y))*.45;     // manche libre
  mask[y*NS+x]=Math.max(m,tail,sleeve)}};
function warpNz(t,w){const S=src.data,D=out.data,k=NS/420,A=4.2*k;D.set(S);
 for(let y=0;y<NS;y++){const row=y*NS;for(let x=0;x<NS;x++){const m=mask[row+x];if(m<.01)continue;
  const ph=y*.05/k-t*5.2+x*.018/k,dx=m*A*w*(Math.sin(ph)*.75+Math.sin(ph*1.9+1.3)*.25)+m*w*2.2*k,dy=m*A*.25*w*Math.sin(ph*1.3);
  const sx=Math.round(x-dx),sy=Math.round(y-dy),o=(row+x)*4;
  if(sx<0||sy<0||sx>=NS||sy>=NS){D[o+3]=0;continue}const s=(sy*NS+sx)*4;D[o]=S[s];D[o+1]=S[s+1];D[o+2]=S[s+2];D[o+3]=S[s+3]}}
 wctx.putImageData(out,0,0)}

function resize(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;FY=ROOT.querySelector('.dlg').getBoundingClientRect().top+4;TB=ROOT.querySelector('.brand').getBoundingClientRect().bottom;cv.width=W*DPR;cv.height=H*DPR;buildBg();initClouds();initPetals()}
addEventListener('resize',resize);resize();document.fonts&&document.fonts.ready.then(resize);

let last=performance.now(),frame=0;
function loop(now){const t=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;const w=RM?.4:wind(t);
 cx.setTransform(DPR,0,0,DPR,0,0);cx.drawImage(bg,0,0,W,H);
 drawClouds(RM?0:dt,w);if(!RM)drawFlocks(t,dt);
 if(src){if(!RM&&(frame++%2===0))warpNz(t,w);else if(RM&&frame++===0){wctx.drawImage(nz,0,0)}
  const size=Math.max(140,Math.min(W*.8,(FY-TB-8)/.93,360)),x=W/2-size*.52,y=FY-size*.93,br=RM?1:1+Math.sin(t*1.6)*.006;
  cx.save();cx.translate(x+size/2,y+size);cx.scale(br,br);cx.translate(-(x+size/2),-(y+size));
  cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(W/2,FY+2,size*.26,size*.035,0,0,7);cx.fill();
  cx.imageSmoothingQuality='high';cx.drawImage(wcv,x,y,size,size);cx.restore()}
 if(!RM)drawPetals(t,dt,w);
 if(!STOP)requestAnimationFrame(loop)}
requestAnimationFrame(loop);

})();
