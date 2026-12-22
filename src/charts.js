/* ---------- courbes de progression (selon le programme de la créature) ---------- */
const VZC=ME_C,VZO=OP_C;
const VZME=ME_N,VZOP=OP_N;
const VZPROG=APP==='gym'?{n:'Programme '+GPR.G.n,c:[...Object.values(P).filter(d=>d.ex.length&&!/^(CO|MO)/.test(d.ex[0].id)).slice(0,3).map(d=>({t:(VAR[d.ex[0].v[0]]||{n:d.ex[0].id}).n,k:d.ex[0].id})),{t:'Séances par semaine',ty:'sess'},{t:'Duel contre l’Ombre',ty:'duel'}]}
 :APP==='dar'?{n:'Programme Maison · Haltères',c:[{t:'Goblet squat',k:'d_gsq'},{t:'Développé au sol',k:'d_fp'},{t:'Soulevé de terre roumain',k:'d_rdl'},{t:'Séances par semaine',ty:'sess'},{t:'Duel',ty:'duel'}]}
 :APP==='fre'?{n:'Programme Fessiers · Taureau',c:[{t:'Hip thrust',k:'ht'},{t:'Presse',k:'press'},{t:'Soulevé de terre roumain',k:'rdl'},{t:'Cardio par semaine',ty:'cardio'},{t:'Séances par semaine',ty:'sess'},{t:'Duel',ty:'duel'}]}
 :{n:'Programme Force · Loup',c:[{t:'Squat',k:'sq'},{t:'Développé couché',k:'dc'},{t:'Soulevé de terre',k:'dl'},{t:'Total des 3',ty:'total'},{t:'Palier kettlebell',ty:'kb'},{t:'Course par semaine',ty:'run'},{t:'Séances par semaine',ty:'sess'},{t:'Duel',ty:'duel'}]};
const VZD={};let VZN=0;
const vzDay=d=>new Date(d+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'}).replace('.','');
const vzF=(v,dp=0)=>fr(Math.round(v*10**dp)/10**dp);
function vzE1(k){const ls=doneLogs().filter(l=>l.ex&&l.ex[k]&&!l.ex[k].alt).sort((a,b)=>lkey(a).localeCompare(lkey(b)));let mx=0;const o=[];
 for(const l of ls){const ss=doneSets(l.ex[k]).filter(s=>num(s.kg)>0&&num(s.reps)>0);if(!ss.length)continue;const s=ss.reduce((a,b)=>setE1(b)>setE1(a)?b:a),e=setE1(s);const hv=ss.reduce((a,b)=>num(b.kg)>num(a.kg)||(num(b.kg)===num(a.kg)&&num(b.reps)>num(a.reps))?b:a);o.push({d:l.date,v:e,kg:num(s.kg),r:num(s.reps),o:num(hv.kg),or:num(hv.reps),rec:mx>0&&e>mx+.5});mx=Math.max(mx,e)}return o}
function vzWeeks(n=8){const w0=wkStart(today()),o=[];const f=doneLogs().map(l=>l.date).sort()[0];const s=f?wkStart(f):w0;for(let i=n-1;i>=0;i--){const w=iso(new Date(new Date(w0+'T12:00').getTime()-i*7*864e5));if(w>=s||i<4)o.push(w)}return o}
const vzInW=(d,ws)=>{const we=iso(new Date(new Date(ws+'T12:00').getTime()+7*864e5));return d>=ws&&d<we};
function vzWeekly(ty){const W=vzWeeks();return W.map(ws=>{const ls=doneLogs().filter(l=>vzInW(l.date,ws));
 if(ty==='sess')return {d:ws,v:ls.length};
 if(ty==='cardio')return {d:ws,v:ls.reduce((a,l)=>a+(l.cardio||[]).filter(c=>c.m!=='Sled').reduce((x,c)=>x+(num(c.q)||0),0),0)};
 if(ty==='run'){const ch=((S.quests[ws]||{}).ch)||{};return {d:ws,v:Math.round((ls.reduce((a,l)=>a+(l.cardio||[]).filter(c=>c.m==='Tapis'||c.m==='Course').reduce((x,c)=>x+chKm(c),0),0)+(num(ch.runx)||0))*10)/10,tg:typeof chRunTarget==='function'?chRunTarget(Math.max(1,Math.round((new Date(ws+'T12:00')-new Date('2026-12-07T12:00'))/(7*864e5))+1)):null}}
 if(ty==='duel'){const w=duelWeek(ws);const me=w.f||w.m;return {d:ws,v:me.t,o:w.o.t}}})}

function vzTotal(){const K=['sq','dc','dl'],best={};let mx=0;const o=[];
 const ls=doneLogs().filter(l=>l.ex&&K.some(k=>l.ex[k]&&!l.ex[k].alt)).sort((a,b)=>lkey(a).localeCompare(lkey(b)));
 for(const l of ls){for(const k of K){const e=l.ex[k];if(!e||e.alt)continue;const ss=doneSets(e).filter(s=>num(s.kg)>0&&num(s.reps)>0);if(!ss.length)continue;best[k]=Math.max(best[k]||0,...ss.map(setE1))}
  if(K.every(k=>best[k])){const v=K.reduce((a,k)=>a+best[k],0);if(o.length&&o[o.length-1].d===l.date)o.pop();o.push({d:l.date,v,sq:best.sq,dc:best.dc,dl:best.dl,rec:mx>0&&v>mx+.5});mx=Math.max(mx,v)}}return o}
function vzKB(){const o=[];const ls=doneLogs().filter(l=>l.ex).sort((a,b)=>lkey(a).localeCompare(lkey(b)));
 for(const l of ls){for(let i=3;i>=0;i--){const e=l.ex['kb'+i];if(!e||e.alt)continue;const ss=doneSets(e);if(!ss.length)continue;o.push({d:l.date,v:KB_W[i],r:Math.max(...ss.map(s=>num(s.reps)||0)),rec:o.length>0&&KB_W[i]>o[o.length-1].v});break}}return o}
/* courbe lissée monotone */
function vzPath(P){if(P.length<2)return '';let d=`M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],cx=(x0+x1)/2;d+=` C${cx.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}return d}
function vzTicks(mn,mx,n=3){const r=mx-mn||1,st=Math.pow(10,Math.floor(Math.log10(r/n))),m=[1,2,2.5,5,10].map(x=>x*st).find(x=>r/x<=n+.5)||st*10;const a=Math.floor(mn/m)*m,o=[];for(let v=a;v<=mx+m*.01;v+=m)o.push(Math.round(v*100)/100);if(o.length<2)o.push(a+m);return o}
const VW=340,VH=150,PL=34,PR=44,PT=14,PB=24;
function vzLine(id,pts,col,opt={}){/* pts:[{d,v,...}] ; opt.o: second series values */
 const two=!!opt.two,vals=pts.map(p=>p.v).concat(two?pts.map(p=>p.o):[]);let mn=Math.min(...vals),mx=Math.max(...vals);if(opt.zero){mn=0;mx=Math.max(mx,100)}{const need=Math.max(mx*.08,2);if(!opt.zero&&mx-mn<need){const c=(mx+mn)/2;mn=c-need/2;mx=c+need/2}}if(mn===mx){mn-=1;mx+=1}const pad=(mx-mn)*.12;mn=opt.zero?0:mn-pad;mx+=pad;
 const T=vzTicks(mn,mx);mn=Math.min(mn,T[0]);mx=Math.max(mx,T[T.length-1]);
 const X=i=>PL+(pts.length<2?0.5:i/(pts.length-1))*(VW-PL-PR),Y=v=>PT+(1-(v-mn)/(mx-mn))*(VH-PT-PB);
 const A=pts.map((p,i)=>[X(i),Y(p.v)]),B=two?pts.map((p,i)=>[X(i),Y(p.o)]):null,L=A[A.length-1];
 const grid=T.map(t=>`<line x1="${PL}" x2="${VW-PR+6}" y1="${Y(t)}" y2="${Y(t)}" class="vzg"/><text x="${PL-6}" y="${Y(t)+3.5}" class="vzt" text-anchor="end">${vzF(t,t%1?1:0)}</text>`).join('');
 const xl=[0,Math.floor((pts.length-1)/2),pts.length-1].filter((v,i,a)=>a.indexOf(v)===i).map(i=>`<text x="${X(i)}" y="${VH-6}" class="vzt" text-anchor="${i===0?'start':i===pts.length-1?'end':'middle'}">${vzDay(pts[i].d)}</text>`).join('');
 const gid='vg'+id;
 const area=!two&&A.length>1?`<path d="${vzPath(A)} L${L[0]} ${VH-PB} L${A[0][0]} ${VH-PB}Z" fill="url(#${gid})"/>`:'';
 const stars=pts.map((p,i)=>p.rec?`<path d="${vzStar(A[i][0],A[i][1],7)}" fill="#f5c451" stroke="var(--card)" stroke-width="2"/>`:'').join('');
 const end=(P,c,v,lab)=>`<circle cx="${P[0]}" cy="${P[1]}" r="5" fill="${c}" stroke="var(--card)" stroke-width="2"/><text x="${P[0]+9}" y="${P[1]+4}" class="vzv">${lab}</text>`;
 return `<svg class="vz" viewBox="0 0 ${VW} ${VH}" data-vz="${id}" role="img" aria-label="${esc(opt.al||'')}"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
 ${grid}${xl}${area}${two&&B.length>1?`<path d="${vzPath(B)}" fill="none" stroke="${VZO}" stroke-width="2" stroke-linecap="round" opacity=".9"/>`:''}
 ${A.length>1?`<path d="${vzPath(A)}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`:''}${stars}
 ${two&&B?(()=>{const q=B[B.length-1].slice();if(Math.abs(q[1]-L[1])<14)q[1]=L[1]+(q[1]>=L[1]?14:-14);return `<circle cx="${B[B.length-1][0]}" cy="${B[B.length-1][1]}" r="5" fill="${VZO}" stroke="var(--card)" stroke-width="2"/><text x="${q[0]+9}" y="${q[1]+4}" class="vzv">${opt.olab!=null?opt.olab+vzF(pts[pts.length-1].o,pts[pts.length-1].o%1?1:0):VZOP+' '+pts[pts.length-1].o}</text>`})():''}${end(L,col,0,opt.endLab||vzF(pts[pts.length-1].v))}
 <line class="vzx" x1="0" x2="0" y1="${PT}" y2="${VH-PB}"/><circle class="vzdot" r="5" fill="${col}" stroke="var(--card)" stroke-width="2"/>${two?`<circle class="vzdot2" r="4.5" fill="${VZO}" stroke="var(--card)" stroke-width="2"/>`:''}
 <rect x="0" y="0" width="${VW}" height="${VH}" fill="transparent" class="vzhit"/></svg>`}
function vzStar(x,y,r){let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1)}return d+'Z'}
function vzBars(id,pts,col,opt={}){const vals=pts.map(p=>p.v).concat(pts.map(p=>p.tg||0)).concat([opt.target||0]);let mx=Math.max(1,...vals)*1.15;const T=vzTicks(0,mx);mx=Math.max(mx,T[T.length-1]);
 const bw=Math.min(22,(VW-PL-PR)/pts.length*.62),X=i=>PL+(i+.5)*(VW-PL-PR)/pts.length,Y=v=>PT+(1-v/mx)*(VH-PT-PB),b0=VH-PB;
 const grid=T.map(t=>`<line x1="${PL}" x2="${VW-PR+6}" y1="${Y(t)}" y2="${Y(t)}" class="vzg"/><text x="${PL-6}" y="${Y(t)+3.5}" class="vzt" text-anchor="end">${vzF(t,t%1?1:0)}</text>`).join('');
 const bars=pts.map((p,i)=>{const h=Math.max(0,b0-Y(p.v)),x=X(i)-bw/2,cur=i===pts.length-1,r=Math.min(4,h);
  return h>0?`<path d="M${x} ${b0} V${b0-h+r} Q${x} ${b0-h} ${x+r} ${b0-h} H${x+bw-r} Q${x+bw} ${b0-h} ${x+bw} ${b0-h+r} V${b0}Z" fill="${col}" opacity="${cur?1:.55}"/>`:`<rect x="${x}" y="${b0-2}" width="${bw}" height="2" fill="${col}" opacity=".35"/>`}).join('');
 const xl=pts.map((p,i)=>i%2===(pts.length-1)%2?`<text x="${X(i)}" y="${VH-6}" class="vzt" text-anchor="middle">${vzDay(p.d)}</text>`:'').join('');
 const tgs=pts.some(p=>p.tg)?(()=>{const P=pts.map((p,i)=>[X(i),Y(p.tg||0)]);return `<path d="M${P.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join(' L')}" fill="none" class="vzref"/><text x="${VW-PR+8}" y="${P[P.length-1][1]+3.5}" class="vzt">objectif</text>`})():'';
 const tl=opt.target?`<line x1="${PL}" x2="${VW-PR+6}" y1="${Y(opt.target)}" y2="${Y(opt.target)}" class="vzref"/><text x="${VW-PR+8}" y="${Y(opt.target)+3.5}" class="vzt">${esc(opt.tlab||'objectif')}</text>`:'';
 const last=pts[pts.length-1];const lv=`<text x="${X(pts.length-1)}" y="${Math.min(Y(last.v),b0)-6}" class="vzv" text-anchor="middle">${vzF(last.v,last.v%1?1:0)}</text>`;
 return `<svg class="vz" viewBox="0 0 ${VW} ${VH}" data-vz="${id}" role="img" aria-label="${esc(opt.al||'')}">${grid}${tl}${bars}${tgs}${xl}${lv}<rect x="0" y="0" width="${VW}" height="${VH}" fill="transparent" class="vzhit"/></svg>`}
function vzCard(c){const id=++VZN;let head='',sub='',svg='',rows=[],empty='';
 if(c.k){const p=vzE1(c.k);if(p.length<2){empty=p.length?`1 séance enregistrée (${vzF(p[0].kg)} kg × ${p[0].r}). La courbe démarre à la prochaine.`:'Pas encore de séance sur cet exercice.'}
  else{const a=p[0].v,z=p[p.length-1].v,dl=z-a,rc=p.filter(x=>x.rec).length;head=`${vzF(z)} kg`;sub=`force estimée · ${dl>=0?'+':''}${vzF(dl)} kg depuis le ${vzDay(p[0].d)}${rc?` · ${rc} record${rc>1?'s':''} ★`:''}`;
   const ra=p[0].o,rz=p[p.length-1].o,rm=Math.max(...p.map(x=>x.o));sub+=`<br>charge réelle la plus lourde : ${vzF(ra,ra%1?1:0)} → ${vzF(rz,rz%1?1:0)} kg${rm>rz?` (record ${vzF(rm,rm%1?1:0)} kg)`:''}`;
   VZD[id]={ty:'l',two:1,pts:p,tip:x=>`<b>${vzDay(x.d)}</b><br><i class="vzk" style="background:${VZC}"></i>force estimée ${vzF(x.v)} kg (${vzF(x.kg,1)} × ${x.r})<br><i class="vzk" style="background:${VZO}"></i>charge réelle ${vzF(x.o,1)} kg × ${x.or}${x.rec?'<br>★ record':''}`};svg=vzLine(id,p,VZC,{two:1,olab:'',al:`${c.t} : force estimée de ${vzF(a)} à ${vzF(z)} kg, charge réelle de ${vzF(ra)} à ${vzF(rz)} kg`,endLab:vzF(z)})+`<div class="vzleg"><span><i style="background:${VZC}"></i>force estimée</span><span><i style="background:${VZO}"></i>charge réelle la plus lourde</span></div>`;rows=p.map(x=>[vzDay(x.d),`${vzF(x.o,1)} × ${x.or}`,`${vzF(x.v)} kg`])}}
 else if(c.ty==='total'){const p=vzTotal();if(p.length<2)empty=p.length?`Premier total : ${vzF(p[0].v)} kg. La courbe démarre à la prochaine séance.`:'Il faut au moins une séance de squat, de développé couché et de soulevé de terre.';
  else{const a=p[0].v,z=p[p.length-1].v;head=`${vzF(z)} kg`;sub=`squat + développé couché + soulevé de terre (force estimée) · ${z-a>=0?'+':''}${vzF(z-a)} kg depuis le ${vzDay(p[0].d)}`;
   VZD[id]={ty:'l',pts:p,tip:x=>`<b>${vzDay(x.d)}</b><br>Total ${vzF(x.v)} kg<br>squat ${vzF(x.sq)} · couché ${vzF(x.dc)} · terre ${vzF(x.dl)}${x.rec?'<br>★ record':''}`};svg=vzLine(id,p,VZC,{al:`Total des 3 : de ${vzF(a)} à ${vzF(z)} kg`});rows=p.map(x=>[vzDay(x.d),`${vzF(x.sq)} / ${vzF(x.dc)} / ${vzF(x.dl)}`,`${vzF(x.v)} kg`])}}
 else if(c.ty==='kb'){const p=vzKB(),L=S.lad||0;head=`${KB_W[L]} kg`;sub=`palier ${L+1} sur 4${L<3?` · prochain : swing à ${KB_W[L+1]} kg`:' · palier maximum'}`;
  if(p.length<2)empty=p.length?`1 séance de swing enregistrée (${p[0].v} kg × ${p[0].r}). La courbe démarre à la prochaine.`:'Pas encore de swing enregistré.';
  else{VZD[id]={ty:'l',pts:p,tip:x=>`<b>${vzDay(x.d)}</b><br>swing ${x.v} kg × ${x.r}${x.rec?'<br>★ nouveau palier':''}`};svg=vzLine(id,p,VZC,{al:'Charge au swing kettlebell',endLab:`${p[p.length-1].v} kg`});rows=p.map(x=>[vzDay(x.d),`${x.v} kg × ${x.r}`,`palier ${KB_W.indexOf(x.v)+1}`])}}
 else if(c.ty==='duel'){const p=vzWeekly('duel');const me=p.reduce((a,x)=>a+(x.v>x.o?1:0),0),op=p.reduce((a,x)=>a+(x.o>x.v?1:0),0);head=`${me} – ${op}`;sub=`semaines gagnées sur les ${p.length} dernières · ${VZME} contre ${VZOP}`;
  VZD[id]={ty:'l',two:1,pts:p,tip:x=>`<b>Semaine du ${vzDay(x.d)}</b><br><i class="vzk" style="background:${VZC}"></i>${VZME} ${x.v} pts<br><i class="vzk" style="background:${VZO}"></i>${VZOP} ${x.o} pts`};svg=vzLine(id,p,VZC,{two:1,zero:1,al:'Points de duel par semaine',endLab:`${VZME} ${p[p.length-1].v}`});rows=p.map(x=>[vzDay(x.d),x.v,x.o]);
  svg+=`<div class="vzleg"><span><i style="background:${VZC}"></i>${VZME}</span><span><i style="background:${VZO}"></i>${VZOP}</span></div>`}
 else{const p=vzWeekly(c.ty),u=c.ty==='run'?'km':c.ty==='cardio'?'min':(cur=>'séance'+((cur&&cur.v>1)?'s':''))(p[p.length-1]),cur=p[p.length-1],avg=p.slice(0,-1).reduce((a,x)=>a+x.v,0)/Math.max(1,p.length-1);
  head=`${vzF(cur.v,cur.v%1?1:0)} ${u}`;sub=c.ty==='run'?`cette semaine · objectif ${vzF(cur.tg||0,1)} km · cap semi puis marathon`:`cette semaine · moyenne ${vzF(avg,1)} sur les ${p.length-1} précédentes`;
  VZD[id]={ty:'b',pts:p,tip:x=>`<b>Semaine du ${vzDay(x.d)}</b><br>${vzF(x.v,x.v%1?1:0)} ${u}${x.tg?`<br>objectif ${vzF(x.tg,1)} km`:''}`};
  svg=vzBars(id,p,VZC,{target:c.ty==='sess'?3:0,tlab:'3 / sem',al:`${c.t} sur 8 semaines`});rows=p.map(x=>[vzDay(x.d),`${vzF(x.v,1)} ${u}`].concat(c.ty==='run'?[`${vzF(x.tg||0,1)} km`]:[]))}
 const th=c.k?['Date','Charge réelle','Force estimée']:c.ty==='total'?['Date','Squat / couché / terre','Total']:c.ty==='kb'?['Date','Swing','Palier']:c.ty==='duel'?['Semaine',VZME,VZOP]:c.ty==='run'?['Semaine','Distance','Objectif']:['Semaine','Total'];
 return `<div class="vzc"><div class="vzh"><h3>${esc(c.t)}</h3>${head?`<b>${head}</b>`:''}</div>${sub?`<p class="vzs">${sub}</p>`:''}
 ${empty?`<p class="vzs vze">${empty}</p>`:`<div class="vzw">${svg}<div class="vztip" hidden></div></div><details class="vztab"><summary>Voir les données</summary><table><tr>${th.map(h=>`<th>${esc(String(h))}</th>`).join('')}</tr>${rows.slice().reverse().map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</table></details>`}</div>`}
function vzHTML(){VZN=0;for(const k in VZD)delete VZD[k];return `<div class="card vzcard"><h2>Tes courbes</h2><p class="sm mut" style="margin:-6px 0 4px">${esc(VZPROG.n)}</p>${VZPROG.c.map(vzCard).join('')}</div>`}
{const _vs=vSuivi;vSuivi=function(){let h=_vs();try{const re=APP==='fre'?/<div class="card"><h2>Tes progrès<\/h2>[\s\S]*?<\/div>\s*(?=<div class="card"><h2>Bilan)/:/<div class="card"><h2>Tes charges<\/h2>[\s\S]*?<\/div>\s*(?=<div class="card"><h2>Ta nutrition)/;
 h=h.replace(re,'');const i=h.indexOf('<div class="card"><h2>Bilan');h=i>0?h.slice(0,i)+vzHTML()+h.slice(i):h+vzHTML()}catch(e){}return h}}
/* survol / toucher : croix + infobulle */
function vzMove(e){const svg=e.target.closest('svg.vz');if(!svg)return;const D=VZD[svg.dataset.vz];if(!D)return;const r=svg.getBoundingClientRect(),sx=(e.clientX-r.left)/r.width*VW;
 const n=D.pts.length;let i;if(D.ty==='b')i=Math.floor((sx-PL)/((VW-PL-PR)/n));else i=Math.round((sx-PL)/((VW-PL-PR)/Math.max(1,n-1)));i=Math.max(0,Math.min(n-1,i));
 const p=D.pts[i],w=svg.parentElement,tip=w.querySelector('.vztip');tip.innerHTML=D.tip(p);tip.hidden=false;
 const X=D.ty==='b'?PL+(i+.5)*(VW-PL-PR)/n:PL+(n<2?.5:i/(n-1))*(VW-PL-PR);const px=X/VW*r.width;tip.style.left=Math.max(4,Math.min(r.width-tip.offsetWidth-4,px-tip.offsetWidth/2))+'px';
 const x=svg.querySelector('.vzx');if(x){x.setAttribute('x1',X);x.setAttribute('x2',X);x.style.opacity=1}
 const dots=svg.querySelectorAll('path[stroke-width="2.5"]');if(D.ty==='l'){const vals=D.pts.map(q=>q.v).concat(D.two?D.pts.map(q=>q.o):[]);}
 const dot=svg.querySelector('.vzdot'),d2=svg.querySelector('.vzdot2');if(dot&&D.ty==='l'){const ys=vzYs(svg,D);dot.setAttribute('cx',X);dot.setAttribute('cy',ys[0](p.v));dot.style.opacity=1;if(d2){d2.setAttribute('cx',X);d2.setAttribute('cy',ys[0](p.o));d2.style.opacity=1}}}
function vzYs(svg,D){const vals=D.pts.map(q=>q.v).concat(D.two?D.pts.map(q=>q.o):[]);let mn=Math.min(...vals),mx=Math.max(...vals);const zero=!!D.two;if(zero){mn=0;mx=Math.max(mx,100)}{const need=Math.max(mx*.08,2);if(!zero&&mx-mn<need){const c=(mx+mn)/2;mn=c-need/2;mx=c+need/2}}if(mn===mx){mn-=1;mx+=1}const pad=(mx-mn)*.12;mn=zero?0:mn-pad;mx+=pad;const T=vzTicks(mn,mx);mn=Math.min(mn,T[0]);mx=Math.max(mx,T[T.length-1]);return [v=>PT+(1-(v-mn)/(mx-mn))*(VH-PT-PB)]}
function vzOut(e){const svg=e.target.closest&&e.target.closest('svg.vz');if(!svg)return;const w=svg.parentElement;w.querySelector('.vztip').hidden=true;svg.querySelectorAll('.vzx,.vzdot,.vzdot2').forEach(n=>n.style.opacity=0)}
document.addEventListener('pointermove',vzMove);document.addEventListener('pointerdown',vzMove);document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse')vzOut(e)});
(()=>{const st=document.createElement('style');st.textContent=`
.vzc{padding:14px 0 12px;border-top:1px solid var(--line)}.vzc:first-of-type{border-top:0}
.vzh{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.vzh h3{margin:0;font-size:15px}.vzh b{font-size:22px;font-weight:800;letter-spacing:-.01em}
.vzs{margin:2px 0 6px;font-size:12px;color:var(--mut);line-height:1.35}.vze{margin-top:6px}
.vzw{position:relative;margin:0 -4px}svg.vz{width:100%;height:auto;display:block;touch-action:pan-y;overflow:visible}
.vzg{stroke:var(--line);stroke-width:1}.vzt{fill:var(--mut);font:500 10px Inter,sans-serif}.vzv{fill:var(--ink);font:800 12px Inter,sans-serif}
.vzref{stroke:var(--mut);stroke-width:1.5;stroke-dasharray:6 4;fill:none}
.vzx{stroke:var(--mut);stroke-width:1;opacity:0}.vzdot,.vzdot2{opacity:0}
.vztip{position:absolute;top:-6px;transform:translateY(-100%);background:var(--card2);border:1px solid var(--line);border-radius:8px;padding:6px 9px;font-size:12px;line-height:1.4;color:var(--ink);pointer-events:none;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.4);z-index:5}
.vzk{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px}
.vzleg{display:flex;gap:14px;justify-content:flex-end;font-size:12px;color:var(--mut);margin-top:2px}.vzleg i{display:inline-block;width:14px;height:3px;border-radius:2px;margin-right:5px;vertical-align:middle}
.vztab{margin-top:4px}.vztab summary{font-size:12px;color:var(--mut);cursor:pointer;min-height:32px;display:flex;align-items:center}.vztab table{width:100%;border-collapse:collapse;font-size:12px}.vztab th,.vztab td{text-align:left;padding:4px 6px;border-bottom:1px solid var(--line)}.vztab th{color:var(--mut);font-weight:600}`;document.head.appendChild(st)})();
