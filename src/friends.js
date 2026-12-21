/* ---------- duels entre amis : code d'invitation (Gymonsters + Oli). Ne touche pas au duel principal. ---------- */
{
const FR={code:null,list:null,data:{},at:0,busy:0,subs:{},msg:'',inv:'',quit:'',auto:0};window.__FR=FR;window.__frLoad=(f)=>frLoad(f);
const FTGT=()=>APP==='gym'?Math.max(1,Math.min(6,GCFG.days|0||3)):4;
const FANIM={oli:'loup',fre:'taureau',dar:'paresseux'};
try{const q=new URLSearchParams(location.search).get('invite');if(q){localStorage.setItem('fr_inv',q.toUpperCase().slice(0,8));history.replaceState(null,'',location.pathname+location.hash)}}catch(e){}
try{FR.inv=localStorage.getItem('fr_inv')||''}catch(e){}
/* mon résumé de duel indique mon objectif de séances (pour le score relatif) */
if(APP==='gym'){const _dm=duelMine;duelMine=function(){const r=_dm();r.tgt=FTGT();return r}}
const frRe=()=>{if(S.view==='duel'&&!(document.activeElement&&document.activeElement.id==='frin'))rerender()};
async function frLoad(force){if(VIEW||typeof SB==='undefined'||!SB||!ME||FR.busy)return;if(!force&&Date.now()-FR.at<60e3)return;FR.busy=1;FR.at=Date.now();
 try{if(!FR.code){const {data}=await SB.rpc('my_invite');if(typeof data==='string')FR.code=data}
  if(FR.inv&&!FR.auto&&FR.code){FR.auto=1;const c=FR.inv;try{localStorage.removeItem('fr_inv')}catch(e){}if(c!==FR.code){const {data}=await SB.rpc('join_invite',{p:c});if(data&&data.ok){FR.inv='';FR.msg='Duel lancé contre '+(data.name||'ton ami')+' !'}else if(data&&data.err)FR.msg=data.err}else FR.inv=''}
  const {data:fl}=await SB.rpc('friends');if(Array.isArray(fl))FR.list=fl;
  for(const f of FR.list||[]){
   if(!FR.subs[f.uid]){FR.subs[f.uid]=1;try{SB.channel('fr-'+f.uid).on('postgres_changes',{event:'*',schema:'public',table:'state',filter:'owner=eq.'+f.uid},p=>{const r=p.new;if(r&&r.key==='duel'){FR.data[f.uid]=r.data;frRe()}}).subscribe()}catch(e){}}
   try{const {data}=await SB.from('state').select('data').eq('owner',f.uid).eq('key','duel').maybeSingle();if(data)FR.data[f.uid]=data.data}catch(e){}}
 }catch(e){}FR.busy=0;frRe()}
/* score relatif : séances et cardio ramenés à l'objectif de chacun (4 séances = barème normal) */
function frPts(sess,chk,quests,ws,other,tgt,ch){const r=duelPts(sess||[],chk||[],quests||{},ws,other||[]);const k=Math.max(1,Math.min(4,(tgt|0)||4));
 if(k<4){const we=addD(ws,6),ss=(sess||[]).filter(x=>x.date>=ws&&x.date<=we).slice(0,k);r.t-=r.s+r.c;r.s=Math.round(ss.length*400/k);r.c=Math.round(Math.min(k,ss.filter(x=>x.cardio).length)*200/k);r.t+=r.s+r.c}
 r.ch=30*Math.min(2,(+((ch||{})[ws]))||0);r.t+=r.ch;return r}
function frWeek(f,ws){if(APP==='gym'&&window.GSC&&ws>=(window.GSC_FROM||'9'))return window.GSC(FR.data[f.uid]||{},ws,mySess());const d=FR.data[f.uid]||{},ms=typeof mySessAll==='function'?mySessAll():mySess(),ol=typeof actMerge==='function'?actMerge(d.logs,d.act):d.logs;let mc={};try{mc=chWeeksDone()}catch(e){}
 return {m:frPts(ms,S.checkins,myQ(),ws,(ol||[]).map(x=>x.date),FTGT(),mc),o:frPts(ol,d.chk,d.quests,ws,ms.map(x=>x.date),d.tgt||4,d.ch)}}
const frImg=(f,d)=>{const l=Math.max(0,Math.min(f.app==='fre'?5:4,(d&&d.lvl)|0)),a=f.app==='gym'?(d&&d.anim):FANIM[f.app];const za=d&&typeof d.aura==='string'&&/^a_[a-z]+$/.test(d.aura)?d.aura:'',ze=d&&+d.auraEnd||0;return `<img data-sza="${za}" data-sze="${ze}" src="${f.app!=='gym'?f.app+l+'.png':a?'creatures/'+a+l+'.png':'oeuf.png'}" onerror="this.onerror=null;this.src='oeuf.png'" alt="" style="width:100%;height:100%;object-fit:contain">`};
function frCard(f){const n=f.name||'Ton ami',d=FR.data[f.uid];
 if(f.starts&&f.starts>today())return `<div class="card d2card"><h2>Duel ami · contre ${esc(n)}</h2><p class="sm" style="margin:0 0 8px">Défi accepté ! Votre duel commence le ${fmtD(f.starts)} : d’ici là, chauffe-toi contre l’Ombre.</p><button class="btn ghost frq" data-act="frquit" data-u="${f.uid}">${FR.quit===f.uid?'Sûr ? Touche encore pour annuler':'Annuler ce duel'}</button></div>`;
 const quit=`<button class="btn ghost frq" data-act="frquit" data-u="${f.uid}">${FR.quit===f.uid?'Sûr ? Touche encore pour quitter':'Quitter ce duel'}</button>`;
 if(!d)return `<div class="card d2card"><h2>Duel ami · ${esc(n)}</h2><p class="sm" style="margin:0 0 8px">Vous êtes liés. Le score s’affiche dès que ${esc(n)} ouvre son appli.</p>${quit}</div>`;
 const ws=wkStart(today()),w=frWeek(f,ws),g1=APP==='gym'&&window.GSC&&ws>=(window.GSC_FROM||'9');
 /* 21 déc. : duel ami relatif — chacun comparé à son propre niveau de la semaine dernière (300 la 1re semaine, 150 au minimum) */
 const fref=t=>(t|0)>0?Math.max(150,t|0):301,lw=addD(ws,-7);let ra=301,rb=301;if(g1){try{ra=fref(grWeek(lw).t)}catch(e){}rb=fref(d&&d.sk&&d.sk[lw]&&d.sk[lw].t)}
 const a=g1?Math.round(100*w.m.t/ra):w.m.t,b=g1?Math.round(100*w.o.t/rb):w.o.t,T=Math.max(1,a+b),p=Math.round(a/T*100),dd=a-b,U=g1?' %':'';
 const C1=ME_C,C2=(COLOF[f.app]&&COLOF[f.app]!==ME_C)?COLOF[f.app]:'#ffb020';
 const opz=Array.isArray(d.pz)?d.pz.find(x=>x.f<=today()&&today()<x.t):null;
 const line=opz?`${n} est en pause jusqu’au ${fmtD(opz.t)}. Cette semaine ne comptera pas dans votre bilan si la pause dure.`:!a&&!b?`Nouvelle semaine contre ${n}. Le premier qui s’entraîne prend la tête.`:g1?(dd>0?`Tu mènes : ${a} % de ton niveau, contre ${b} % pour ${n}.`:dd<0?`${n} mène : ${b} % de son niveau, contre ${a} % pour toi. À toi de jouer.`:`Égalité parfaite avec ${n}.`):dd>0?`Tu mènes de ${dd} points contre ${n}.`:dd<0?`${n} mène de ${-dd} points. À toi de jouer.`:`Égalité parfaite avec ${n}.`;
 const g1k=APP==='gym'&&window.GSC&&ws>=(window.GSC_FROM||'9');const rows=g1k?[['Assiduité','s'],['Volume','x'],['Progression','ch'],['Cardio et activités','c'],['Quêtes','q'],['Bilan et défis','b'],['Duo','duo']]:[['Séances','s'],['Cardio','c'],['Quêtes','q'],['Bilan','b'],['Même jour','duo'],['Challenges','ch']];
 const tg=d.tgt||4,mt=FTGT();
 return `<div class="card d2card"><h2>Duel ami · contre ${esc(n)}</h2><div class="d2"><div><span class="vs">${sprite(S.st.lvl,'','')}</span><b style="color:${C1}">${a}${U}</b><small>Toi${g1?` · ${w.m.t} pts`:''}</small></div><span class="it" style="font-size:22px;color:var(--gold)">VS</span><div><span class="vs">${frImg(f,d)}</span><b style="color:${C2}">${b}${U}</b><small>${esc(n)}${g1?` · ${w.o.t} pts`:''}</small></div></div>
 <div class="d2bar" style="background:${C2}"><i style="width:${p}%;background:${C1}"></i></div><p class="sm" style="margin:8px 0 6px">${esc(line)}</p>
 ${rows.map(([t,k])=>`<div class="bar"><div><span>${t}</span><b><span style="color:${C1}">${w.m[k]||0}</span> · <span style="color:${C2}">${w.o[k]||0}</span></b></div></div>`).join('')}
 ${g1k?'<p class="xs mut" style="margin:8px 0">Duel relatif : on compare ton score sur 1000 à ton propre niveau de la semaine dernière, pareil pour ton ami. Le plus en progrès gagne, même face à plus fort. +25 pour chacun par jour où vous vous entraînez tous les deux (5 max).</p>':`<p class="xs mut" style="margin:8px 0">Score équilibré : 4 séances par semaine comptent au maximum. Avec un objectif plus petit, chaque séance vaut plus${Math.min(tg,mt)<4?` (objectif à ${Math.min(tg,mt)} : ${Math.round(400/Math.min(tg,mt))} pts la séance)`:''}.</p>`}${quit}</div>`}
function frInvite(){const n=(FR.list||[]).length;if(n>=3)return '';
 return `<div class="card frinv"><h2>${n?'Défier un autre ami':'Défie un ami'}</h2><p class="sm" style="margin:0 0 10px">Envoie ton code à un pote, ou entre le sien. Vous vous affrontez chaque semaine, avec un score équilibré selon l’objectif de chacun.</p>
 <div class="frcode"><div><small>Ton code</small><b>${FR.code||'······'}</b></div><button class="btn" data-act="frshare"${FR.code?'':' disabled'}>Partager</button></div>
 <div class="frjoin"><input id="frin" maxlength="8" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Code d’un ami" value="${esc(FR.inv)}" aria-label="Code d’un ami"><button class="btn" data-act="frjoin">Rejoindre</button></div>
 ${FR.msg?`<p class="sm" style="margin:10px 0 0">${esc(FR.msg)}</p>`:''}</div>`}
function frHTML(){if(VIEW||!ME)return '';if(FR.list===null){frLoad();return ''}frLoad();return (FR.list||[]).map(frCard).join('')+frInvite()}
(()=>{const st=document.createElement('style');st.textContent=`
.frcode{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border:1px dashed var(--line);border-radius:12px;margin-bottom:10px}
.frcode small{display:block;font-size:11.5px;color:var(--mut)}.frcode b{font-size:26px;font-weight:900;letter-spacing:4px}
.frjoin{display:grid;grid-template-columns:1fr auto;gap:8px}.frjoin input{min-height:50px;border-radius:9px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--ink);font:800 18px Inter;letter-spacing:3px;text-transform:uppercase;padding:0 12px;min-width:0}
.frjoin input::placeholder{letter-spacing:0;text-transform:none;font-weight:600;font-size:15px}
.frq{width:100%;min-height:42px;font-size:14px}`;document.head.appendChild(st)})();
{const _vd=vDuel;vDuel=function(){let h=_vd();try{let add=frHTML();
 /* Gymonsters : le duel contre un vrai joueur passe avant celui contre l'Ombre */
 if(APP==='gym'&&add&&(FR.list||[]).length&&h.includes('<div class="panel">')){const cards=(FR.list||[]).map(frCard).join('');if(cards&&add.startsWith(cards)){h=h.replace('<div class="panel">',cards+'<p class="xs mut frombre" style="margin:14px 2px 6px;letter-spacing:.08em;font-weight:800">ET CONTRE L’OMBRE, TON DOUBLE</p><div class="panel">');add=add.slice(cards.length)}}
if(add){let k=h.search(/<div class="card lgcard">/);if(k<0)k=h.search(/<div class="card"><h2>Les séances/);h=k>0?h.slice(0,k)+add+h.slice(k):h.replace(/<\/div>\s*$/,add+'</div>')}}catch(e){}return h}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act^=fr]');if(!b||VIEW)return;const act=b.dataset.act;if(!['frshare','frjoin','frquit'].includes(act))return;e.preventDefault();e.stopPropagation();
 if(act==='frshare'){if(!FR.code)return;const url='https://theolish.github.io/wolfpack-app/gym.html?invite='+FR.code,txt=`Viens me défier sur Gymonsters ! Mon code duel : ${FR.code}`;
  try{if(navigator.share){await navigator.share({title:'Gymonsters',text:txt,url});return}}catch(err){if(err&&err.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt+'\n'+url);toast('Code copié : colle-le à ton ami')}catch(err){toast('Ton code : '+FR.code,5000)}return}
 if(act==='frjoin'){const el=$('#frin'),c=((el&&el.value)||'').trim();FR.inv=c;if(c.replace(/[^A-Za-z0-9]/g,'').length<6){FR.msg='Le code fait 6 caractères.';rerender();return}
  b.disabled=true;try{const {data,error}=await SB.rpc('join_invite',{p:c});if(error)FR.msg='Pas de réseau ? Réessaie dans un instant.';else if(data&&data.err)FR.msg=data.err;else if(data&&data.ok){FR.inv='';FR.msg='';toast('Duel lancé contre '+(data.name||'ton ami')+' !',4000);await frLoad(true);return}}catch(err){FR.msg='Pas de réseau ? Réessaie dans un instant.'}rerender();return}
 if(act==='frquit'){const u=b.dataset.u;if(FR.quit!==u){FR.quit=u;rerender();setTimeout(()=>{if(FR.quit===u){FR.quit='';frRe()}},5000);return}
  FR.quit='';try{await SB.from('links').delete().or(`and(a.eq.${ME},b.eq.${u}),and(a.eq.${u},b.eq.${ME})`)}catch(err){}FR.list=(FR.list||[]).filter(f=>f.uid!==u);delete FR.data[u];toast('Duel quitté');await frLoad(true)}},true);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.view==='duel')frLoad(true)});
}
