/* ---------- 25 déc. : Carte de Dompteur (Gymonsters) ----------
   Une image 1080 × 1920 à partager en story : la créature dans son dojo, le niveau, la ligue, la série,
   les 5 stats, les 3 meilleurs trophées, et un QR code qui ouvre Gymonsters avec le code d'invitation du joueur.
   Scanner le QR = rejoindre l'appli et démarrer un duel ami avec lui. Aucune donnée corporelle sur la carte.
   Le lien changera de domaine après l'achat du nom de domaine : il suffit de modifier CARTE_URL. */
const CARTE_URL='https://theolish.github.io/wolfpack-app/gym.html';
const carteLink=code=>CARTE_URL+'?invite='+encodeURIComponent(code)+'&src=carte';
const CSTAT_TXT={FOR:'force',CAR:'cardio','RÉG':'régularité',TEC:'technique',MEN:'mental',KB:'kettlebell'};
function cImg(src){return new Promise(res=>{if(!src)return res(null);const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src})}
function cRound(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const cSpaced=(s,n)=>String(s).split('').join('\u200A'.repeat(n||1));
function cCover(c,im,x,y,w,h,fy){const r=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*r,ih=im.naturalHeight*r;c.drawImage(im,x+(w-iw)/2,y+(h-ih)*(fy==null?.5:fy),iw,ih)}
function carteData(){const d={name:'Dompteur',lvl:1,crea:'loup',form:'',fam:'',img:'',tier:'',run:0,stats:[],tro:[],code:''};
 try{d.name=String(ME_N||'Dompteur')}catch(e){}
 try{d.lvl=lvlAt(xpCalc().all)}catch(e){}
 try{d.crea=(GCFG&&GCFG.crea)||'loup'}catch(e){}
 try{d.form=CREA[S.st.lvl]||''}catch(e){}
 try{d.fam=APP==='gym'?((GANI[d.crea]||{}).n||''):APP==='fre'?'Le Taureau':APP==='oli'?'Le Loup':''}catch(e){}
 try{d.img=SPR_IMG[S.st.lvl]||''}catch(e){}
 try{d.tier=LGT[lgTier(lgObj())]||''}catch(e){}
 try{d.run=grStreaks().run|0}catch(e){}
 try{d.stats=charStats().slice(0,6).map(s=>[s[0],s[1]])}catch(e){}
 try{d.tro=TRO.map(t=>({m:TRIMG[t.id],lv:trLvOf(t),sec:t.sec})).filter(t=>t.m&&t.lv>0).sort((a,b)=>b.lv-a.lv).slice(0,3)}catch(e){}
 try{d.code=APP==='gym'?((window.__FR&&window.__FR.code)||''):''}catch(e){}
 return d}
async function carteCanvas(){const d=carteData(),W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 try{await Promise.all(["400 40px 'Dela Gothic One'","700 30px Oswald","500 30px Oswald","700 30px Inter","500 20px Inter"].map(f=>document.fonts.load(f)))}catch(e){}
 const GOLD='#f5c451',INK='#f6efe2';
 const [bg,logo,mon,...tros]=await Promise.all([cImg((APP!=='gym'&&typeof DJ!=='undefined'&&DJ.img)||'dojo-'+d.crea+'.jpg'),cImg('logo-day.webp'),cImg(d.img),...d.tro.map(t=>cImg(trSrc(t.m,t.lv)))]);
 /* fond : le dojo assombri */
 c.fillStyle='#07060a';c.fillRect(0,0,W,H);if(bg){c.globalAlpha=.28;cCover(c,bg,0,0,W,H);c.globalAlpha=1}
 const vg=c.createRadialGradient(W/2,H/2,200,W/2,H/2,1200);vg.addColorStop(0,'rgba(7,6,10,.2)');vg.addColorStop(1,'rgba(7,6,10,.92)');c.fillStyle=vg;c.fillRect(0,0,W,H);
 if(logo){const lh=120,lw=lh*logo.naturalWidth/logo.naturalHeight;c.drawImage(logo,(W-lw)/2,62,lw,lh)}
 c.textAlign='center';c.fillStyle=GOLD;c.font="500 30px Oswald, Inter, sans-serif";c.fillText(cSpaced('CARTE DE DOMPTEUR',2),W/2,222);
 /* la carte : cadre or */
 const X=90,Y=255,CW=900,CH=1390;c.save();c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=80;c.shadowOffsetY=30;
 const gg=c.createLinearGradient(X,Y,X+CW,Y+CH);[[0,'#fff3c4'],[.18,'#f5c451'],[.38,'#8a5a12'],[.55,'#f9dc85'],[.75,'#a87420'],[1,'#ffe9a8']].forEach(([o,col])=>gg.addColorStop(o,col));
 cRound(c,X,Y,CW,CH,44);c.fillStyle=gg;c.fill();c.restore();
 const IX=X+14,IY=Y+14,IW=CW-28,IH=CH-28;c.save();cRound(c,IX,IY,IW,IH,32);c.clip();c.fillStyle='#100c08';c.fillRect(IX,IY,IW,IH);
 const AH=640;if(bg){c.save();c.beginPath();c.rect(IX,IY,IW,AH);c.clip();cCover(c,bg,IX,IY,IW,AH,.62);c.restore()}
 const fd=c.createLinearGradient(0,IY,0,IY+AH);fd.addColorStop(0,'rgba(16,12,8,.15)');fd.addColorStop(.45,'rgba(16,12,8,0)');fd.addColorStop(.85,'rgba(16,12,8,.85)');fd.addColorStop(1,'#100c08');c.fillStyle=fd;c.fillRect(IX,IY,IW,AH);
 if(mon){const mw=570,mh=mw*mon.naturalHeight/mon.naturalWidth;c.save();c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=30;c.shadowOffsetY=20;c.drawImage(mon,(W-mw)/2,IY+80,mw,Math.min(mh,540));c.restore()}
 /* niveau en haut à gauche */
 c.textAlign='center';c.fillStyle=GOLD;c.font="400 130px 'Dela Gothic One', sans-serif";c.save();c.shadowColor='#000';c.shadowOffsetY=4;c.fillText(String(d.lvl),IX+117,IY+150);c.restore();
 c.fillStyle=INK;c.font="700 30px Oswald, sans-serif";c.fillText(cSpaced('NIVEAU'),IX+117,IY+192);
 c.fillStyle='rgba(245,196,81,.6)';c.fillRect(IX+72,IY+206,90,3);
 c.fillStyle='#9fd3ff';c.font="500 24px Oswald, sans-serif";c.fillText(cSpaced(String(d.fam).replace(/^(Le|La|L’|L')\s*/i,'').toUpperCase()),IX+117,IY+240);
 /* ligue et série en haut à droite */
 const pill=(txt,y,col,tc)=>{c.font="700 26px Oswald, sans-serif";const w=c.measureText(txt).width+44,x=IX+IW-24-w;cRound(c,x,y,w,50,25);c.fillStyle='rgba(0,0,0,.6)';c.fill();c.lineWidth=2;c.strokeStyle=col;c.stroke();c.fillStyle=tc;c.textAlign='left';c.fillText(txt,x+22,y+35);c.textAlign='center'};
 if(d.tier)pill('LIGUE '+d.tier.toUpperCase(),IY+26,GOLD,INK);
 if(d.run>0)pill('🔥 '+d.run+' SEMAINE'+(d.run>1?'S':''),IY+88,'#ff7a3d','#ffb27a');
 /* nom et forme */
 c.fillStyle=INK;let fs=96;c.font=`400 ${fs}px 'Dela Gothic One', sans-serif`;const nm=d.name.toUpperCase();while(c.measureText(nm).width>IW-80&&fs>48){fs-=6;c.font=`400 ${fs}px 'Dela Gothic One', sans-serif`}
 c.save();c.shadowColor='#000';c.shadowOffsetY=5;c.fillText(nm,W/2,IY+700);c.restore();
 c.fillStyle=GOLD;c.font="500 32px Oswald, sans-serif";c.fillText(cSpaced([d.form,d.fam].filter(Boolean).join(' · ').toUpperCase()),W/2,IY+750);
 /* stats : 3 par ligne */
 const SX=IX+32,SW=(IW-64-44)/3,SH=86;d.stats.forEach(([k,v],i)=>{const x=SX+(i%3)*(SW+22),y=IY+782+Math.floor(i/3)*(SH+14);
  cRound(c,x,y,SW,SH,18);c.fillStyle='rgba(255,255,255,.05)';c.fill();c.lineWidth=1.5;c.strokeStyle='rgba(245,196,81,.35)';c.stroke();
  c.textAlign='left';c.fillStyle='#fff';c.font="400 50px 'Dela Gothic One', sans-serif";c.fillText(String(v),x+18,y+62);
  c.fillStyle=GOLD;c.font="700 28px Oswald, sans-serif";c.fillText(k,x+128,y+44);c.fillStyle='#b9ad97';c.font="500 18px Inter, sans-serif";c.fillText(CSTAT_TXT[k]||'',x+128,y+68);c.textAlign='center'});
 /* trophées */
 const TY=IY+992;c.strokeStyle='rgba(245,196,81,.35)';c.lineWidth=2;c.beginPath();c.moveTo(IX+46,TY);c.lineTo(IX+IW-46,TY);c.moveTo(IX+46,TY+160);c.lineTo(IX+IW-46,TY+160);c.stroke();
 const tg=c.createLinearGradient(0,TY,0,TY+160);tg.addColorStop(0,'rgba(245,196,81,.07)');tg.addColorStop(1,'rgba(245,196,81,0)');c.fillStyle=tg;c.fillRect(IX+46,TY,IW-92,160);
 const ti=tros.filter(Boolean);if(ti.length){ti.forEach((im,i)=>{const h=136,w=h*im.naturalWidth/im.naturalHeight,cx=IX+IW*(i+1)/(ti.length+1);c.save();c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=10;c.shadowOffsetY=6;c.drawImage(im,cx-w/2,TY+12,w,h);c.restore()})}
 else{c.fillStyle='#b9ad97';c.font="500 30px Oswald, sans-serif";c.fillText(cSpaced('PREMIERS TROPHÉES EN ROUTE'),W/2,TY+92)}
 /* QR code dans un torii */
 const QY=IY+1168,qx=IX+150;c.fillStyle='#c8402f';c.save();c.translate(qx,QY);c.scale(.85,.85);
 c.beginPath();c.moveTo(6,18);c.quadraticCurveTo(100,2,194,18);c.lineTo(190,32);c.quadraticCurveTo(100,20,10,32);c.closePath();c.fill();c.fillRect(20,36,160,10);c.fillRect(28,28,12,152);c.fillRect(160,28,12,152);c.restore();
 const link=d.code?carteLink(d.code):CARTE_URL+'?src=carte';let qs=0;
 try{const q=qrcode(0,'M');q.addData(link);q.make();const n=q.getModuleCount(),box=112,m=box/(n+2);c.fillStyle='#fff';cRound(c,qx+29,QY+31,box,box,8);c.fill();c.fillStyle='#000';
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))c.fillRect(qx+29+m*(k+1),QY+31+m*(r+1),Math.ceil(m),Math.ceil(m));qs=1}catch(e){}
 c.textAlign='left';c.fillStyle=GOLD;c.font="400 46px 'Dela Gothic One', sans-serif";c.fillText(d.code?cSpaced(d.code,2):'GYMONSTERS',qx+200,QY+62);
 c.fillStyle='#e8dcc5';c.font="500 25px Inter, sans-serif";if(d.code){c.fillText('Scanne pour me défier',qx+200,QY+104);c.fillText('en duel ⚔️',qx+200,QY+138)}else{c.fillText('Scanne pour entrer',qx+200,QY+104);c.fillText('dans le jeu ⚔️',qx+200,QY+138)}c.textAlign='center';
 /* reflet holographique */
 const ho=c.createLinearGradient(IX,IY,IX+IW,IY+IH);[[.30,'rgba(255,255,255,0)'],[.42,'rgba(255,255,255,.12)'],[.47,'rgba(150,220,255,.10)'],[.52,'rgba(255,180,240,.08)'],[.64,'rgba(255,255,255,0)']].forEach(([o,col])=>ho.addColorStop(o,col));
 c.globalCompositeOperation='screen';c.fillStyle=ho;c.fillRect(IX,IY,IW,IH);c.globalCompositeOperation='source-over';c.restore();
 c.fillStyle='#cdbf9f';c.font="500 30px Oswald, sans-serif";c.fillText(cSpaced('TÉLÉCHARGE GYMONSTERS · DRESSE TON MONSTRE'),W/2,H-120);
 return {cv,qr:qs,link}}
function cBlob(cv){return new Promise(r=>cv.toBlob(r,'image/png'))}
async function carteShare(cv){const blob=await cBlob(cv);if(!blob){toast('Impossible de préparer la carte.');return}
 try{mtr('carte_partage')}catch(e){}
 /* appli mobile : fichier temporaire + feuille de partage du téléphone */
 try{const P=window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins;if(P&&P.Filesystem&&P.Share){
  const b64=cv.toDataURL('image/png').split(',')[1];const w=await P.Filesystem.writeFile({path:'carte-gymonsters.png',data:b64,directory:'CACHE'});
  await P.Share.share({title:'Gymonsters',text:'Viens me défier sur Gymonsters !',files:[w.uri]});return}}catch(e){if(e&&/cancel/i.test(String(e.message||e)))return}
 const file=new File([blob],'carte-gymonsters.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'Gymonsters',text:'Viens me défier sur Gymonsters !'});return}catch(e){if(e&&e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='carte-gymonsters.png';document.body.appendChild(a);a.click();a.remove();toast('Carte enregistrée : partage-la en story !')}
let CARTE_CV=null;
async function carteOpen(){document.getElementById('hw')?.remove();const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Ma carte de dompteur');
 el.innerHTML=`<div class="hwbox" style="text-align:center"><h2>🪪 Ma carte de dompteur</h2><p class="sm mut" style="margin:0 0 10px">${APP==='gym'?'Partage-la en story : qui scanne le QR code arrive sur Gymonsters et te défie en duel.':'Partage-la en story : qui scanne le QR code découvre Gymonsters.'}</p><div id="cprev" class="sm mut" style="min-height:240px;display:flex;align-items:center;justify-content:center">Préparation de ta carte…</div>
 <button class="btn gold full" data-act="cshare" disabled>Partager ma carte</button><button class="btn ghost full" style="margin-top:8px" data-act="hwclose">Fermer</button></div>`;
 document.body.appendChild(el);try{mtr('carte_vue')}catch(e){}
 if(APP==='gym'&&window.__FR&&!window.__FR.code&&window.__frLoad){try{window.__frLoad()}catch(e){}for(let i=0;i<15&&!window.__FR.code;i++)await new Promise(r=>setTimeout(r,200))}
 try{const r=await carteCanvas();CARTE_CV=r.cv;const box=document.getElementById('cprev');if(!box)return;r.cv.style.cssText='width:100%;max-width:280px;height:auto;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6)';box.innerHTML='';box.appendChild(r.cv);
  const b=el.querySelector('[data-act=cshare]');if(b)b.disabled=false}catch(e){const box=document.getElementById('cprev');if(box)box.textContent='Impossible de préparer la carte pour l’instant.';try{elLog('Carte : '+((e&&e.message)||e),'carte','js')}catch(_){}}}
document.addEventListener('click',async ev=>{const t=ev.target;if(!t.closest)return;
 if(t.closest('[data-act=carteopen]')){ev.preventDefault();ev.stopPropagation();document.getElementById('rgm')?.remove();carteOpen();return}
 const b=t.closest('[data-act=cshare]');if(b){ev.stopPropagation();if(!CARTE_CV)return;b.disabled=true;try{await carteShare(CARTE_CV)}finally{b.disabled=false}}},true);
{
 if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-act=carteopen]'))a.insertAdjacentHTML('beforebegin','<button class="rgmi" data-act="carteopen"><span>🪪</span><div>Ma carte de dompteur<small>À partager : on scanne et on te défie</small></div></button>')}catch(e){}}}
 if(typeof frInvite==='function'){const _f=frInvite;frInvite=function(){const h=_f.apply(this,arguments);if(!h)return h;return h.replace(/<\/div>$/,'<button class="btn ghost full" style="margin-top:10px" data-act="carteopen">🪪 Ma carte de dompteur (QR code)</button></div>')}}
}
