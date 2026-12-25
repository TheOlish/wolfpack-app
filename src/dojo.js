/* ---------- dojo : décor de la créature + étagère à trophées ---------- */
const DJAV=(()=>{try{return localStorage.getItem('drl_avatar')||'paresseux'}catch(e){return 'paresseux'}})();
const DJ=APP==='gym'
 ?{img:'dojo-'+(GCFG.crea||'lapin')+'.jpg',mask:'mask-none.png',def:'#7c5cff',feet:14,w:52,pos:'50% 66%',
   rows:[[706,[662,690,718]],[760,[662,690,718]],[816,[664,692,720]],[868,[664,692,720]]],
   tree:[96,930,.8],gift:[150,962,.64],gar:[130,486,500,24],rugY:1040,kk:[[150,492,380],[548,492,380]],bust:[[88,11],[77,17],[90,22.5]]}
 :APP==='dar'
 ?{img:'dojo-'+DJAV+'.jpg',mask:'mask-none.png',def:'#22a866',feet:14,w:52,pos:'50% 66%',
   rows:[[706,[662,690,718]],[760,[662,690,718]],[816,[664,692,720]],[868,[664,692,720]]],
   tree:[96,930,.8],gift:[150,962,.64],gar:[130,486,500,24],rugY:1040,kk:[[150,492,380],[548,492,380]],bust:[[88,11],[77,17],[90,22.5]]}
 :APP==='fre'
 ?{img:'dojo-taureau.jpg',mask:'mask-taureau.png',def:'#ff3d9a',feet:13,w:50,pos:'50% 64%',
   rows:[[736,[550,582,614,646]],[780,[552,584,616,648]],[836,[556,588,620,652]]],
   tree:[96,930,.8],gift:[150,962,.64],gar:[168,592,560,26],rugY:1160,kk:[[54,394,460],[618,394,460]],bust:[[86,10.5],[74,16.5]]}
 :{img:'dojo-loup.jpg',mask:'mask-loup.png',def:'#2f7bff',feet:14,w:52,pos:'50% 66%',
   rows:[[748,[672,702,732]],[784,[672,702,732]],[818,[670,700,730]],[862,[664,696,728]]],
   tree:[100,960,.8],gift:[156,994,.64],gar:[150,606,606,26],rugY:1148,night:1,kk:[[84,528,440],[592,528,440]],bust:[[88,11],[77,17],[90,22.5]]};
const DJC=[['#ff3d9a','Rose'],['#e53935','Rouge'],['#ff8a00','Orange'],['#f5c451','Or'],['#2bb673','Vert'],['#2f7bff','Bleu'],['#8e5cff','Violet'],['#2a2a2a','Noir'],['','Blanc']];
const DJK=()=>LK+'_dojo';
const djCol=()=>{try{const v=localStorage.getItem(DJK());return v===null?DJ.def:v}catch(e){return DJ.def}};
/* la couleur se choisit une fois, à la première visite ; ensuite seulement via la collection */
const djPick=()=>{if(VIEW)return false;try{return localStorage.getItem(DJK())===null&&localStorage.getItem(DJK()+'_seen')===null}catch(e){return false}};
const djTint=c=>c?`<i class="djt" style="background:${c}"></i>`:'';
(()=>{const st=document.createElement('style');st.textContent=`
.panel.dj{background:#0b0709}.panel.dj .burst{display:none}
.panel .djbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.panel .djt,.djst .djt{position:absolute;inset:0;mix-blend-mode:multiply;-webkit-mask:url(${DJ.mask}) center/cover no-repeat;mask:url(${DJ.mask}) center/cover no-repeat;pointer-events:none}
.panel .djt{-webkit-mask-position:${DJ.pos};mask-position:${DJ.pos}}
.panel .djsh{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(8,5,8,.86) 0%,rgba(8,5,8,.62) 42%,rgba(8,5,8,.12) 72%,rgba(8,5,8,0) 100%),linear-gradient(0deg,rgba(8,5,8,.92) 0%,rgba(8,5,8,.55) 28%,rgba(8,5,8,0) 50%)}
.panel.dj .sprbox{cursor:pointer}
.panel.dj .djbg,.panel.dj .djt,.panel.dj .djsh{height:var(--djh,100%);bottom:auto}
.djgo{position:absolute;top:8px;right:8px;z-index:3;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.55);color:#fff;font:800 11px/1 Inter,sans-serif;letter-spacing:.08em;padding:6px 9px;border-radius:999px;cursor:pointer;backdrop-filter:blur(4px)}
#dojo{position:fixed;inset:0;z-index:9000;background:#000;display:none;overflow:hidden}#dojo.on{display:block}
#dojo .djblur{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(22px) brightness(.45)}
.djst{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);aspect-ratio:756/1344;height:min(100dvh,calc(100vw*1344/756));overflow:hidden}
.djst>img{position:absolute;inset:0;width:100%;height:100%;display:block}
.djst .djdeco{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.djst .djkks{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.djkk{transform-box:fill-box;transform-origin:50% 0;animation:djsway 5s ease-in-out infinite}.djkk:nth-child(odd){animation-delay:-2.5s}@keyframes djsway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1deg)}}
.djtopA{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 92px);z-index:4}.djshelfA{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:8px;padding:0 12px 9px;margin:0 auto 14px;max-width:420px}.djshelfA .djmed{width:46px;height:46px}.djshelfA .djmed span{font-size:22px}
.djshelfA .plank{position:absolute;left:0;right:0;bottom:0;height:11px;z-index:-1;border-radius:4px;background:linear-gradient(180deg,#a8723f,#6e4423 60%,#4a2c14);border:2px solid #1b1410;box-shadow:0 6px 10px rgba(0,0,0,.45)}
.djshelfA p{margin:0 0 8px;font:700 12px Inter,sans-serif;color:#f6efe2;text-shadow:0 1px 3px #000;opacity:.9}
.djmed{position:relative;width:calc(var(--s)*12);height:calc(var(--s)*12);max-width:52px;max-height:52px;border-radius:50%;border:0;padding:0;cursor:pointer;background:radial-gradient(circle at 35% 30%,#fff8,transparent 45%),var(--tc);box-shadow:0 0 0 2.5px #1b1410,0 4px 8px rgba(0,0,0,.5);display:grid;place-items:center;overflow:hidden}
.djmed span{width:72%;height:72%;border-radius:50%;background:#1d1611;display:grid;place-items:center;font-size:calc(var(--s)*6);line-height:1;box-shadow:inset 0 2px 4px rgba(0,0,0,.6)}
.djmed.more{--tc:#5a4a33}.djmed.more span{font:800 13px Inter,sans-serif;color:#f6efe2}
.djmed .shine{position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.75) 50%,transparent 60%);animation:djshine 3.2s ease-in-out infinite}
@keyframes djshine{0%,60%{transform:translateX(-60%)}100%{transform:translateX(60%)}}
.djshelfB{position:absolute;right:2.5%;top:24%;display:flex;flex-direction:column;align-items:center;gap:calc(var(--s)*2);padding:calc(var(--s)*2.5) calc(var(--s)*2);border-radius:12px;background:linear-gradient(180deg,rgba(60,38,20,.92),rgba(35,22,12,.92));border:2px solid #c9a24a;box-shadow:0 8px 16px rgba(0,0,0,.5);z-index:3}
.djshelfB b{font:900 9px Inter,sans-serif;letter-spacing:.14em;color:#f5c451}.djshelfB p{margin:0;font:700 11px Inter,sans-serif;color:#f6efe2;opacity:.8;writing-mode:vertical-rl}
.djshelfB .djmed{width:calc(var(--s)*11);height:calc(var(--s)*11)}
.panel .djdeco{position:absolute;pointer-events:none}
.panel.dj .sprbox .djrugp{position:absolute;z-index:0;pointer-events:none}.panel.dj .sprbox canvas{position:relative;z-index:1}.panel.dj .sprbox .rank{z-index:3}
.djst .djt{-webkit-mask-size:100% 100%;mask-size:100% 100%}
.djst .djdeco{z-index:0}.djst .djbust{z-index:1}.djst .spr{z-index:2;position:absolute;left:50%;transform:translateX(-50%);height:auto;image-rendering:pixelated;animation:djbob 2.6s ease-in-out infinite;filter:drop-shadow(0 6px 4px rgba(0,0,0,.35))}
.djst .djshadow{position:absolute;left:50%;transform:translateX(-50%);width:30%;height:3.2%;border-radius:50%;background:radial-gradient(rgba(0,0,0,.45),transparent 70%)}
@keyframes djbob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-1.2%)}}
.djst .djtro{position:absolute;transform:translate(-50%,-100%);font-size:calc(var(--s)*3.5);line-height:1;background:none;border:0;padding:0;cursor:pointer;filter:drop-shadow(0 0 4px rgba(255,220,120,.85)) drop-shadow(0 2px 2px rgba(0,0,0,.5))}
.djtop{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 40px;background:linear-gradient(180deg,rgba(0,0,0,.7),transparent);color:#fff;display:flex;align-items:flex-start;gap:10px}
.djtop h2{margin:0;font:400 24px/1.05 'Dela Gothic One',Rubik,Oswald,sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.8)}
.djtop small{display:block;font-size:12px;opacity:.85;margin-top:4px}
.djx{margin-left:auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.5);color:#fff;font-size:20px;cursor:pointer}
.djbot{position:absolute;left:0;right:0;bottom:0;padding:44px 14px calc(env(safe-area-inset-bottom,0px) + 16px);background:linear-gradient(0deg,rgba(0,0,0,.82),transparent);color:#fff;text-align:center}
.djbot p{margin:0 0 9px;font-size:12px;opacity:.9}
.djsw{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.djsw button{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;padding:0}
.djsw button.on{border-color:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.35)}
.djsw button.wh{background:repeating-linear-gradient(45deg,#f4eee2 0 5px,#ddd4c3 5px 10px)}`;document.head.appendChild(st)})();

/* ---------- tapis + décor de saison (dessinés en SVG) ---------- */
const DJO='stroke="#1b1410" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
function djSeason(){const q=new URLSearchParams(location.search).get('saison');if(q)return q;const d=new Date(),m=d.getMonth()+1,j=d.getDate();
 if(m===12||(m===1&&j<=6))return 'noel';if(m===10&&j>=20)return 'halloween';if(m===2&&j>=7&&j<=14)return 'valentin';return null}
function djRug(cx,cy,c){const b=c||'#efe6d4';return `<g class="djrug"><ellipse cx="${cx}" cy="${cy+6}" rx="214" ry="58" fill="rgba(0,0,0,.28)"/>
 <ellipse cx="${cx}" cy="${cy}" rx="210" ry="54" fill="${b}" ${DJO}/>
 <ellipse cx="${cx}" cy="${cy}" rx="176" ry="44" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-dasharray="14 10"/>
 <ellipse cx="${cx}" cy="${cy}" rx="140" ry="34" fill="rgba(255,255,255,.18)" stroke="rgba(0,0,0,.18)" stroke-width="3"/>
 <path d="M${cx-96} ${cy} q16 -12 32 0 t32 0 t32 0 t32 0 t32 0 t32 0" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="4"/>
 <path d="M${cx-210} ${cy} a210 54 0 0 0 420 0" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="8"/></g>`}
function djTree(x,y,s){const L=[[-44,-70,'#e53935'],[40,-92,'#f5c451'],[-20,-128,'#f5c451'],[28,-150,'#e53935'],[-12,-196,'#e53935'],[18,-214,'#f5c451'],[-56,-60,'#f5c451'],[60,-62,'#e53935']];
 return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="60" ry="12" fill="rgba(0,0,0,.3)"/>
 <path d="M-38 0 L38 0 L46 -46 L-46 -46 Z" fill="#9a6336" ${DJO}/><path d="M-42 -24 L42 -24" stroke="#5e3a1e" stroke-width="4"/>
 <path d="M-96 -44 L96 -44 L0 -152 Z" fill="#2f8a4a" ${DJO}/><path d="M0 -152 L96 -44 L22 -44 Z" fill="#1f6b37"/>
 <path d="M-76 -108 L76 -108 L0 -202 Z" fill="#35964f" ${DJO}/><path d="M0 -202 L76 -108 L18 -108 Z" fill="#22723b"/>
 <path d="M-54 -168 L54 -168 L0 -246 Z" fill="#3aa257" ${DJO}/><path d="M0 -246 L54 -168 L12 -168 Z" fill="#257a40"/>
 <path d="M-80 -60 Q0 -40 78 -74 M-60 -122 Q0 -104 60 -134 M-40 -180 Q0 -168 40 -190" fill="none" stroke="#f5c451" stroke-width="3" stroke-dasharray="2 7"/>
 ${L.map(([a,b,c])=>`<g transform="translate(${a} ${b})"><rect x="-6" y="-9" width="12" height="18" rx="5" fill="${c}" stroke="#1b1410" stroke-width="2.5"/><rect x="-4" y="-11" width="8" height="3" fill="#1b1410"/><circle r="9" fill="${c}" opacity=".25"/></g>`).join('')}
 <path d="M0 -276 L8 -258 L28 -256 L13 -243 L18 -224 L0 -234 L-18 -224 L-13 -243 L-28 -256 L-8 -258 Z" fill="#f5c451" ${DJO}/>
 <circle cx="0" cy="-250" r="34" fill="#ffd970" opacity=".22"/></g>`}
function djGift(x,y,s){const box=(x0,y0,w,h,c,k)=>`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="5" fill="${c}" ${DJO}/><path d="M${x0+w*.62} ${y0} v${h}" stroke="rgba(0,0,0,.18)" stroke-width="${w*.38}" opacity=".6"/>
 <path d="M${x0+w/2-14} ${y0+2} q-12 -24 6 -22 q10 2 8 20 M${x0+w/2+14} ${y0+2} q12 -24 -6 -22 q-10 2 -8 20" fill="${k}" ${DJO} stroke-width="3"/><circle cx="${x0+w/2}" cy="${y0+1}" r="6" fill="${k}" stroke="#1b1410" stroke-width="3"/>`;
 return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="6" cy="2" rx="70" ry="12" fill="rgba(0,0,0,.3)"/>
 ${box(4,-48,64,48,'#2f8a4a','#f5c451')}${box(-56,-62,70,62,'#d93a3a','#f6efe2')}${box(-30,-104,50,42,'#f5c451','#d93a3a')}</g>`}
function djGarland(x0,x1,y,sag){const n=3,w=(x1-x0)/n;let p=`M${x0} ${y}`,lan='';for(let i=0;i<n;i++){const a=x0+i*w;p+=` Q${a+w/2} ${y+sag*2} ${a+w} ${y}`;
  const lx=a+w/2,ly=y+sag;lan+=`<g transform="translate(${lx} ${ly})"><path d="M0 0 v10" stroke="#1b1410" stroke-width="3"/><circle cy="24" r="22" fill="#ffcf5c" opacity=".25"/><rect x="-9" y="10" width="18" height="26" rx="8" fill="${i%2?'#f5c451':'#d93a3a'}" stroke="#1b1410" stroke-width="3"/><rect x="-6" y="7" width="12" height="4" fill="#1b1410"/><rect x="-6" y="35" width="12" height="4" fill="#1b1410"/></g>`}
 return `<g><path d="${p}" fill="none" stroke="#1b1410" stroke-width="20" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#2f7d45" stroke-width="14" stroke-linecap="round"/>
 <path d="${p}" fill="none" stroke="#4aa864" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>${[x0,x1].map(xx=>`<circle cx="${xx}" cy="${y}" r="9" fill="#d93a3a" stroke="#1b1410" stroke-width="3"/>`).join('')}${lan}</g>`}
function djDeco(c,mode){const s=djSeason();let g='';if(mode!=='panel')g+=djRug(378,DJ.rugY,c);
 if(s==='noel'){const [gx0,gx1,gy,sg]=DJ.gar;g+=djGarland(gx0,gx1,gy,sg);if(mode!=='panel')g+=xDefs()+xTree(...DJ.tree)+xGifts(...DJ.gift)}
 return g?`<svg class="djdeco" viewBox="0 0 756 1344" aria-hidden="true">${g}</svg>`:''}
function djRugMini(c){return `<svg class="djrugp" viewBox="160 1090 436 140" aria-hidden="true">${djRug(378,1160,c||'#efe6d4')}</svg>`}
function djRugFit(sb){const r=sb.querySelector('.djrugp'),c=sb.querySelector('canvas');if(!r||!c)return;const w=c.offsetWidth,h=c.offsetHeight,x=c.offsetLeft,y=c.offsetTop,rw=w*.92,rh=rw*140/436;
 Object.assign(r.style,{width:rw+'px',height:rh+'px',left:(x+(w-rw)/2)+'px',top:(y+h*.9-rh/2)+'px'})}
window.addEventListener('resize',()=>{const sb=document.querySelector('#app .panel.dj .sprbox');if(sb)djRugFit(sb)});

/* ---------- météo réelle (Open-Meteo, Paris) ---------- */
const DJWX_K='djwx_v1',DJLAT=48.85,DJLON=2.35,DJCITY='Paris';
let DJW=null;try{DJW=JSON.parse(localStorage.getItem(DJWX_K)||'null')}catch(e){}
function djWxKind(){const f=new URLSearchParams(location.search).get('meteo');
 const w=DJW||{};let code=w.code,day=w.day,gold=false;
 if(f){return {k:f==='night'||f==='golden'?'clear':f,night:f==='night',gold:f==='golden',temp:w.temp}}
 if(code==null)return null;
 if(w.sunset&&day){const ms=new Date(w.sunset).getTime()-Date.now();gold=ms>0&&ms<75*6e4}
 const k=code<=1?'clear':code<=3?'cloudy':code<=48?'fog':code<=67||(code>=80&&code<=82)?'rain':code<=77||code===85||code===86?'snow':code>=95?'storm':'cloudy';
 return {k,night:!day,gold,temp:w.temp}}
const DJWXL={clear:'Ciel dégagé',cloudy:'Nuageux',fog:'Brouillard',rain:'Pluie',snow:'Neige',storm:'Orage'};
let DJWT=0;async function djWxFetch(){if(DJW&&Date.now()-DJW.ts<30*6e4)return;if(Date.now()-DJWT<5*6e4)return;DJWT=Date.now();try{
 const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${DJLAT}&longitude=${DJLON}&current=weather_code,is_day,temperature_2m&daily=sunset&timezone=Europe%2FParis&forecast_days=1`);
 const j=await r.json();DJW={code:j.current.weather_code,day:!!j.current.is_day,temp:Math.round(j.current.temperature_2m),sunset:j.daily&&j.daily.sunset&&j.daily.sunset[0],ts:Date.now()};
 localStorage.setItem(DJWX_K,JSON.stringify(DJW));djRepaint()}catch(e){}}
function djRepaint(){const p=document.querySelector('#app .panel.dj');if(p){p.classList.remove('dj');p.querySelectorAll('.djbg,.djt,.djsh,.djgo,.djdeco,.djrugp,.djwx,.djfx').forEach(n=>n.remove());dojoPaint()}if(document.querySelector('#dojo.on'))dojoOpen()}
function djWxTint(){const w=djWxKind();if(!w)return '';const c=['djwx'];
 if(w.night&&!DJ.night)c.push('n');
 if(w.k!=='clear')c.push('w-'+w.k);if(w.gold&&!w.night&&!DJ.night)c.push('gold');return `<i class="${c.join(' ')}"></i>`}
function djWxFx(){const w=djWxKind();if(!w)return '';return w.k==='rain'||w.k==='storm'?`<i class="djfx rain${w.k==='storm'?' storm':''}"></i>`:w.k==='snow'?'<i class="djfx snow"></i>':''}
function djWxLabel(){const w=djWxKind();if(!w)return '';return `${w.night&&!DJ.night?'Nuit · ':''}${DJWXL[w.k]||''}${w.temp!=null?` · ${w.temp} °C`:''} à ${DJCITY}`}
(()=>{const st=document.createElement('style');st.textContent=`
.djwx{position:absolute;inset:0;pointer-events:none}
.djwx.n{background:linear-gradient(180deg,rgba(20,30,90,.78),rgba(30,40,90,.55));mix-blend-mode:multiply}
.djwx.dayn{background:linear-gradient(180deg,rgba(150,200,255,.55),rgba(150,200,255,.12) 60%);mix-blend-mode:screen}
.djwx.w-cloudy{background:linear-gradient(180deg,rgba(140,146,156,.85),rgba(170,175,182,.35) 55%,rgba(170,175,182,.15));mix-blend-mode:multiply}
.djwx.w-fog{background:linear-gradient(180deg,rgba(235,238,242,.75),rgba(235,238,242,.35) 60%,rgba(235,238,242,.15))}
.djwx.w-rain{background:linear-gradient(180deg,rgba(95,108,128,.9),rgba(130,140,155,.45) 55%,rgba(130,140,155,.25));mix-blend-mode:multiply}
.djwx.w-storm{background:linear-gradient(180deg,rgba(55,60,80,.95),rgba(80,88,105,.6) 55%,rgba(80,88,105,.35));mix-blend-mode:multiply}
.djwx.w-snow{background:linear-gradient(180deg,rgba(225,235,250,.6),rgba(225,235,250,.15) 60%)}
.djwx.n.w-cloudy,.djwx.n.w-rain,.djwx.n.w-storm{background:linear-gradient(180deg,rgba(15,20,55,.9),rgba(25,30,65,.62))}
.djwx.gold{background:linear-gradient(180deg,rgba(255,120,40,.55),rgba(255,170,80,.25) 50%,rgba(255,170,80,0) 75%);mix-blend-mode:soft-light}
.djfx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.djfx.rain{background-image:repeating-linear-gradient(104deg,transparent 0 22px,rgba(210,225,255,.38) 22px 23px),repeating-linear-gradient(98deg,transparent 0 37px,rgba(210,225,255,.25) 37px 38px);background-size:90px 90px,140px 140px;animation:djrain .45s linear infinite}
@keyframes djrain{to{background-position:-22px 90px,-24px 140px}}
.djfx.storm::after{content:'';position:absolute;inset:0;background:#fff;opacity:0;animation:djflash 7s infinite}
@keyframes djflash{0%,93%,100%{opacity:0}94%{opacity:.55}95%{opacity:0}96%{opacity:.35}}
.djfx.snow{background-image:radial-gradient(circle,rgba(255,255,255,.95) 0 2px,transparent 2.5px),radial-gradient(circle,rgba(255,255,255,.75) 0 1.3px,transparent 1.8px);background-size:60px 60px,34px 34px;animation:djsnow 6s linear infinite}
@keyframes djsnow{to{background-position:20px 60px,-12px 136px}}
.djtop small .djwl{display:block;margin-top:3px;opacity:.9}`;document.head.appendChild(st)})();

/* ---------- kakémonos : un rouleau suspendu par trophée ---------- */
const KKC=['#a8662e','#9aa3ad','#d9a627'],KKS='#7d4bd1';
function djKake(x,y,w,h,lv,sec,ic,name,i){const c=sec?KKS:KKC[lv-1],py=y+22,ph=h-52;const nm=name.length>12?name.split(' ')[0]:name;
 return `<g class="djkk" data-dj="tro" data-i="${i}" style="cursor:pointer;pointer-events:auto">
 <path d="M${x+w/2} ${y-40} L${x+4} ${y+2} M${x+w/2} ${y-40} L${x+w-4} ${y+2}" stroke="#2a1a0c" stroke-width="2.5" fill="none"/><circle cx="${x+w/2}" cy="${y-41}" r="4" fill="#c9a24a" stroke="#1b1410" stroke-width="2"/>
 <rect x="${x}" y="${y+6}" width="${w}" height="${h-12}" fill="${c}" stroke="#1b1410" stroke-width="3"/>
 <rect x="${x}" y="${y+6}" width="${w}" height="${h-12}" fill="url(#kkSilk)" opacity=".35"/>
 <rect x="${x+9}" y="${py}" width="${w-18}" height="${ph}" fill="#f4ead5" stroke="#1b1410" stroke-width="2"/>
 <rect x="${x+9}" y="${py}" width="${w-18}" height="${ph}" fill="url(#kkPaper)" opacity=".5"/>
 <circle cx="${x+w/2}" cy="${py+30}" r="${(w-18)/2-4}" fill="none" stroke="${c}" stroke-width="3"/>
 <text x="${x+w/2}" y="${py+30}" text-anchor="middle" dominant-baseline="central" font-size="${(w-18)*.48}">${ic}</text>
 ${(()=>{const L=nm.toUpperCase().slice(0,12),fs=Math.min(14,(ph-118)/L.length);return `<text x="${x+w/2}" y="${py+64}" text-anchor="start" font-family="'Dela Gothic One',Rubik,sans-serif" font-weight="900" font-size="${fs.toFixed(1)}" fill="#2a1a0c" style="writing-mode:vertical-rl;text-orientation:upright">${esc(L)}</text>`})()}
 <rect x="${x+w/2-9}" y="${py+ph-24}" width="18" height="18" rx="2" fill="#c62f36" opacity=".85"/>
 <rect x="${x-7}" y="${y}" width="${w+14}" height="9" rx="4" fill="#4a2c14" stroke="#1b1410" stroke-width="2.5"/>
 <rect x="${x-10}" y="${y+h-9}" width="${w+20}" height="12" rx="6" fill="#3a2210" stroke="#1b1410" stroke-width="2.5"/>
 <circle cx="${x-10}" cy="${y+h-3}" r="6" fill="#c9a24a" stroke="#1b1410" stroke-width="2"/><circle cx="${x+w+10}" cy="${y+h-3}" r="6" fill="#c9a24a" stroke="#1b1410" stroke-width="2"/>
 ${lv===3&&!sec?`<rect x="${x}" y="${y+6}" width="${w}" height="${h-12}" fill="url(#kkShine)"><animate attributeName="opacity" values="0;.8;0" dur="3s" repeatCount="indefinite"/></rect>`:''}</g>`}
function djKakes(won){if(new URLSearchParams(location.search).get('kkdemo'))won=TRO.slice(0,4).map((t,i)=>({t,r:{lv:[3,2,1,1][i],v:''}}));if(!won.length)return '';const S4=DJ.kk,w=82;
 const top=(APP==='gym'?won.filter(w=>djObjHas('t:'+w.t.id)):won.slice()).sort((a,b)=>(b.r.lv+(b.t.sec?3:0))-(a.r.lv+(a.t.sec?3:0))).slice(0,S4.length);
 return `<svg class="djkks" viewBox="0 0 756 1344" aria-label="Trophées"><defs>
 <pattern id="kkSilk" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0" stroke="#fff" stroke-width="1.2"/></pattern>
 <pattern id="kkPaper" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#b9a27a"/></pattern>
 <linearGradient id="kkShine" x1="0" x2="1" y1="0" y2="1"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
 ${top.map((t,j)=>{const [x,y,h]=S4[j];return djKake(x,y+40,w,h-40,t.r.lv,t.t.sec,t.t.ic,t.t.n,won.indexOf(t))}).join('')}</svg>`}

/* ---------- 25 déc. : Gymonsters, le dojo montre la créature et 3 objets au maximum (jusqu'à 2 bannières de trophées + des bustes).
   Le joueur les choisit ; par défaut, ses 2 meilleurs trophées et son buste le plus fort. Tout le reste est dans la salle des trophées. ---------- */
const DJOK=()=>LK+'_dj3';
function djObjCands(){const t=djWon().slice().sort((a,b)=>(b.r.lv+(b.t.sec?3:0))-(a.r.lv+(a.t.sec?3:0))).map(w=>({id:'t:'+w.t.id,kind:'t',n:w.t.n,ic:w.t.ic,lv:w.t.sec?3:w.r.lv}));
 const bs=BUSTX.map(([k,lab])=>({k,lab,n:djRecs(k).n})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).map(x=>({id:'b:'+x.k,kind:'b',n:'Buste · '+x.lab.charAt(0)+x.lab.slice(1).toLowerCase(),ic:'🗿',lv:x.n>=6?3:x.n>=3?2:1}));
 try{const v=vrRec().v;if(v>0)bs.push({id:'c:duel',kind:'b',n:'Coupe des duels',ic:'🏆',lv:v>=6?3:v>=3?2:1})}catch(e){}return {t,bs}}
function djObjSel(){const c=djObjCands(),ok=new Set(c.t.concat(c.bs).map(x=>x.id));let v=null;try{v=JSON.parse(localStorage.getItem(DJOK())||'null')}catch(e){}
 if(Array.isArray(v))return v.filter(id=>ok.has(id)).slice(0,3);
 const out=c.t.slice(0,2).map(x=>x.id);for(const x of c.bs){if(out.length>=3)break;out.push(x.id)}return out}
const djObjHas=id=>{try{return djObjSel().includes(id)}catch(e){return true}};
function djObjOpen(){document.getElementById('hw')?.remove();const c=djObjCands(),sel=djObjSel(),all=c.t.concat(c.bs);const el=document.createElement('div');el.id='hw';el.setAttribute('role','dialog');el.setAttribute('aria-label','Mes 3 objets du dojo');
 const row=x=>`<button class="djo3${sel.includes(x.id)?' on':''}" data-dj3="${esc(x.id)}" data-kind="${x.kind}"><span>${x.ic}</span><b>${esc(x.n)}</b><small>${['','Bronze','Argent','Or'][x.lv]||''}</small><i>✓</i></button>`;
 el.innerHTML=`<div class="hwbox"><h2>Mes 3 objets du dojo</h2><p class="sm mut" style="margin:0 0 10px">Ton dojo montre ta créature et 3 objets au choix : jusqu’à 2 bannières de trophées, plus tes bustes et ta coupe des duels. Le reste t’attend dans la salle des trophées.</p>
 ${all.length?`${c.t.length?`<p class="xs mut" style="margin:8px 0 4px">BANNIÈRES DE TROPHÉES</p>${c.t.map(row).join('')}`:''}${c.bs.length?`<p class="xs mut" style="margin:12px 0 4px">BUSTES ET COUPE</p>${c.bs.map(row).join('')}`:''}`:'<p class="sm">Gagne ton premier trophée ou ton premier record : tu pourras l’exposer ici.</p>'}
 <p class="xs mut" id="dj3n" style="margin:10px 0 0">${sel.length}/3 objets</p><button class="btn gold full" style="margin-top:10px" data-dj3="ok">Valider</button></div>`;
 document.body.appendChild(el)}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-dj3]');if(!b)return;ev.preventDefault();ev.stopPropagation();const id=b.dataset.dj3,box=document.getElementById('hw');
 if(id==='ok'){const v=[...box.querySelectorAll('.djo3.on')].map(x=>x.dataset.dj3);try{localStorage.setItem(DJOK(),JSON.stringify(v))}catch(e){}box.remove();try{mtr('dojo_objets',{n:v.length})}catch(e){}if(document.getElementById('dojo')?.classList.contains('on'))dojoOpen();return}
 const on=!b.classList.contains('on'),cur=[...box.querySelectorAll('.djo3.on')];
 if(on){if(cur.length>=3){toast('3 objets au maximum : retire-en un d’abord.');return}if(b.dataset.kind==='t'&&cur.filter(x=>x.dataset.kind==='t').length>=2){toast('2 bannières de trophées au maximum.');return}}
 b.classList.toggle('on',on);const n=box.querySelectorAll('.djo3.on').length;const t=document.getElementById('dj3n');if(t)t.textContent=n+'/3 objets'},true);
(()=>{const st=document.createElement('style');st.textContent=`.djo3{display:flex;align-items:center;gap:10px;width:100%;margin:5px 0;padding:9px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card2);color:inherit;text-align:left;cursor:pointer}
.djo3 span{font-size:22px}.djo3 b{flex:1;font:700 14px Inter,sans-serif}.djo3 small{font-size:11.5px;opacity:.7}.djo3 i{font-style:normal;width:22px;height:22px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;color:transparent;font-weight:900}
.djo3.on{border-color:#c9a24a;background:rgba(245,196,81,.1)}.djo3.on i{background:#f5c451;border-color:#f5c451;color:#111}
.dj3b{background:rgba(0,0,0,.55);border:1px solid #c9a24a;color:#f5c451;border-radius:999px;font:700 12.5px Inter,sans-serif;padding:7px 11px;cursor:pointer;margin-right:8px}`;document.head.appendChild(st)})();

/* ---------- bustes : un pilier par grand exercice, débloqué au premier record ---------- */
const BUSTX=APP==='gym'?Object.values(P).filter(d=>d.ex.length&&!/^(CO|MO)/.test(d.ex[0].id)).slice(0,3).map(d=>[d.ex[0].id,(VAR[d.ex[0].v[0]]||{n:''}).n.toUpperCase().slice(0,16)]):APP==='dar'?[['d_gsq','GOBLET SQUAT'],['d_fp','DÉV. AU SOL'],['d_rdl','SDT ROUMAIN']]:APP==='fre'?[['ht','HIP THRUST'],['press','PRESSE'],['rdl','RDL']]:[['sq','SQUAT'],['dc','DÉV. COUCHÉ'],['dl','SOULEVÉ']];
const BMAT=[['Bronze','sepia(1) saturate(1.8) hue-rotate(-12deg) brightness(.72) contrast(1.15)','#b0703a'],['Argent','grayscale(1) brightness(1.25) contrast(1.15)','#c9ccd2'],['Or','sepia(1) saturate(3.5) hue-rotate(2deg) brightness(1.05) contrast(1.1)','#f5c451']];
function djRecs(k){const ls=doneLogs().filter(l=>l.ex&&l.ex[k]&&!l.ex[k].alt).sort((a,b)=>lkey(a).localeCompare(lkey(b)));let best=0,n=0,top=null;
 for(const l of ls){const ss=doneSets(l.ex[k]).filter(s=>num(s.kg)>0&&num(s.reps)>0);if(!ss.length)continue;const s=ss.reduce((a,b)=>setE1(b)>setE1(a)?b:a);const e=setE1(s);if(best&&e>best+.5)n++;if(e>best){best=e;top=s}}
 return {n,top}}
function djBusts(){const out=[];BUSTX.forEach(([k,lab],i)=>{const r=djRecs(k);if(!r.n||!DJ.bust[i])return;if(APP==='gym'&&!djObjHas('b:'+k))return;const m=r.n>=6?2:r.n>=3?1:0;const [x,b]=DJ.bust[i];
 out.push(`<button class="djbust" data-dj="bust" data-k="${k}" style="left:${x}%;bottom:${b}%;--bf:${BMAT[m][1]};--bc:${BMAT[m][2]}" aria-label="Buste ${BMAT[m][0]} ${lab}">
 <span class="bh">${sprite(S.st.lvl,'','djbs')}</span>
 <svg viewBox="0 0 80 150" class="bp"><path d="M10 6 h60 v12 h-60z" fill="#d9d2c3" stroke="#1b1410" stroke-width="3"/><path d="M16 18 h48 v104 h-48z" fill="#e8e1d2" stroke="#1b1410" stroke-width="3"/><path d="M26 22 v96 M40 22 v96 M54 22 v96" stroke="#b9ae98" stroke-width="3"/><path d="M8 122 h64 v14 h-64z" fill="#d9d2c3" stroke="#1b1410" stroke-width="3"/><path d="M4 136 h72 v10 h-72z" fill="#bfb6a3" stroke="#1b1410" stroke-width="3"/>
 <rect x="18" y="56" width="44" height="28" rx="3" fill="var(--bc)" stroke="#1b1410" stroke-width="2.5"/><text x="40" y="75" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="13" fill="#1b1410">${r.n}</text></svg>
 <em>${lab}</em></button>`)});return out.join('')}
(()=>{const st=document.createElement('style');st.textContent=`
.djbust{position:absolute;width:17%;transform:translateX(-50%);background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 6px 5px rgba(0,0,0,.45))}
.djbust .bh{display:block;width:118%;aspect-ratio:1/0.78;overflow:hidden;margin-bottom:-8%;position:relative;z-index:1}
.djbust .bh canvas{width:100%!important;height:auto!important;margin-top:-6%;filter:var(--bf);image-rendering:pixelated}
.djbust .bp{width:100%;display:block}
.djbust em{font:900 8px Inter,sans-serif;font-style:normal;letter-spacing:.06em;color:#fff;background:rgba(0,0,0,.55);padding:2px 5px;border-radius:4px;margin-top:2px;white-space:nowrap}`;document.head.appendChild(st)})();
function djWon(){return TRO.map(t=>({t,r:troLv(t)})).filter(x=>x.r.lv>0)}
function dojoPaint(){if(S.view!=='home')return;const p=document.querySelector('#app .panel');if(!p||p.classList.contains('dj'))return;
 p.classList.add('dj');djWxFetch();const hh=s=>{const n=p.querySelector(s);return n?n.offsetHeight:0};p.style.setProperty('--djh',(hh('.pin')+hh('.stats')+hh('.infob'))+'px');
 p.insertAdjacentHTML('afterbegin',`<img class="djbg" src="${DJ.img}" alt="" style="object-position:${DJ.pos}">${djTint(djCol())}${djWxTint()}${djWxFx()}<i class="djsh"></i><button class="djgo" data-dj="open">⛩ MON DOJO</button>`);
 const dc=djDeco(djCol(),'panel');if(dc){p.querySelector('.djsh').insertAdjacentHTML('beforebegin',dc);const sv=p.querySelector('.djdeco'),pw=p.clientWidth,ph=hh('.pin')+hh('.stats')+hh('.infob'),k=Math.max(pw/756,ph/1344),py=parseFloat(DJ.pos.split(' ')[1])/100;Object.assign(sv.style,{width:756*k+'px',height:1344*k+'px',left:(pw-756*k)/2+'px',top:(ph-1344*k)*py+'px'})}
 const sb=p.querySelector('.sprbox');if(sb){sb.dataset.dj='open';sb.insertAdjacentHTML('afterbegin',djRugMini(djCol()));requestAnimationFrame(()=>djRugFit(sb))}
 if(!VIEW){try{if(!localStorage.getItem(LK+'_djnews')){localStorage.setItem(LK+'_djnews','1');arcade(`<div style="display:flex;gap:12px;align-items:center"><span style="font-size:34px">⛩</span><div><div style="font-size:11px;letter-spacing:.12em;font-weight:900;color:var(--acc2)">NOUVEAU</div><b style="font-size:18px">Ta créature a son dojo</b><div style="font-size:12px;color:var(--mut)">Touche-la pour entrer : tes trophées sont sur l’étagère.</div></div></div>`,1)}}catch(e){}}}
function dojoOpen(){let el=document.getElementById('dojo');if(!el){el=document.createElement('div');el.id='dojo';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Mon dojo');document.body.appendChild(el)}
 const c=djCol(),won=djWon(),L=lvlAt(xpCalc().all),who=VIEW?APP_WHO:ME_N;
 const slots=[];DJ.rows.forEach(([y,xs])=>xs.forEach(x=>slots.push([x,y])));
 const tro=won.slice(0,slots.length).map((w,i)=>{const [x,y]=slots[i];return `<button class="djtro" data-dj="tro" data-i="${i}" style="left:${x/7.56}%;top:${y/13.44}%" aria-label="${esc(w.t.n)}">${w.t.ic}</button>`}).join('');
 const TV=new URLSearchParams(location.search).get('tro');
 const med=(w,i)=>`<button class="djmed" data-dj="tro" data-i="${i}" style="--tc:${w.t.sec?'#b98cff':TCOL[w.r.lv-1]}" aria-label="${esc(w.t.n)}"><span>${w.t.ic}</span>${w.r.lv===3&&!w.t.sec?'<i class="shine"></i>':''}</button>`;
 const more=won.length>6?`<button class="djmed more" data-dj="close" aria-label="Voir tous les trophées"><span>+${won.length-6}</span></button>`:'';
 const shelfA=`<div class="djshelfA">${won.length?won.slice(0,6).map(med).join('')+more:'<p>Tes trophées s’installeront ici</p>'}<div class="plank"></div></div>`;
 const shelfB=`<div class="djshelfB"><b>TROPHÉES</b>${won.length?won.slice(0,5).map(med).join('')+(won.length>5?`<button class="djmed more" data-dj="close"><span>+${won.length-5}</span></button>`:''):'<p>À gagner</p>'}</div>`;
 const troHTML='',kkHTML=djKakes(won);
 el.innerHTML=`<div class="djblur" style="background-image:url(${DJ.img})"></div><div class="djst"><img src="${DJ.img}" alt="Dojo">${djTint(c)}${djWxTint()}
 ${kkHTML}${djDeco(c,'stage')}${djBusts()}${sprite(S.st.lvl,'','djspr')}${djWxFx()}${troHTML}</div>
 <div class="djtop"><div><h2>Dojo de ${esc(who)}</h2><small>${esc(CREA[S.st.lvl])} · LV ${L} · ${won.length}/${TRO.length} trophées${djWxLabel()?`<span class="djwl">${esc(djWxLabel())}</span>`:''}</small></div><div style="display:flex;align-items:center">${APP==='gym'&&!VIEW?'<button class="dj3b" data-dj3o="1">✦ Mes 3 objets</button>':''}<button class="djx" data-dj="close" aria-label="Fermer">✕</button></div></div>${TV==='a'?`<div class="djtopA">${shelfA}</div>`:''}
 <div class="djbot">${djPick()?`<p>Choisis la couleur de ton dojo</p><div class="djsw">${DJC.map(([h,n])=>`<button class="${h===c?'on':''}${h?'':' wh'}" style="${h?'background:'+h:''}" data-dj="col" data-c="${h}" aria-label="${n}"></button>`).join('')}</div>`:''}</div>`;
 const sp=el.querySelector('.djspr');sp.style.width=DJ.w+'%';sp.style.bottom=DJ.feet+'%';
 const st=el.querySelector('.djst');const fit=()=>st.style.setProperty('--s',(st.clientWidth/100)+'px');
 el.classList.add('on');document.body.style.overflow='hidden';paintAll();fit();el._won=won}
function dojoClose(){try{if(!VIEW)localStorage.setItem(DJK()+'_seen','1')}catch(e){}const el=document.getElementById('dojo');if(el)el.classList.remove('on');document.body.style.overflow=''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dj]');if(!b)return;const a=b.dataset.dj;
 if(a==='open'){e.preventDefault();e.stopPropagation();dojoOpen()}
 else if(a==='close')dojoClose();
 else if(a==='col'){if(VIEW){toast('Lecture seule.');return}try{localStorage.setItem(DJK(),b.dataset.c)}catch(x){}dojoOpen();toast('Couleur choisie. D’autres se débloquent dans le coffre.',3000);const p=document.querySelector('#app .panel.dj');if(p){p.classList.remove('dj');p.querySelectorAll('.djbg,.djt,.djsh,.djgo,.djdeco,.djrugp,.djwx,.djfx').forEach(n=>n.remove());dojoPaint()}}
 else if(a==='bust'){const k=b.dataset.k,r=djRecs(k),m=r.n>=6?2:r.n>=3?1:0,lab=(BUSTX.find(x=>x[0]===k)||[])[1]||k;toast(`Buste ${BMAT[m][0].toLowerCase()} · ${lab} : ${r.n} record${r.n>1?'s':''}${r.top?` · meilleure série ${fr(num(r.top.kg))} kg × ${num(r.top.reps)}`:''}${m<2?` · ${m?6:3} records pour le buste ${m?'en or':'en argent'}`:''}`,4200)}
 else if(a==='tro'){const w=(document.getElementById('dojo')._won||[])[+b.dataset.i];if(w)toast(`${w.t.ic} ${w.t.n} · ${w.t.sec?'secret':TIER[w.r.lv-1]} : ${w.t.d.toLowerCase()} (${w.r.v})`,3200)}
},true);
/* Simiotron (chimpanzé forme 4) : cordes de la barre jusqu'au plafond */
(()=>{const st=document.createElement('style');st.textContent=`.djrope{position:absolute;left:50%;aspect-ratio:1;pointer-events:none;z-index:2;animation:djbob 2.6s ease-in-out infinite}.gzrope{position:absolute;pointer-events:none;z-index:1}
.djrope i,.gzrope i{position:absolute;top:-600%;bottom:93.4%;width:1.7%;margin-left:-.85%;background:repeating-linear-gradient(160deg,#d2ad72 0 3px,#8a6334 3px 6px);box-shadow:0 0 0 1.5px #2a1a0c;border-radius:2px}`;document.head.appendChild(st)})();
function gzRopes(){document.querySelectorAll('.djrope,.gzrope').forEach(n=>n.remove());
 if(APP!=='gym'||typeof GCFG==='undefined'||GCFG.crea!=='chimpanze'||S.st.lvl!==3)return;const ii='<i style="left:21%"></i><i style="left:78.4%"></i>';
 const sp=document.querySelector('#dojo .djspr');if(sp){const r=document.createElement('div');r.className='djrope';r.style.width=sp.style.width;r.style.bottom=sp.style.bottom;r.innerHTML=ii;sp.before(r)}
 const c=document.querySelector('#app .panel.dj .sprbox > canvas');if(c){const r=document.createElement('div');r.className='gzrope';Object.assign(r.style,{left:c.offsetLeft+'px',top:c.offsetTop+'px',width:c.offsetWidth+'px',height:c.offsetHeight+'px'});r.innerHTML=ii;c.before(r)}}
{const _pa=paintAll;paintAll=function(){const r=_pa.apply(this,arguments);try{gzRopes()}catch(e){}return r}}
window.addEventListener('resize',()=>{const st=document.querySelector('#dojo.on .djst');if(st)st.style.setProperty('--s',(st.clientWidth/100)+'px')});

document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-dj3o]');if(!b)return;ev.preventDefault();ev.stopPropagation();djObjOpen()},true);
