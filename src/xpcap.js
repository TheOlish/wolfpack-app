/* ---------- Le sport d'abord (21 déc.) : l'XP hors sport d'une semaine (quêtes, journée complète, coffre, bilan, défis)
   ne dépasse pas 3/7 de l'XP des séances et activités comptées cette semaine-là : le sport fait toujours au moins 70 %.
   Un petit minimum de 30 XP par semaine garde un intérêt aux quêtes une semaine sans séance. Rien n'est retiré avant le 21 déc. ---------- */
const XPCAP_FROM='2026-12-21';
function xpcapWeeks(){const out={},w=d=>{const k=wkStart(d);return out[k]||(out[k]={sp:0,ns:0})};
 const c=ctx(),nq=(typeof grQN==='function'?grQN():5),cnt=grCounted();
 for(const l of doneLogs())if(l.date>=XPCAP_FROM&&cnt.has(l.id))w(l.date).sp+=grXPLog(l);
 try{const ok=actCounted();for(const x of ACTS())if(x.date>=XPCAP_FROM&&ok.has(x.id))w(x.date).sp+=actXP(x)}catch(e){}
 for(const [d,q] of Object.entries(S.quests||{})){if(!q||d<XPCAP_FROM)continue;let n=0;try{n=Object.values(qDone(q,c)).filter(Boolean).length}catch(e){}
  let v=n*2+(n>=nq?3:0);if(q.chest&&q.chest.xp)v+=(GR_CH[q.chest.xp]!=null?GR_CH[q.chest.xp]:q.chest.xp);
  const ch=q.ch||{};for(const [k,x] of Object.entries(ch))if(/^ok_/.test(k)&&x)v+=10;w(d).ns+=v}
 for(const b of S.checkins||[])if(b.date>=XPCAP_FROM)w(b.date).ns+=15;
 for(const [k,o] of Object.entries(out)){o.cap=Math.max(30,Math.round(o.sp*3/7));o.cut=Math.max(0,o.ns-o.cap)}
 return out}
if(APP==='gym'){const _xp=xpCalc;xpCalc=function(){const r=_xp();try{const W=xpcapWeeks(),cw=wkStart(today());let cut=0;for(const o of Object.values(W))cut+=o.cut;
  r.all=Math.max(0,r.all-cut);const c0=(W[cw]||{}).cut||0;r.day=Math.max(0,r.day-Math.min(r.day,c0))}catch(e){}return r};
 window.__xpcap=()=>xpcapWeeks();window.__xpcapT={wk:wkStart,t:today,S:()=>S,calc:()=>xpCalc(),GQK:()=>GQK(),addD}}
