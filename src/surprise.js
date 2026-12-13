/* ---------- surprises du coffre du jour ----------
   Le coffre reste quotidien (+XP). Parfois une surprise s'y cache : objet à collectionner,
   bonus de jeu ou défi de 24 h. Jamais de points de duel : uniquement XP et cosmétique.
   Tirage déterministe (joueur + date) : recharger l'appli ne change pas le résultat.
   Oli peut aussi déposer un mot et une surprise dans le coffre de Fré (ligne state 'gift'). */
const SZ_FROM='2026-12-13';
const SZI={
 t_force:{k:'tal',n:'Omamori de la force',g:'力',c:'#e53935',d:'Pour les jours où la barre pèse plus lourd que prévu.'},
 t_souffle:{k:'tal',n:'Omamori du souffle',g:'気',c:'#2f7bff',d:'Respire. La dernière répétition se gagne avec les poumons.'},
 t_patience:{k:'tal',n:'Omamori de la patience',g:'忍',c:'#8e5cff',d:'Les muscles se construisent en semaines, pas en jours.'},
 t_sommeil:{k:'tal',n:'Omamori du sommeil',g:'眠',c:'#3949ab',d:'La force se fabrique la nuit.'},
 t_eau:{k:'tal',n:'Omamori de l’eau',g:'水',c:'#00acc1',d:'Une gourde pleine, un esprit clair.'},
 t_feu:{k:'tal',n:'Omamori du feu',g:'火',c:'#ff6d00',d:'L’envie qui revient quand on commence.'},
 t_lune:{k:'tal',n:'Omamori de la lune',g:'月',c:'#90a4ae',d:'Même les jours de repos comptent.'},
 t_foudre:{k:'tal',n:'Omamori de la foudre',g:'雷',c:'#f5c451',d:'Pour les séances éclair qui sauvent la semaine.'},
 a_flamme:{k:'aura',n:'Aura flamme',c:'#ff6a00',r:1,d:'Un halo de feu autour de ta créature, pendant 7 jours.'},
 a_givre:{k:'aura',n:'Aura givre',c:'#7fe3ff',r:1,d:'Un halo glacé autour de ta créature, pendant 7 jours.'},
 a_neon:{k:'aura',n:'Aura néon',c:'#b04dff',r:1,d:'Un halo cyber violet autour de ta créature, pendant 7 jours.'},
 a_sakura:{k:'aura',n:'Aura sakura',c:'#ff9ec7',r:1,d:'Un halo rose sakura autour de ta créature, pendant 7 jours.'},
 a_jade:{k:'aura',n:'Aura jade',c:'#19c37d',r:1,d:'Un halo vert jade autour de ta créature, pendant 7 jours.'},
 a_or:{k:'aura',n:'Aura d’or impérial',c:'#ffd34d',r:2,d:'Légendaire. Un halo d’or qui pulse autour de ta créature, pendant 7 jours.'},
 a_foudre:{k:'aura',n:'Aura foudre',c:'#fff35c',r:2,d:'Légendaire. Un halo électrique qui crépite autour de ta créature, pendant 7 jours.'},
 c_sakura:{k:'col',n:'Dojo sakura',c:'#ffb7c5',r:1,d:'Une nouvelle couleur pour ton dojo.'},
 c_cyber:{k:'col',n:'Dojo cyber',c:'#00e5ff',r:1,d:'Une nouvelle couleur pour ton dojo.'},
 c_jade:{k:'col',n:'Dojo jade',c:'#00a86b',r:1,d:'Une nouvelle couleur pour ton dojo.'},
 c_or:{k:'col',n:'Dojo or impérial',c:'#c9a227',r:1,d:'Une nouvelle couleur pour ton dojo.'},
 c_dragon:{k:'col',n:'Dojo sang de dragon',c:'#8b0000',r:1,d:'Une nouvelle couleur pour ton dojo.'},
 b_parch:{k:'bonus',n:'Parchemin de puissance',xp:100,d:'+100 XP à ta prochaine séance.'},
 b_joker:{k:'bonus',n:'Joker de quête',xp:30,d:'Une journée à 3 quêtes sur 4 comptera comme bouclée (+30 XP).'},
 d_sess:{k:'defi',n:'Défi : bouge aujourd’hui',xp:60,d:'Termine une séance ou 30 min d’activité aujourd’hui.'},
 d_q4:{k:'defi',n:'Défi : journée parfaite',xp:50,d:'Valide tes 4 quêtes aujourd’hui.'},
 d_eau:{k:'defi',n:'Défi : hydratation',xp:40,d:'Atteins ton objectif d’eau aujourd’hui.'},
 d_pas:{k:'defi',n:'Défi : en marche',xp:40,d:'Atteins ton objectif de pas aujourd’hui.'}};
const SZK=k=>Object.keys(SZI).filter(i=>SZI[i].k===k);
const SZ_RARE=Object.keys(SZI).filter(i=>SZI[i].r===1),SZ_LEG=Object.keys(SZI).filter(i=>SZI[i].r===2);
const SZ_COLL=SZK('aura').concat(SZK('col'),SZK('tal'));
const SZ_TIER=id=>SZI[id].r===2?'LÉGENDAIRE':SZI[id].r===1?'RARE':SZI[id].k==='tal'?'À COLLECTIONNER':SZI[id].k==='defi'?'DÉFI 24 H':'BONUS';
function szRng(str){let h=2166136261>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}let a=h>>>0;
 return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
/* tout ce qu'on a reçu : coffres + cadeaux, avec la date et l'heure */
function szGot(){const out=[];for(const [d,q] of Object.entries(S.quests||{})){if(!q)continue;
 if(q.chest&&q.chest.s&&SZI[q.chest.s.id])out.push({id:q.chest.s.id,date:d,at:q.chest.at||d+'T00:00'});
 for(const g of (Array.isArray(q.gift)?q.gift:[]))if(g&&g.item&&SZI[g.item])out.push({id:g.item,date:d,at:g.at||d+'T00:00',gift:1})}
 return out.sort((a,b)=>String(a.at).localeCompare(String(b.at)))}
const szOwned=()=>new Set(szGot().map(x=>x.id));
const SZ_AURA_MS=7*864e5;
const szAuraEnd=id=>{let e=0;for(const g of szGot())if(g.id===id){const t=Date.parse(g.at);if(t&&t+SZ_AURA_MS>e)e=t+SZ_AURA_MS}return e};
const szLive=id=>szAuraEnd(id)>Date.now();
const szActs=()=>{try{return typeof ACTS==='function'?ACTS():[]}catch(e){return []}};
const szNq=(d,c)=>{try{return Object.values(qDone(S.quests[d]||{},c||ctx())).filter(Boolean).length}catch(e){return 0}};
function szMoved(d){return doneLogs().some(l=>l.date===d)||szActs().some(a=>a.date===d&&num(a.min)>=30)}
function szMerit(d){const y=addD(d,-1);return szMoved(d)||szMoved(y)||szNq(y)>=4}
function szDraw(d){const r=szRng(String(ME||LK)+'|'+APP+'|'+d);
 let x=r()*100,xp=RGCH[0][0];for(const c of RGCH){if(x<c[2]){xp=c[0];break}x-=c[2]}
 const ds=Object.keys(S.quests||{}).filter(k=>k>=SZ_FROM&&k<d&&S.quests[k]&&S.quests[k].chest).sort();
 let dry=0;for(let i=ds.length-1;i>=0;i--){if(S.quests[ds[i]].chest.s)break;dry++}
 const merit=szMerit(d),hit=r()<(merit?.18:.10)||dry>=6;
 if(!hit)return {xp};
 const own=new Set([...szOwned()].filter(i=>SZI[i].k!=='aura'||szLive(i))),free=a=>a.filter(i=>!own.has(i)),pick=a=>a[Math.floor(r()*a.length)],y=r();
 let s;
 if(y<.20)s='b_parch';else if(y<.35)s='b_joker';else if(y<.60)s=pick(SZK('defi'));
 else if(y<.85||!merit){const f=free(SZK('tal'));s=f.length?pick(f):'b_parch'}
 else{const f=free(r()<.2?SZ_LEG:SZ_RARE),f2=free(SZ_RARE.concat(SZ_LEG));s=f.length?pick(f):f2.length?pick(f2):'b_parch'}
 return {xp,s}}
function szDefiOk(id,d){const c=ctx();try{if(id==='d_sess')return szMoved(d);const q=S.quests[d]||{},qd=qDone(q,c);
 if(id==='d_q4')return Object.values(qd).filter(Boolean).length>=4;if(id==='d_eau')return !!qd.eau;if(id==='d_pas')return !!qd.pas}catch(e){}return false}
/* XP gagnée grâce aux surprises (jamais de points de duel) */
function szBonus(){const t=today(),c=ctx(),got=szGot();let all=0,day=0;const add=(n,d)=>{all+=n;if(d===t)day+=n};
 const sess=doneLogs().map(l=>({t:l.doneAt||l.date+'T12:00',d:l.date})).concat(szActs().filter(a=>num(a.min)>=30).map(a=>({t:a.date+'T23:58',d:a.date}))).sort((a,b)=>a.t.localeCompare(b.t));
 const usedS=new Set(),usedJ=new Set();
 for(const g of got){const it=SZI[g.id];
  if(g.id==='b_parch'){const i=sess.findIndex((s,j)=>!usedS.has(j)&&s.t>g.at);if(i>=0){usedS.add(i);add(it.xp,sess[i].d)}}
  else if(g.id==='b_joker'){const ds=Object.keys(S.quests||{}).filter(d=>d>=g.date&&d<=t&&!usedJ.has(d)&&szNq(d,c)===3).sort();if(ds.length){usedJ.add(ds[0]);add(it.xp,ds[0])}}
  else if(it.k==='defi'&&szDefiOk(g.id,g.date))add(it.xp,g.date)}
 return {all,day}}
{const _x=xpCalc;xpCalc=function(){const r=_x();try{const b=szBonus();r.all+=b.all;r.day+=b.day}catch(e){}return r}}
/* icônes */
function szIco(id,sz){const it=SZI[id]||{},s=sz||46,u='sz'+id;
 if(it.k==='tal')return `<svg class="szi" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3v6" stroke="#f5c451" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="4" r="2.6" fill="none" stroke="#f5c451" stroke-width="2"/><path d="M13 14 Q24 7 35 14 L36 41 Q24 46 12 41 Z" fill="${it.c}" stroke="#1b1410" stroke-width="2.5"/><path d="M14 19 H34" stroke="#f5c451" stroke-width="2"/><text x="24" y="35" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="serif">${it.g}</text></svg>`;
 if(it.k==='aura')return `<svg class="szi${it.r===2?' leg':''}" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="${u}"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${it.c}"/><stop offset="1" stop-color="${it.c}" stop-opacity="0"/></radialGradient></defs><circle cx="24" cy="24" r="22" fill="url(#${u})"/>${it.r===2?'<path d="M24 6l3 12 12 3-12 3-3 12-3-12-12-3 12-3z" fill="#fff" opacity=".9"/>':'<circle cx="24" cy="24" r="7" fill="#fff" opacity=".85"/>'}</svg>`;
 if(it.k==='col')return `<svg class="szi" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 22 L24 9 L42 22" fill="none" stroke="#f5c451" stroke-width="3" stroke-linejoin="round"/><rect x="11" y="22" width="26" height="19" rx="2" fill="${it.c}" stroke="#1b1410" stroke-width="2.5"/><rect x="21" y="29" width="6" height="12" fill="#1b1410"/></svg>`;
 if(id==='b_parch')return `<svg class="szi" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect x="10" y="10" width="28" height="28" rx="3" fill="#f3e2b8" stroke="#1b1410" stroke-width="2.5"/><rect x="7" y="7" width="34" height="7" rx="3.5" fill="#b9783f" stroke="#1b1410" stroke-width="2.5"/><rect x="7" y="34" width="34" height="7" rx="3.5" fill="#b9783f" stroke="#1b1410" stroke-width="2.5"/><text x="24" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#6e4120" font-family="Inter,sans-serif">XP</text></svg>`;
 if(id==='b_joker')return `<svg class="szi" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="6" width="24" height="36" rx="4" fill="#fff" stroke="#1b1410" stroke-width="2.5" transform="rotate(-8 24 24)"/><path d="M24 16l2.6 5.4 5.9.8-4.3 4.1 1 5.9L24 29.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#8e5cff"/></svg>`;
 return `<svg class="szi" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#e53935" stroke="#1b1410" stroke-width="2.5"/><circle cx="24" cy="24" r="12" fill="#fff"/><circle cx="24" cy="24" r="5" fill="#e53935"/></svg>`}
/* aura portée par la créature */
const SZAK=()=>LK+'_aura2';
const szAura=()=>{try{const a=localStorage.getItem(SZAK());if(a===null){const g=szGot().filter(x=>SZI[x.id].k==='aura'&&szLive(x.id));return g.length?g[g.length-1].id:''}return a&&SZI[a]&&SZI[a].k==='aura'&&szLive(a)?a:''}catch(e){return ''}};
const szWear=id=>{try{if(id&&SZI[id]&&SZI[id].k==='aura')localStorage.setItem(SZAK(),id)}catch(e){}};
function szPaintAura(){const a=szAura();document.querySelectorAll('.szhalo').forEach(n=>n.remove());
 document.querySelectorAll('#app .sprbox > canvas,#app .sprbox > img,#dojo .djspr').forEach(n=>{n.classList.remove('szau','szleg','szzap');if(!a)return;
 n.classList.add('szau');if(a==='a_or')n.classList.add('szleg');if(a==='a_foudre')n.classList.add('szzap');n.style.setProperty('--au',SZI[a].c);
 const h=document.createElement('i');h.className='szhalo'+(SZI[a].r===2?' leg':'');h.style.setProperty('--au',SZI[a].c);
 if(n.classList.contains('djspr')){Object.assign(h.style,{left:n.offsetLeft+'px',top:n.offsetTop+'px',width:n.offsetWidth+'px',height:n.offsetHeight+'px'})}
 n.parentNode.insertBefore(h,n)})}
const szSyncCols=()=>{const own=szOwned();for(const id of SZK('col'))if(own.has(id)&&!DJC.some(x=>x[0]===SZI[id].c))DJC.splice(DJC.length-1,0,[SZI[id].c,SZI[id].n.replace('Dojo ','')])};
/* l'aura dans le duel : publiée dans la ligne duel (sans toucher à rev), affichée des deux côtés */
const SZ_OA={};
{const _d=duelMine;duelMine=function(){const r=_d.apply(this,arguments);try{const a=szAura();if(a){r.aura=a;r.auraEnd=szAuraEnd(a)}}catch(e){}return r}}
{const _s=setOpp;setOpp=function(d){try{SZ_OA[(OTHER&&OTHER.app)||'main']=d&&d.aura?{a:d.aura,e:+d.auraEnd||0}:null}catch(e){}return _s.apply(this,arguments)}}
if(typeof setOpp2==='function'){const _s2=setOpp2;setOpp2=function(d){try{SZ_OA.dar=d&&d.aura?{a:d.aura,e:+d.auraEnd||0}:null}catch(e){}return _s2.apply(this,arguments)}}
function szPaintVs(){document.querySelectorAll('.vs canvas,.vs img').forEach(n=>{let a='';
 const live=o=>o&&o.a&&o.e>Date.now()?o.a:'';
 if(n.hasAttribute('data-sza'))a=live({a:n.getAttribute('data-sza'),e:+n.getAttribute('data-sze')||0});
 else{const m=n.tagName==='IMG'&&(n.getAttribute('src')||'').match(/(?:^|\/)(fre|oli|dar)\d\.png$/);a=m&&m[1]!==APP?live(SZ_OA[m[1]]):szAura()}
 n.classList.toggle('szau',!!(a&&SZI[a]&&SZI[a].k==='aura'));if(a&&SZI[a])n.style.setProperty('--au',SZI[a].c)})}
{const _pa=paintAll;paintAll=function(){const r=_pa.apply(this,arguments);try{szPaintVs()}catch(e){}return r}}
{const _p=dojoPaint;dojoPaint=function(){const r=_p.apply(this,arguments);try{szPaintAura()}catch(e){}return r}}
{const _o=dojoOpen;dojoOpen=function(){try{szSyncCols()}catch(e){}const r=_o.apply(this,arguments);try{szPaintAura();const b=document.querySelector('#dojo .djbot');if(b&&!VIEW&&!b.querySelector('.szcb')){const n=szOwned(),k=SZ_COLL.filter(i=>n.has(i)).length;b.insertAdjacentHTML('beforeend',`<button class="szcb" data-sz="coll">🎒 Ma collection · ${k}/${SZ_COLL.length}</button>`)}}catch(e){}return r}}
/* ouverture du coffre (remplace le tirage au hasard simple) */
function szModal(o){let el=document.getElementById('rgc');if(el)el.remove();el=document.createElement('div');el.id='rgc';el.setAttribute('role','dialog');el.setAttribute('aria-label',o.gift?'Cadeau':'Coffre du jour');
 const it=o.item&&SZI[o.item],how=it?{aura:'Elle brille sur ta créature pendant 7 jours, visible aussi dans le duel.',col:'Choisis-la en bas de ton dojo ou dans ta collection.',tal:'Rangé dans ta collection (menu ☰).',bonus:'Il s’applique tout seul.',defi:'Le défi s’affiche sur ton accueil jusqu’à minuit.'}[it.k]:'',rv=it?`<div class="szrv${it.r===2?' leg':''}"><small>✨ SURPRISE · ${SZ_TIER(o.item)}</small><div class="szri">${szIco(o.item,64)}</div><b>${esc(it.n)}</b><p>${esc(it.d)}</p><p class="szhow">${how}</p></div>`:'';
 el.innerHTML=`<div class="rgcin"><div class="rgrays"></div><div class="rgstage">${rgChestSVG()}<div class="rgglow"></div>${Array.from({length:14},(_,i)=>`<i class="rgsp${i}" style="--a:${i*26}deg;--d:${(i%4)*.06}s"></i>`).join('')}</div>
 <div class="rgrw">${o.gift?`<div class="szgt">Un cadeau ${esc(o.from||'')}</div>${o.msg?`<p class="szmsg">« ${esc(o.msg)} »</p>`:''}`:`<div class="rgxp">+<span>0</span> XP</div><p>${esc(o.msg||'')}</p>`}${rv}<button class="btn gold" data-rg="close">${o.gift?'Merci !':'Merci maître'}</button></div></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('go'));
 setTimeout(()=>{el.classList.add('open');const s=el.querySelector('.rgxp span');if(!s)return;const t0=performance.now(),D=900;const f=t=>{const k=Math.min(1,(t-t0)/D);s.textContent=Math.round(o.xp*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},1300)}
rgOpenChest=async function(btn){if(btn)btn.disabled=true;const d=today(),dr=szDraw(d),chest={xp:dr.xp,at:new Date().toISOString()};if(dr.s)chest.s={id:dr.s};
 const q={...(S.quests[d]||{}),chest};S.quests={...S.quests,[d]:q};szWear(dr.s);try{await put('quests',d,q)}catch(e){}
 szModal({xp:dr.xp,msg:(RGCH.find(x=>x[0]===dr.xp)||RGCH[0])[1],item:dr.s})};
/* cartes de l'accueil : surprise du jour, défi, cadeau en attente */
{const _c=rgChest;rgChest=function(){let h=_c();if(VIEW||!h)return h;try{const d=today(),q=S.quests[d]||{},s=q.chest&&q.chest.s&&SZI[q.chest.s.id]?q.chest.s.id:'';
 if(!q.chest)h=h.replace('Maître Nezumi a quelque chose pour toi.','Maître Nezumi a quelque chose pour toi. Parfois, une surprise s’y cache.');
 else if(s){h=h.replace('un nouveau coffre t’attend demain.',`surprise : ${esc(SZI[s].n)}.`);if(SZI[s].k!=='defi'&&SZI[s].k!=='bonus')h=h.replace(/<\/small><\/div><\/div>$/,'</small></div><button class="btn ghost szsee" data-sz="coll">Voir</button></div>')}
 const df=[s].concat((Array.isArray(q.gift)?q.gift:[]).map(g=>g&&g.item)).filter(i=>i&&SZI[i]&&SZI[i].k==='defi');
 for(const id of df){const ok=szDefiOk(id,d);h+=`<div class="card szdf${ok?' ok':''}">${szIco(id,40)}<div><b>${esc(SZI[id].n)} · +${SZI[id].xp} XP</b><small>${esc(SZI[id].d)} ${ok?'Réussi ✓':'Avant minuit.'}</small></div></div>`}
 const p=szPending();if(p.length)h=`<div class="card szgift"><span class="szgb">🎁</span><div><b>${esc(OP_N)} t’a laissé une surprise</b><small>${p.length>1?p.length+' cadeaux t’attendent':'Elle t’attend dans ton coffre.'}</small></div><button class="btn gold" data-sz="gift">Ouvrir</button></div>`+h}catch(e){}return h}}
/* cadeaux d'Oli pour Fré : Oli écrit sa ligne state 'gift', Fré la lit (lecture croisée Fré ↔ Oli déjà autorisée) */
let SZ_IN=[],SZ_OUT=null,SZ_SEEN=null,SZ_T=0;
const szDelivered=()=>{const s=new Set();for(const q of Object.values(S.quests||{}))for(const g of (q&&Array.isArray(q.gift)?q.gift:[]))if(g&&g.id)s.add(g.id);return s};
const szPending=()=>{if(APP!=='fre')return [];const dv=szDelivered();return SZ_IN.filter(g=>g&&g.id&&g.to==='fre'&&!dv.has(g.id))};
async function szFetch(force){if(APP!=='fre'||VIEW||!SB||!OTHER)return;if(!force&&Date.now()-SZ_T<60000)return;SZ_T=Date.now();
 try{const {data}=await SB.from('state').select('data').eq('owner',OTHER.user_id).eq('key','gift').maybeSingle();const before=szPending().length;SZ_IN=(data&&data.data&&Array.isArray(data.data.list))?data.data.list:[];
  if(szPending().length!==before&&S.view==='home'&&!document.getElementById('rgc'))rerender()}catch(e){}}
setTimeout(()=>szFetch(1),2500);setInterval(()=>{if(document.visibilityState==='visible')szFetch()},120000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')szFetch()});
async function szOpenGift(btn){const g=szPending()[0];if(!g)return;if(btn)btn.disabled=true;const d=today(),at=new Date().toISOString();
 const q={...(S.quests[d]||{})};q.gift=(Array.isArray(q.gift)?q.gift:[]).concat([{id:g.id,item:g.item&&SZI[g.item]?g.item:'',msg:String(g.msg||'').slice(0,160),from:'oli',at}]);
 S.quests={...S.quests,[d]:q};szWear(g.item);try{await put('quests',d,q)}catch(e){}
 szModal({gift:1,from:DEOF.oli,msg:g.msg,item:g.item&&SZI[g.item]?g.item:''})}
const szSay=(t,ms)=>{const n=document.querySelector('#szc .szinfo,#szs .szinfo');if(n){n.textContent=t;n.classList.remove('flash');void n.offsetWidth;n.classList.add('flash')}else toast(t,ms)};
/* collection */
function szColl(){let el=document.getElementById('szc');const was=!!el;if(el)el.remove();el=document.createElement('div');el.id='szc';el.setAttribute('role','dialog');el.setAttribute('aria-label','Ma collection');
 const own=szOwned(),au=szAura(),col=djCol(),got=szGot();
 const cell=id=>{const it=SZI[id],o=own.has(id),on=(it.k==='aura'&&au===id)||(it.k==='col'&&col===it.c),ex=o&&it.k==='aura'&&!szLive(id),dl=o&&it.k==='aura'&&!ex?Math.max(1,Math.ceil((szAuraEnd(id)-Date.now())/864e5)):0;
  return `<button class="szcl${o?'':' lock'}${on?' on':''}${ex?' exp':''}" ${o?`data-sz="${ex?'exp':it.k==='aura'?'eq':it.k==='col'?'dc':'info'}" data-i="${id}"`:'data-sz="lock"'} aria-label="${o?esc(it.n):'À découvrir'}">${o?szIco(id,44):'<span>?</span>'}<em>${o?esc(it.n.replace(/^(Omamori|Aura|Dojo) (de la |de l’|du |d’|de )?/,'')):'???'}</em>${dl?`<i class="szdl">${dl} j</i>`:ex?'<i class="szdl">expirée</i>':''}</button>`};
 const bon=['b_parch','b_joker'].map(id=>[id,got.filter(g=>g.id===id).length]).filter(x=>x[1]);
 el.innerHTML=`<div class="rgveil" data-sz="cclose"></div><aside class="szsh"><button class="rgx" data-sz="cclose" aria-label="Fermer">✕</button><h2>Ma collection</h2><p class="szsub">Les surprises du coffre. Une aura brille 7 jours, puis peut retomber dans le coffre. Touche une aura ou une couleur pour l’équiper.</p><p class="szinfo" aria-live="polite"></p>
 <h3>Auras <small>${SZK('aura').filter(i=>own.has(i)).length}/${SZK('aura').length}</small></h3><div class="szg">${SZK('aura').map(cell).join('')}</div>
 <h3>Couleurs de dojo <small>${SZK('col').filter(i=>own.has(i)).length}/${SZK('col').length}</small></h3><div class="szg">${SZK('col').map(cell).join('')}</div>
 <h3>Omamoris <small>${SZK('tal').filter(i=>own.has(i)).length}/${SZK('tal').length}</small></h3><div class="szg">${SZK('tal').map(cell).join('')}</div>
 ${bon.length?`<h3>Bonus reçus</h3><p class="szsub">${bon.map(([id,n])=>`${n} × ${esc(SZI[id].n)}`).join(' · ')}</p>`:''}</aside>`;
 document.body.appendChild(el);if(was)el.classList.add('on','nt');else requestAnimationFrame(()=>el.classList.add('on'))}
/* Oli : déposer une surprise dans le coffre de Fré */
const szCanSend=()=>APP==='oli'&&!VIEW&&!!(SB&&ME&&OTHER&&OTHER.app==='fre');
async function szLoadOut(){try{const {data}=await SB.from('state').select('data').eq('owner',ME).eq('key','gift').maybeSingle();SZ_OUT=(data&&data.data&&Array.isArray(data.data.list))?data.data.list:[]}catch(e){SZ_OUT=SZ_OUT||[]}
 try{const {data}=await SB.from('quests').select('date,data').eq('owner',OTHER.user_id);const m={};for(const r of (data||[]))for(const g of ((r.data&&Array.isArray(r.data.gift))?r.data.gift:[]))if(g&&g.id)m[g.id]=r.date;SZ_SEEN=m}catch(e){SZ_SEEN=SZ_SEEN||{}}}
async function szSend(){let el=document.getElementById('szs');if(el)el.remove();el=document.createElement('div');el.id='szs';el.setAttribute('role','dialog');el.setAttribute('aria-label','Surprise pour '+OP_N);
 const grp=(t,ids)=>`<optgroup label="${t}">${ids.map(i=>`<option value="${i}">${esc(SZI[i].n)}</option>`).join('')}</optgroup>`;
 const paint=()=>{const L=(SZ_OUT||[]).slice().reverse().slice(0,8);el.querySelector('.szlist').innerHTML=L.length?L.map(g=>{const s=SZ_SEEN&&SZ_SEEN[g.id];return `<li><b>${g.item&&SZI[g.item]?esc(SZI[g.item].n):'Mot seul'}</b>${g.msg?` · « ${esc(g.msg)} »`:''}<small>${s?'Ouvert le '+s.slice(8,10)+'/'+s.slice(5,7)+' ✓':'En attente'}</small></li>`}).join(''):'<li class="mut">Aucune surprise envoyée pour l’instant.</li>'};
 el.innerHTML=`<div class="rgveil" data-sz="sclose"></div><aside class="szsh"><button class="rgx" data-sz="sclose" aria-label="Fermer">✕</button><h2>🎁 Surprise pour ${esc(OP_N)}</h2>
 <p class="szsub">Elle la trouvera sur son accueil, à côté du coffre du jour. Les surprises ne donnent jamais de points de duel.</p>
 <label class="szl">Ton mot <small>(facultatif, 160 caractères)</small><textarea id="szmsg" maxlength="160" rows="3" placeholder="Fière de toi pour cette semaine…"></textarea></label>
 <label class="szl">La surprise<select id="szit"><option value="">Aucune, juste le mot</option>${grp('Bonus de jeu',SZK('bonus'))}${grp('Défi 24 h (le jour où elle l’ouvre)',SZK('defi'))}${grp('Auras',SZK('aura'))}${grp('Couleurs de dojo',SZK('col'))}${grp('Omamoris',SZK('tal'))}</select></label>
 <p class="szinfo" aria-live="polite"></p><button class="btn gold full" data-sz="post">Déposer dans son coffre</button><h3>Déjà envoyées</h3><ul class="szlist"><li class="mut">Chargement…</li></ul></aside>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));await szLoadOut();paint();el._paint=paint}
async function szPost(btn){const msg=(document.getElementById('szmsg').value||'').trim().slice(0,160),item=document.getElementById('szit').value;
 if(!msg&&!item){szSay('Écris un mot ou choisis une surprise.');return}btn.disabled=true;
 try{if(SZ_OUT===null)await szLoadOut();const list=(SZ_OUT||[]).concat([{id:'g'+Date.now().toString(36),to:'fre',at:new Date().toISOString(),msg,item}]).slice(-40);
  const {error}=await SB.from('state').upsert({owner:ME,key:'gift',data:{list}},{onConflict:'owner,key'});if(error)throw error;SZ_OUT=list;
  document.getElementById('szmsg').value='';document.getElementById('szit').value='';const el=document.getElementById('szs');if(el&&el._paint)el._paint();szSay(`Surprise déposée. ${OP_N} la verra sur son accueil.`)}
 catch(e){szSay('Envoi impossible pour l’instant. Réessaie plus tard.')}btn.disabled=false}
{const _m=rgMenu;rgMenu=function(){const r=_m.apply(this,arguments);try{const dj=document.querySelector('#rgm [data-rg=dojo]');if(dj&&!VIEW){const n=szOwned(),k=SZ_COLL.filter(i=>n.has(i)).length;dj.insertAdjacentHTML('afterend',`<button class="rgmi" data-sz="coll"><span>🎒</span><div>Ma collection · ${k}/${SZ_COLL.length}<small>Auras, couleurs et omamoris du coffre</small></div></button>`)}}catch(e){}try{if(szCanSend()){const n=document.querySelector('#rgm [data-rg=nz]');if(n)n.insertAdjacentHTML('beforebegin',`<button class="rgmi" data-sz="send"><span>🎁</span><div>Surprise pour ${esc(OP_N)}<small>Glisse un mot ou un cadeau dans son coffre</small></div></button>`)}}catch(e){}return r}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sz]');if(!b)return;e.preventDefault();const a=b.dataset.sz,i=b.dataset.i;
 if(a==='gift')szOpenGift(b);
 else if(a==='coll'){const m=document.getElementById('rgm');if(m)m.remove();szColl()}
 else if(a==='cclose'){const el=document.getElementById('szc');if(el)el.remove()}
 else if(a==='eq'){try{localStorage.setItem(SZAK(),szAura()===i?'':i)}catch(x){}szColl();szPaintAura();try{szPaintVs();if(typeof pubDuel==='function')pubDuel()}catch(x){}szSay(szAura()?`${SZI[i].n} équipée.`:'Aura retirée.')}
 else if(a==='dc'){try{localStorage.setItem(DJK(),SZI[i].c)}catch(x){}szColl();djRepaint();szSay(`${SZI[i].n} appliqué.`)}
 else if(a==='exp')szSay(`${SZI[i].n} : expirée. Elle peut retomber dans le coffre du jour.`,3200);
 else if(a==='info'||a==='lock')szSay(a==='lock'?'À découvrir dans le coffre du jour.':`${SZI[i].n} : ${SZI[i].d}`,3200);
 else if(a==='send'){const m=document.getElementById('rgm');if(m)m.remove();szSend()}
 else if(a==='sclose'){const el=document.getElementById('szs');if(el)el.remove()}
 else if(a==='post')szPost(b)},true);
(()=>{const st=document.createElement('style');st.textContent=`
.sprbox canvas.szau,.sprbox img.szau,#dojo .djspr.szau{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 10px var(--au)) drop-shadow(0 0 22px var(--au));animation:szpulse 2.6s ease-in-out infinite}
@keyframes szpulse{50%{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 16px var(--au)) drop-shadow(0 0 36px var(--au))}}
.sprbox .szau.szleg,#dojo .szau.szleg{animation:szgold 2s ease-in-out infinite}@keyframes szgold{0%,100%{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 10px #ffd34d) drop-shadow(0 0 24px #ff9d00)}50%{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 18px #fff2b0) drop-shadow(0 0 40px #ffd34d)}}
.sprbox .szau.szzap,#dojo .szau.szzap{animation:szzap 1.7s steps(1) infinite}@keyframes szzap{0%,100%{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 8px #fff35c) drop-shadow(0 0 18px #ffe600)}40%{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 3px #fff) drop-shadow(0 0 30px #fff35c)}44%{filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)) drop-shadow(0 0 14px #fff35c) drop-shadow(0 0 22px #ffe600)}}
.szrv{margin:6px auto 14px;padding:12px 14px 10px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(245,196,81,.45);animation:szin .6s 1.9s both;max-width:300px}
.szrv.leg{border-color:#ffd34d;box-shadow:0 0 26px rgba(255,211,77,.45)}.szrv small{display:block;font:900 10.5px Inter,sans-serif;letter-spacing:.14em;color:#f5c451}
.szrv .szri{margin:6px auto 2px;width:64px;height:64px;animation:szspin 1.2s 2s ease-out both}.szrv b{display:block;color:#fff;font-size:17px}.szrv p{margin:2px 0 0!important;font-size:13px;color:#e7dcc8!important}
@keyframes szin{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}@keyframes szspin{from{transform:rotateY(180deg) scale(.6)}to{transform:none}}
.szgt{font-size:26px;font-weight:900;color:#f5c451;text-shadow:0 3px 0 #6e4120;margin-top:6px}.szmsg{font-style:italic;font-size:15px}
.card.szdf,.card.szgift{display:flex;align-items:center;gap:12px;padding:12px 14px}.card.szdf small,.card.szgift small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}
.card.szdf.ok{border-color:#2bb673}.card.szdf.ok b{color:#2bb673}.card.szgift{border-color:#f5c451;background:linear-gradient(135deg,rgba(245,196,81,.16),transparent 70%)}.card.szgift>div{flex:1}
.szgb{font-size:30px;animation:szbob 1.6s ease-in-out infinite}@keyframes szbob{50%{transform:translateY(-4px) rotate(-6deg)}}
.szcb{display:block;margin:10px auto 0;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.5);color:#fff;font:800 13px Inter,sans-serif;padding:9px 16px;border-radius:999px;cursor:pointer}
#szc,#szs{position:fixed;inset:0;z-index:9500}#szc .rgveil,#szs .rgveil{position:absolute;inset:0;background:rgba(0,0,0,.6)}
.szsh{position:absolute;left:0;right:0;bottom:0;max-height:86vh;overflow:auto;background:var(--card,#15161c);border-radius:20px 20px 0 0;padding:18px 16px 26px;transform:translateY(100%);transition:transform .3s}
#szc.on .szsh,#szs.on .szsh{transform:none}#szc.nt .szsh{transition:none}.szsh h2{margin:0 0 4px;font-size:20px}.szsh h3{margin:16px 0 8px;font-size:14px;letter-spacing:.06em;text-transform:uppercase}.szsh h3 small{color:var(--mut);font-weight:700}
.szsub{color:var(--mut);font-size:13px;margin:0}.szg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.szcl{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:12px;border:1px solid var(--line,#2a2b33);background:rgba(255,255,255,.03);color:inherit;cursor:pointer;font:inherit}
.szcl em{font-style:normal;font-size:10.5px;font-weight:700;text-align:center;line-height:1.15}.szcl.on{border-color:#f5c451;box-shadow:0 0 0 2px rgba(245,196,81,.35)}
.szcl.lock span{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.06);color:var(--mut);font-weight:900;font-size:18px}.szcl.lock em{color:var(--mut)}
.szhow{margin-top:6px!important;font-size:12px!important;color:#f5c451!important;font-weight:700}.btn.szsee{width:auto;padding:8px 14px;flex:none}
.szcl{position:relative}.szdl{font-style:normal;font-size:10px;font-weight:800;color:#f5c451}.szcl.exp{opacity:.5}.szcl.exp .szdl{color:var(--mut)}
.szinfo{min-height:18px;margin:8px 0 0;font-size:13px;font-weight:700;color:#f5c451}.szinfo.flash{animation:szin .35s both}
.vs .szau{filter:drop-shadow(0 0 5px var(--au)) drop-shadow(0 0 12px var(--au));animation:szvs 2.6s ease-in-out infinite}@keyframes szvs{50%{filter:drop-shadow(0 0 8px var(--au)) drop-shadow(0 0 18px var(--au))}}
.szhalo{position:absolute;pointer-events:none;z-index:0;left:50%;bottom:-6%;width:min(120%,240px);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--au) 85%,#fff) 0%,var(--au) 35%,transparent 100%);opacity:.6;animation:szhalo 2.6s ease-in-out infinite}
#dojo .szhalo{transform:none;bottom:auto;aspect-ratio:auto}.szhalo.leg{opacity:.75}
@keyframes szhalo{50%{opacity:1;transform:translateX(-50%) scale(1.06)}}#dojo .szhalo{animation-name:szhalo2}@keyframes szhalo2{50%{opacity:1}}
.sprbox .szau{position:relative;z-index:1}
.szi.leg{filter:drop-shadow(0 0 6px #ffd34d)}
.szl{display:block;margin:12px 0 0;font-weight:700;font-size:13px}.szl small{color:var(--mut);font-weight:600}
.szl textarea,.szl select{display:block;width:100%;margin-top:6px;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#2a2b33);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:15px;box-sizing:border-box}
.szsh .btn.full{margin-top:14px}.szlist{list-style:none;padding:0;margin:0}.szlist li{padding:9px 0;border-bottom:1px solid var(--line,#2a2b33);font-size:13px}.szlist li small{display:block;color:var(--mut)}`;document.head.appendChild(st)})();
