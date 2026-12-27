/* accueil2.js — l'accueil en 4 temps (27 déc.)
   1. La créature en grand, qui parle, avec la séance du jour dedans.
   2. La journée : quêtes + coffre sur une ligne, la liste se déplie (avec les défis de la semaine).
   3. Duel et voyage côte à côte.
   4. Une seule annonce à la fois.
   Les stats FOR/CAR/… passent dans Progrès. Rien n'est supprimé : tout est déplacé ou replié. */
const A2Q=()=>LK+'_a2q';
function a2Open(){try{return sessionStorage.getItem(A2Q())==='1'}catch(e){return false}}
function a2Crea(){try{return (typeof CREA!=='undefined'&&CREA[S.st.lvl])||''}catch(e){return ''}}
/* ce que dit la créature : son état du jour, jamais deux fois la même phrase de suite */
function a2Line(){try{const t=today(),day=Math.floor(Date.parse(t+'T12:00:00')/864e5),me=(typeof ME_N!=='undefined'&&ME_N)||'',op=(typeof OP_N!=='undefined'&&OP_N)||'';
 if(typeof j1Day==='function'&&j1Day())return `Salut ${me} ! C’est moi, ${a2Crea()}. On fait notre première séance ensemble ?`;
 const td=doneLogs().some(l=>l.date===t);
 if(td)return ['Séance faite ! J’ai déjà grandi un peu.','On l’a fait ! Ce soir, on récupère.','Bien joué. Demain, on remet ça ?'][day%3];
 let d=0;try{const w=duelWeek(wkStart(t)),m=w.f||w.m;d=m.t-w.o.t}catch(e){}
 const n=typeof rgNext==='function'?rgNext():null,dow=new Date(t+'T12:00').getDay();
 if(!n)return 'Semaine bouclée ! Aujourd’hui, on se repose et on fait nos quêtes.';
 if(n.dr)return 'Notre séance n’est pas finie… On la termine ?';
 if(d<0&&(dow===0||dow>=4))return `${op} mène de ${-d} points… On se rattrape aujourd’hui ?`;
 if(d>0&&day%2)return `On mène de ${d} points contre ${op}. On garde le rythme ?`;
 const nm=(P[n.d]&&P[n.d].n)||'';
 return [`Prêt${typeof FEM!=='undefined'&&FEM?'e':''} pour la séance ${nm} ?`,'Je sens que je vais grandir aujourd’hui.','Une séance, et je deviens plus fort. On y va ?'][day%3]}catch(e){return ''}}
function a2Layout(){if(VIEW||S.view!=='home')return;const w=document.querySelector('#app .wrap');if(!w)return;
 const P0=w.querySelector(':scope > .panel');if(!P0)return;
 const kids=[...w.children];if(w.dataset.a2&&!kids.some(k=>!k.dataset.a2k))return;
 w.dataset.a2='1';
 const mark=el=>{if(el)el.dataset.a2k='1';return el};
 /* le jour du programme rejoint la barre du haut */
 const dy=w.querySelector(':scope > .day'),top=w.querySelector(':scope > .top');
 if(dy){const tx=dy.innerText.replace(/\s+/g,' ').trim();dy.remove();if(top&&!top.querySelector('.a2day'))top.insertAdjacentHTML('beforeend',`<span class="pill a2day">${esc(tx.replace('JOUR','Jour'))}</span>`)}
 /* 1. la créature */
 mark(top);mark(P0);P0.classList.add('a2hero');
 if(!P0.querySelector('.a2say')){const L=a2Line();if(L)P0.insertAdjacentHTML('beforeend',`<div class="a2say"><b>${esc(a2Crea())}</b><p>${esc(L)}</p></div>`)}
 const cta=w.querySelector(':scope > .rgcta');if(cta){P0.appendChild(cta)}
 const love=w.querySelector(':scope > .card.love');let motd=false;try{motd=APP==='fre'&&typeof motLive==='function'&&motLive()}catch(e){}
 if(love&&!motd){const p=love.querySelector('p');if(p&&!P0.querySelector('.a2tip'))P0.insertAdjacentHTML('beforeend',`<p class="a2tip">${esc(p.innerText)}</p>`);love.remove()}
 const dec=w.querySelector(':scope > .rgdec');if(dec){dec.remove();if(!P0.querySelector('.a2dec'))P0.insertAdjacentHTML('beforeend',`<button class="a2dec" data-act="start" data-d="DEC">Pas prêt pour la salle ? <u>Séance découverte, 20 min au salon</u></button>`)}
 let after=P0;const put=el=>{if(!el)return;after.insertAdjacentElement('afterend',el);mark(el);after=el};
 if(love&&motd)put(love);
 /* 2. la journée : quêtes + coffre, la liste se replie */
 const day=w.querySelector(':scope > .rgday'),chest=w.querySelector(':scope > .rgchest');
 if(day){put(day);
  if(!day.querySelector('.a2tog')){const h=day.querySelector('.rgdh');if(h){
   const op=!!(chest&&chest.classList.contains('opened'));
   h.insertAdjacentHTML('beforeend',`<div class="a2ch rgchest${op?' opened':''}">${op?`<span>🎁 ✓</span>`:`<button class="btn gold" data-rg="chest" aria-label="Ouvrir le coffre du jour">🎁</button>`}<small>Coffre</small></div>`);
   day.insertAdjacentHTML('beforeend',`<button class="a2tog" data-a2="q" aria-expanded="${a2Open()}">${a2Open()?'Replier':'Voir et cocher mes quêtes'} <span>${a2Open()?'▴':'▾'}</span></button><div class="a2q${a2Open()?' on':''}"></div>`)}}
  const box=day.querySelector('.a2q');
  if(box)w.querySelectorAll(':scope > .qcard,:scope > .chsec,:scope > p.xs.mut').forEach(el=>box.appendChild(el));
  if(chest)chest.remove()}
 /* 3. duel et voyage côte à côte */
 const du=w.querySelector(':scope > .rgduel'),vo=w.querySelector(':scope > .voyc');
 if(du||vo){let g=w.querySelector(':scope > .a2tiles');if(!g){g=document.createElement('div');g.className='a2tiles'}put(g);
  if(du){du.classList.add('a2t');g.appendChild(du);try{const w2=duelWeek(wkStart(today())),m=w2.f||w2.m,d=m.t-w2.o.t,op=OP_N;
   du.innerHTML=`<small class="a2k">⚔ DUEL</small><b class="a2big">${m.t} <span>–</span> ${w2.o.t}</b><small>${typeof j1Day==='function'&&j1Day()&&m.t===0?`Ta 1<sup>re</sup> séance te lance dans la course`:d>0?`Tu mènes de ${d} pts`:d<0?`${esc(op)} mène de ${-d} pts`:`Égalité avec ${esc(op)}`}</small><small class="a2s">Fin dimanche · voir ›</small>`}catch(e){}}
  if(vo){vo.classList.add('a2t');g.appendChild(vo);try{const bk=voyBlock(voyCurK()),R=vo.querySelector('.voyt b'),rn=R?R.textContent:'Voyage',j1=typeof j1Day==='function'&&j1Day(),pc=Math.min(100,Math.round(bk.done/Math.max(1,bk.need)*100));
   vo.innerHTML=`<small class="a2k">🗺 VOYAGE</small><b class="a2rg">${esc(rn)}</b>${j1?`<small>Un gardien dort… il se réveille demain.</small>`:bk.win?`<small>${esc(bk.B.n)} vaincu !</small>`:`<small>${esc(bk.B.n)}</small><i class="voyb"><i style="width:${pc}%"></i></i><small class="a2s">${bk.done}/${bk.need} séances · ${bk.left} j</small>`}`}catch(e){}}}
 w.querySelectorAll(':scope > .hwlink').forEach(el=>mark(el));
 /* 4. une seule annonce : la première carte qui reste, les autres attendent */
 let first=true;[...w.children].forEach(el=>{if(el.dataset.a2k||el.classList.contains('ver'))return;
  if(el.classList.contains('card')){el.classList.add('a2ann');if(first){put(el);first=false}else{el.classList.add('a2wait');mark(el)}}else mark(el)});
 const ver=w.querySelector(':scope > .ver');if(ver){w.appendChild(ver);mark(ver)}}
function a2Expand(on,b){b=b||document.querySelector('#app [data-a2=q]');if(!b)return;const box=b.nextElementSibling;if(on==null)on=!box.classList.contains('on');box.classList.toggle('on',on);
 try{sessionStorage.setItem(A2Q(),on?'1':'0')}catch(x){}b.setAttribute('aria-expanded',on);b.innerHTML=`${on?'Replier':'Voir et cocher mes quêtes'} <span>${on?'▴':'▾'}</span>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a2=q]');if(!b)return;e.preventDefault();a2Expand(null,b)});
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{a2Layout()}catch(e){try{elLog('Accueil : '+e.message,'ui','a2')}catch(_){}}return x}}
setInterval(()=>{try{a2Layout()}catch(e){}},1200);
/* Progrès : les 5 forces de la créature */
if(typeof vSuivi==='function'){const _s=vSuivi;vSuivi=function(){let h=_s.apply(this,arguments);try{if(h.includes('a2stats'))return h;const t=document.createElement('div');t.innerHTML=vHome();const st=t.querySelector('.stats'),ib=t.querySelector('.infob');
 if(st){const blk=`<div class="card a2stats"><h3 style="margin:0 0 10px">Les forces de ${esc(a2Crea()||'ta créature')}</h3>${st.outerHTML}${ib?ib.outerHTML:''}</div>`;const i=h.indexOf('</div>',h.indexOf('<div class="top">'));h=i<0?h+blk:h.slice(0,i+6)+blk+h.slice(i+6)}}catch(e){}return h}}
(()=>{const st=document.createElement('style');st.textContent=`
#app .a2hero .stats,#app .a2hero .infob{display:none}
#app .a2hero{padding-bottom:14px}
.a2day{margin-left:auto}
.a2say{position:relative;margin:12px 0 0;padding:10px 14px;border-radius:14px 14px 14px 4px;background:rgba(10,10,16,.78);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.a2say::after{content:'';position:absolute;right:46px;top:-8px;width:14px;height:14px;background:rgba(10,10,16,.78);border-left:1px solid rgba(255,255,255,.16);border-top:1px solid rgba(255,255,255,.16);transform:rotate(45deg)}
.a2say b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--acc2,#f5c451)}.a2say p{margin:3px 0 0;font-size:15px;line-height:1.35}
#app .a2hero .rgcta{margin:12px 0 0}
.a2tip{margin:10px 2px 0;font-size:12.5px;line-height:1.4;opacity:.72;font-style:italic}
.a2dec{display:block;width:100%;margin:8px 0 0;background:none;border:0;color:inherit;opacity:.8;font:500 12.5px Inter,sans-serif;text-align:center;cursor:pointer;padding:6px}
.rgday .rgdh{display:flex;align-items:center;gap:12px}.rgday .rgdh>div:nth-child(2){flex:1;min-width:0}
.a2ch{flex:none;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;min-height:0!important}.a2ch .btn{width:52px;height:52px;padding:0;font-size:24px;border-radius:14px}.a2ch{display:flex!important;flex-direction:column;align-items:center}.a2ch span{display:block;font-size:15px;opacity:.75}.a2ch small{display:block;font-size:10.5px;opacity:.7;margin-top:3px;letter-spacing:.05em}
.a2tog{display:flex;justify-content:center;gap:6px;width:100%;margin:10px 0 0;padding:10px;border-radius:12px;border:1px solid var(--line);background:none;color:inherit;font:600 13.5px Inter,sans-serif;cursor:pointer}
.a2q{display:none;margin-top:10px}.a2q.on,body:has(#nz) .a2q{display:block}
.a2tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.a2tiles .a2t{margin:0!important;min-width:0;height:100%;padding:12px!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:6px!important;text-align:left}
.a2tiles small{display:block;font-size:12px;line-height:1.3;opacity:.85}.a2tiles .a2k{font-size:10.5px;letter-spacing:.1em;font-weight:800;opacity:.65}.a2tiles .a2s{opacity:.6;font-size:11px}
.a2big{font:700 26px/1.1 Oswald,Inter,sans-serif}.a2big span{opacity:.5}.a2rg{font-size:15px;line-height:1.2}.a2tiles .voyb{margin:2px 0 0}
.a2wait{display:none!important}
#app .wrap[data-a2]>.hwlink{display:none}
.a2stats .stats{margin:0}`;document.head.appendChild(st)})();
