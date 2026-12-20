/* ---------- Fré et Oli dans la ligue Gymonsters : score de la semaine sur 1000, dès le lundi 21 décembre ----------
   Calculé avec les mêmes règles que Gymonsters, uniquement pour la ligue. Le duel Fré/Oli ne change pas.
   Publié dans le résumé de duel sous la clé « k:<lundi> » (les anciens points restent intacts). */
const K1_FROM='2026-12-21';
const k1Min=l=>{const a=+l.t0||0,b=Date.parse(l.doneAt||'')||+l.tf||0;return a&&b&&b>a?(b-a)/60000:null};
function k1Counted(){const out=new Set(),per={},wk={},it=[];
 for(const l of doneLogs()){if(l.date<K1_FROM)continue;const m=k1Min(l);if(m!=null&&m<10)continue;it.push({id:l.id,date:l.date,k:(l.doneAt||'')||String(l.t0||'')})}
 try{for(const x of ACTS()){if(x.date<K1_FROM||(x.min|0)<30)continue;it.push({id:x.id,date:x.date,k:x.at?new Date(x.at).toISOString():''})}}catch(e){}
 it.sort((a,b)=>(a.date+a.k).localeCompare(b.date+b.k));
 for(const x of it){if((per[x.date]||0)>=2)continue;const w=wkStart(x.date);if((wk[w]||0)>=7)continue;per[x.date]=(per[x.date]||0)+1;wk[w]=(wk[w]||0)+1;out.add(x.id)}
 return out}
const k1O=()=>{try{return Math.max(2,Math.min(7,Object.entries(P).filter(([k,d])=>/^J\d+$/.test(k)&&d&&!d.opt).length))}catch(e){return 3}};
const k1Plan=l=>{let p=0,d=0;for(const e of Object.values(l.ex||{})){if(!e||e.stop)continue;for(const st of (e.sets||[])){p++;if(num(st.reps)!=='')d++}}return {p,d}};
function k1Week(ws){if(ws<K1_FROM)return null;const O=k1O(),we=addD(ws,6),cnt=k1Counted();
 const ss=doneLogs().filter(l=>cnt.has(l.id)&&l.date>=ws&&l.date<=we);let na=0,cm=0;
 try{for(const x of ACTS())if(x.date>=ws&&x.date<=we&&cnt.has(x.id)){na++;if(actCardio(x))cm+=x.min|0}}catch(e){}
 for(const l of ss)for(const c of (l.cardio||[]))cm+=num(c.q)||0;
 const S7=Math.min(7,ss.length+na);
 const a=Math.round(290*Math.min(S7,O)/O),v=S7>O?(O>=7?90:Math.round(90*(S7-O)/(7-O))):0;
 const recs=ss.filter(l=>{if(l.pr)return true;const g=k1Plan(l);return g.p>0&&g.d>=g.p}).length,pg=Math.min(210,Math.round(210*recs/O));
 let co=30;try{const c=ctx(),f=FIN[(P.J1||{}).fin];co=Math.max(20,O*((f&&f.v&&f.v[c.b-1])||10))}catch(e){}
 const c=Math.round(100*Math.min(1,cm/co)+50*Math.min(1,Math.max(0,cm-co)/co));
 let q=0;const cx=ctx();let N=5;try{N=Math.min(5,Object.keys(qDone({},cx)).length)}catch(e){}
 for(let i=0;i<7;i++){const qq=S.quests[addD(ws,i)];if(!qq)continue;let n=0;try{n=Object.values(qDone(qq,cx)).filter(Boolean).length}catch(e){}q+=Math.min(1,n/N)*80/7}q=Math.round(q);
 const bil=S.checkins.some(b=>b.date>=ws&&b.date<=we)?60:0;let df=0;try{const ch=((S.quests[ws]||{}).ch)||{};df=Math.min(2,Object.keys(ch).filter(k=>/^ok_/.test(k)&&ch[k]).length)*60}catch(e){}
 return {s:a,x:v,ch:pg,c,q,b:bil+df,t:a+v+pg+c+q+bil+df,n:S7}}
{const _dm=duelMine;duelMine=function(){const r=_dm();try{const w0=wkStart(today());r.wk={...(r.wk||{})};for(const ws of [addD(w0,-7),w0]){const w=k1Week(ws);if(w)r.wk['k:'+ws]=w.t}}catch(e){}return r}}
