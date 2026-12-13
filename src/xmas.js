/* ---------- Noël : sapin et cadeaux détaillés (SVG) ---------- */
const XO='stroke="#1b1410" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
function xDefs(){return `<defs>
 <linearGradient id="xLeaf" x1="0" x2="1"><stop offset="0" stop-color="#5cc27a"/><stop offset=".45" stop-color="#2f8f4e"/><stop offset="1" stop-color="#17532d"/></linearGradient>
 <linearGradient id="xPot" x1="0" x2="1"><stop offset="0" stop-color="#c98a52"/><stop offset=".5" stop-color="#9a6234"/><stop offset="1" stop-color="#5f3a1c"/></linearGradient>
 <radialGradient id="xBallR" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff8a80"/><stop offset=".45" stop-color="#e0352f"/><stop offset="1" stop-color="#7d1414"/></radialGradient>
 <radialGradient id="xBallG" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff2b0"/><stop offset=".45" stop-color="#e8b533"/><stop offset="1" stop-color="#8a5a0c"/></radialGradient>
 <radialGradient id="xBallB" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#9fd0ff"/><stop offset=".45" stop-color="#2f7be0"/><stop offset="1" stop-color="#123c7a"/></radialGradient>
 <radialGradient id="xGlow"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd35c" stop-opacity=".55"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
 <linearGradient id="xStar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".6" stop-color="#f2b92c"/><stop offset="1" stop-color="#b9780e"/></linearGradient>
 <pattern id="xSeigaiha" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#c62f36"/><path d="M0 12a12 12 0 0 1 24 0M6 12a6 6 0 0 1 12 0M-12 6a12 12 0 0 1 24 0M12 6a12 12 0 0 1 24 0" fill="none" stroke="#f3c9a6" stroke-width="1.6" opacity=".85"/></pattern>
 <pattern id="xAsa" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#1f6b46"/><path d="M0 0L20 20M20 0L0 20M10 0V20M0 10H20" stroke="#9fe0b4" stroke-width="1.1" opacity=".55"/></pattern>
 <pattern id="xDots" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#2a4fa8"/><circle cx="7" cy="7" r="2.4" fill="#f6efe2" opacity=".9"/><circle cx="0" cy="0" r="1.4" fill="#f6efe2" opacity=".6"/><circle cx="14" cy="14" r="1.4" fill="#f6efe2" opacity=".6"/></pattern>
 <linearGradient id="xShadeV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
 <linearGradient id="xShadeH" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
</defs>`}
/* un étage de sapin : sommet (0,top), base yb, demi-largeur w, n festons */
function xTier(top,yb,w,n){let d=`M0 ${top} C${-w*.3} ${top+(yb-top)*.35} ${-w*.75} ${yb-(yb-top)*.25} ${-w} ${yb}`;const s=2*w/n;
 for(let i=0;i<n;i++){const x0=-w+i*s,x1=x0+s;d+=` Q${x0+s/2} ${yb+s*.42} ${x1} ${yb}`}d+=` C${w*.75} ${yb-(yb-top)*.25} ${w*.3} ${top+(yb-top)*.35} 0 ${top}Z`;return d}
function xNeedles(top,yb,w){let o='';const rows=3;for(let r=1;r<=rows;r++){const y=top+(yb-top)*r/(rows+.6),hw=w*(y-top)/(yb-top)*.85;for(let k=-2;k<=2;k++){const x=hw*k/2.6;o+=`<path d="M${x-7} ${y-4} q7 9 14 0" fill="none" stroke="#123f22" stroke-width="2.2" opacity=".55"/>`}}return o}
function xSnow(top,yb,w){const y=top+(yb-top)*.18,hw=w*.2;return `<path d="M${-hw*1.4} ${y+6} Q${-hw} ${y-10} ${-hw*.2} ${top+8} Q${hw*.1} ${top+4} ${hw*.5} ${y-6} Q${hw*.7} ${y+4} ${hw*.3} ${y+8} Q0 ${y+2} ${-hw*.4} ${y+10} Q${-hw} ${y+14} ${-hw*1.4} ${y+6}Z" fill="#fbfdff" stroke="#1b1410" stroke-width="2.5"/>`}
function xBall(x,y,r,g){return `<g transform="translate(${x} ${y})"><path d="M0 ${-r-7} v5" stroke="#1b1410" stroke-width="2"/><rect x="${-r*.42}" y="${-r-4}" width="${r*.84}" height="6" rx="1.5" fill="#d9b24a" stroke="#1b1410" stroke-width="2"/><circle r="${r}" fill="url(#${g})" stroke="#1b1410" stroke-width="2.5"/><ellipse cx="${-r*.35}" cy="${-r*.38}" rx="${r*.28}" ry="${r*.18}" fill="#fff" opacity=".75" transform="rotate(-30 ${-r*.35} ${-r*.38})"/></g>`}
function xBulb(x,y){return `<circle cx="${x}" cy="${y}" r="13" fill="url(#xGlow)"/><circle cx="${x}" cy="${y}" r="3.2" fill="#fff8d6"/>`}
function xTree(x,y,s){const T=[[-232,-150,92,5],[-186,-104,112,6],[-136,-58,134,7],[-90,-10,150,8]];
 const light=(y0,y1,w0,w1)=>{let p='',b='';const n=7;for(let i=0;i<=n;i++){const t=i/n,xx=-w0+(w0+w1)*t,yy=y0+(y1-y0)*t+Math.sin(t*Math.PI)*12;p+=(i?' L':'M')+xx.toFixed(1)+' '+yy.toFixed(1);if(i&&i<n)b+=xBulb(xx,yy)}return `<path d="${p}" fill="none" stroke="#3a2a14" stroke-width="1.6" opacity=".8"/>${b}`};
 const balls=[[-52,-118,10,'xBallR'],[44,-132,9,'xBallG'],[-8,-170,9,'xBallB'],[30,-206,8,'xBallR'],[-30,-208,7,'xBallG'],[-88,-60,12,'xBallB'],[72,-74,12,'xBallR'],[6,-92,11,'xBallG'],[-110,-14,12,'xBallG'],[104,-20,12,'xBallB'],[-36,-30,11,'xBallR'],[50,-34,10,'xBallG']];
 let tiers='';
 [...T].reverse().forEach(([t,b,w,n])=>{tiers+=`<path d="${xTier(t,b,w,n)}" fill="url(#xLeaf)" ${XO}/>${xNeedles(t,b,w)}<path d="${xTier(t,b,w,n)}" fill="url(#xShadeH)" opacity=".5"/><path d="${xTier(t,b,w,n)}" fill="none" stroke="#7fd99a" stroke-width="2" opacity=".5" transform="translate(-2 -2)" clip-path="none"/>`});
 return `<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="0" cy="4" rx="96" ry="16" fill="rgba(0,0,0,.35)"/>
 <path d="M-12 -14 h24 v-24 h-24z" fill="#5a3a1c" ${XO}/>
 <path d="M-50 2 Q0 12 50 2 L58 -44 Q0 -34 -58 -44 Z" fill="url(#xPot)" ${XO}/>
 <path d="M-58 -44 Q0 -34 58 -44 Q0 -54 -58 -44Z" fill="#3b2410" ${XO}/>
 <path d="M-55 -28 Q0 -18 55 -28 M-52 -10 Q0 0 52 -10" fill="none" stroke="#2f1d0c" stroke-width="5"/><path d="M-55 -28 Q0 -18 55 -28 M-52 -10 Q0 0 52 -10" fill="none" stroke="#d9a35a" stroke-width="2"/>
 <path d="M-30 -40 q4 14 0 30 M12 -38 q-3 12 2 28" stroke="#6b4322" stroke-width="2" fill="none" opacity=".7"/>
 <g transform="translate(0 -40)">${tiers}
 ${light(-30,-14,132,140)}${light(-80,-66,108,112)}${light(-126,-112,88,90)}${light(-170,-158,66,66)}
 ${balls.map(b=>xBall(...b)).join('')}
 <g transform="translate(0 -244)"><circle r="40" fill="url(#xGlow)"/>
 <path d="M0 -30 L9 -10 L30 -9 L14 5 L19 27 L0 15 L-19 27 L-14 5 L-30 -9 L-9 -10Z" fill="url(#xStar)" ${XO}/>
 <path d="M0 -16 L4 -5 L15 -4 L7 3 L9 14 L0 8 L-9 14 L-7 3 L-15 -4 L-4 -5Z" fill="#fff6c4" opacity=".75"/></g></g></g>`}
function xBox(x0,y0,w,h,d,fill,rib,side){/* boîte en légère 3/4 : face avant, côté, dessus */
 return `<path d="M${x0} ${y0} h${w} v${h} h${-w}z" fill="${fill}" ${XO}/><path d="M${x0} ${y0} h${w} v${h} h${-w}z" fill="url(#xShadeV)"/>
 <path d="M${x0+w} ${y0} l${d} ${-d*.55} v${h} l${-d} ${d*.55}z" fill="${fill}" ${XO}/><path d="M${x0+w} ${y0} l${d} ${-d*.55} v${h} l${-d} ${d*.55}z" fill="#000" opacity=".32"/>
 <path d="M${x0} ${y0} l${d} ${-d*.55} h${w} l${-d} ${d*.55}z" fill="${fill}" ${XO}/><path d="M${x0} ${y0} l${d} ${-d*.55} h${w} l${-d} ${d*.55}z" fill="#fff" opacity=".22"/>
 <path d="M${x0+w*.5-5} ${y0} h10 v${h} h-10z" fill="${rib}" ${XO} stroke-width="2.5"/>
 <path d="M${x0+w*.5-5} ${y0} l${d} ${-d*.55} h10 l${-d} ${d*.55}z" fill="${rib}" ${XO} stroke-width="2.5"/>
`}
function xBow(cx,cy,c,k){return `<g transform="translate(${cx} ${cy})">
 <path d="M-3 0 C-34 -30 -40 4 -16 8 C-10 9 -6 5 -3 0Z" fill="${c}" ${XO}/><path d="M3 0 C34 -30 40 4 16 8 C10 9 6 5 3 0Z" fill="${c}" ${XO}/>
 <path d="M-22 -10 q8 4 14 8 M22 -10 q-8 4 -14 8" stroke="#000" stroke-width="2" opacity=".3" fill="none"/>
 <path d="M-4 4 L-16 26 L-8 22 L-4 30 L0 6Z M4 4 L16 24 L8 21 L5 30 L0 6Z" fill="${c}" ${XO} stroke-width="2.5"/>
 <ellipse rx="8" ry="7" fill="${k}" ${XO}/><ellipse cx="-2" cy="-2" rx="3" ry="2" fill="#fff" opacity=".6"/></g>`}
function xGifts(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})">
 <ellipse cx="18" cy="4" rx="104" ry="16" fill="rgba(0,0,0,.35)"/>
 ${xBox(14,-58,64,58,20,'url(#xAsa)','#f2c14e')}
 ${xBox(-72,-74,82,74,22,'url(#xSeigaiha)','#f6efe2')}
 ${xBow(55,-73,'#f2c14e','#c62f36')}
 ${xBox(-46,-128,52,42,16,'url(#xDots)','#e0352f')}${xBow(-12,-138,'#e0352f','#f2c14e')}
 <path d="M-4 -150 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="#fff6c4"/></g>`}
