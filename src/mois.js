/* mois.js — « Ton mois Gymonsters » : le bilan du 1er du mois (27 déc.)
   - Du 1er au 7 du mois, une fois : 3 à 4 cartes pour les quêtes les plus cochées le mois d'avant (au moins 4 jours).
   - Chaque carte : le chiffre du joueur + un fait sourcé, ou « l'avis du coach » quand aucune étude solide n'existe.
   - Pas pour les nouveaux : il faut 21 jours d'ancienneté (Gymonsters).
   - Points de départ (cigarettes, alcool, soda, fast-food) : une question honnête, gardée sur ce téléphone seulement.
   Toujours revoir depuis le menu : « Mon mois ». */
const MOIS_K=()=>LK+'_mois',BASE_K=()=>LK+'_base';
const MOIS_N=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
/* minutes par jour coché, pour les quêtes « durée » */
const MOIS_MIN={etire:10,gain:3,mobil:5,medit:5,respir:3,range:10,dehors:15,sieste:20};
/* les faits : f = phrase, s = source courte ; c = avis du coach (sans étude) */
const MOIS_F={
 pas:{f:'7 000 pas par jour sont associés à 47 % de risque de décès en moins qu’à 2 000 pas. Dès 4 000 pas, c’est déjà 36 % de moins.',s:'Lancet Public Health, 2025'},
 eau:{f:'L’apport conseillé en eau totale est d’environ 2,5 L par jour pour un homme et 2 L pour une femme, dont 20 % vient des aliments.',s:'EFSA'},
 sommeil:{f:'Dormir moins de 6 h par nuit est associé à 12 % de risque de décès prématuré en plus.',s:'Sleep, 2010 · 1,3 million de personnes'},
 dehors:{f:'Au moins 120 minutes par semaine dans la nature sont associées à une meilleure santé et un meilleur moral. Plusieurs petites sorties comptent autant qu’une longue.',s:'Scientific Reports, 2019'},
 escalier:{f:'Monter les escaliers est associé à 24 % de risque de décès en moins, et 39 % de moins pour le cœur.',s:'Société européenne de cardiologie, 2024'},
 bouge:{f:'5 minutes de marche toutes les 30 minutes ont réduit de 58 % les pics de sucre après un gros repas (petite étude, 11 personnes).',s:'Columbia University, 2023'},
 cafe:{f:'2 à 3 cafés pris 6 h avant le coucher ont réduit le sommeil de plus d’une heure, sans que les gens s’en rendent compte.',s:'Journal of Clinical Sleep Medicine, 2013'},
 ecran:{f:'Lire sur tablette avant de dormir a fait mettre environ 10 minutes de plus à s’endormir qu’avec un livre papier (12 adultes).',s:'PNAS, 2015'},
 sieste:{f:'Chez des pilotes de long-courrier, une sieste d’environ 26 minutes a amélioré la vigilance jusqu’à l’atterrissage.',s:'NASA, 1995'},
 vert:{f:'200 g de fruits et légumes par jour sont associés à 15 % de risque de décès prématuré en moins. Jusqu’à 800 g, c’est 31 %.',s:'Imperial College London, 2017'},
 fruit:{f:'200 g de fruits et légumes par jour sont associés à 15 % de risque de décès prématuré en moins. Jusqu’à 800 g, c’est 31 %.',s:'Imperial College London, 2017'},
 soda:{f:'Une canette de cola de 33 cl contient environ 33 g de sucre, soit 6 morceaux. L’OMS conseille idéalement moins de 25 g de sucres libres par jour.',s:'Ciqual · OMS'},
 sucre:{f:'L’OMS conseille idéalement moins de 25 g de sucres libres par jour, soit environ 6 cuillères à café.',s:'OMS, 2015'},
 cig:{f:'Une cigarette retire en moyenne environ 20 minutes de vie. Un paquet de 20, c’est près de 7 heures.',s:'UCL, 2024'},
 alcool:{f:'Le repère officiel : maximum 10 verres standard par semaine, 2 par jour, et des jours sans alcool.',s:'Santé publique France'},
 lecture:{f:'Les lecteurs de livres ont eu en moyenne 23 mois de vie en plus et 20 % de risque de décès en moins sur 12 ans.',s:'Yale, 2016'},
 reseaux:{f:'Limiter les réseaux à environ 30 minutes par jour pendant 3 semaines a nettement réduit la solitude et la déprime.',s:'Université de Pennsylvanie, 2018'},
 ecranj:{f:'Limiter les réseaux à environ 30 minutes par jour pendant 3 semaines a nettement réduit la solitude et la déprime.',s:'Université de Pennsylvanie, 2018'},
 proche:{f:'Des liens sociaux solides sont associés à 50 % de chances de survie en plus, un effet comparable à l’arrêt du tabac.',s:'PLOS Medicine, 2010 · 148 études'},
 gratitude:{f:'Tenir un journal de gratitude chaque semaine pendant 10 semaines : plus de sport, moins de symptômes physiques, plus d’optimisme.',s:'Emmons & McCullough, 2003'},
 journal:{f:'Écrire sur ce qu’on ressent, 15 minutes par jour pendant 4 jours, a été suivi de moins de visites chez le médecin.',s:'Travaux de Pennebaker'},
 medit:{f:'La méditation de pleine conscience améliore un peu l’anxiété, la déprime et la douleur (47 essais cliniques).',s:'JAMA Internal Medicine, 2014'},
 etire:{c:'Tes articulations gardent leur amplitude, et ça se voit sous la barre : squat plus profond, dos plus droit. Et 10 minutes de calme qui font redescendre la journée.'},
 gain:{c:'Un tronc solide protège ton dos et transmet la force entre le haut et le bas du corps. Tous tes gros mouvements en profitent.'},
 mobil:{c:'Tu dérouilles les articulations raides de la nuit avant qu’elles ne te le rappellent. La journée démarre plus souple, et la séance aussi.'},
 coucher:{c:'Avec un réveil fixe, c’est la façon la plus simple de garantir tes 7 heures. Et ton corps apprend l’heure du dodo.'},
 lever:{c:'Ton horloge interne aime la régularité : un réveil à heure fixe rend le coucher plus facile le soir, même le week-end.'},
 prot:{c:'Les protéines réparent tes muscles après la séance. En mettre à chaque repas t’aide à atteindre ton total, et ça cale plus longtemps.'},
 petitdej:{c:'Les protéines réparent tes muscles après la séance. En mettre au petit-déj lance la journée et cale jusqu’au midi.'},
 cuisine:{c:'Tu sais exactement ce qu’il y a dans ton assiette : moins de sel, de sucre et de gras cachés. Et c’est souvent moins cher.'},
 grignot:{c:'Les grignotages sont des calories qu’on ne compte jamais. De vrais repas calent mieux et rendent ton objectif plus simple.'},
 fastfood:{c:'Un menu apporte beaucoup de calories, de sel et de gras pour peu de satiété. Chaque menu évité, c’est de la marge pour ton objectif et ton portefeuille.'},
 respir:{c:'Respirer lentement calme ton système nerveux. Trois minutes avant de dormir ou avant une série lourde, c’est un vrai bouton pause.'},
 range:{c:'Un espace rangé, c’est moins d’excuses : sac prêt, tenue prête, tête plus claire. Et une petite victoire chaque jour.'}};
const MOIS_T={pas:'Pas',eau:'Eau',sommeil:'Sommeil',prot:'Protéines',vert:'Légumes',cig:'Cigarettes'};
function moisTitle(k){try{if(typeof GQ!=='undefined'&&GQ[k]&&GQ[k].t)return GQ[k].t}catch(e){}return MOIS_T[k]||k}
/* points de départ : sur ce téléphone seulement */
function moisBase(){try{return JSON.parse(localStorage.getItem(BASE_K())||'{}')}catch(e){return {}}}
function moisBaseSet(b){try{localStorage.setItem(BASE_K(),JSON.stringify(b))}catch(e){}}
const moFr=n=>String(n).replace('.',',');
const moNf=n=>Math.round(n).toLocaleString('fr-FR');
function moisRange(ym){const [y,m]=ym.split('-').map(Number),a=`${y}-${String(m).padStart(2,'0')}-01`,d=new Date(y,m,0).getDate();return {a,b:`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`,name:MOIS_N[m-1],y}}
function moisPrev(){const t=today(),y=+t.slice(0,4),m=+t.slice(5,7);return m===1?`${y-1}-12`:`${y}-${String(m-1).padStart(2,'0')}`}
/* les chiffres du mois */
function moisStats(ym){const R=moisRange(ym),c=ctx(),out={};let keys=[];try{keys=Object.keys(qDone({},c))}catch(e){}
 for(const k of keys)out[k]={n:0,sum:0,cnt:0};
 for(const [d,q] of Object.entries(S.quests||{})){if(!q||d<R.a||d>R.b)continue;let qd={};try{qd=qDone(q,c)}catch(e){continue}
  for(const k of keys){if(qd[k])out[k].n++;const v=num(q[k]);if(['pas','eau','sommeil','prot'].includes(k)&&v>0){out[k].sum+=v;out[k].cnt++}}}
 return out}
function moisCard(k,s){const B=moisBase(),F=MOIS_F[k]||{},N=s.n;let big='',sub='';
 if(k==='pas'){big=`${moNf(s.sum)} pas`;sub=`Environ ${moNf(s.sum*0.00075)} km de marche.`}
 else if(k==='eau'){big=`${moFr(Math.round(s.sum*10)/10)} L d’eau`;sub=`Environ ${moNf(s.sum/1.5)} bouteilles de 1,5 L.`}
 else if(k==='sommeil'){big=`${N} nuits de 7 h ou plus`;if(s.cnt)sub=`Ta moyenne : ${moFr(Math.round(s.sum/s.cnt*10)/10)} h par nuit.`}
 else if(MOIS_MIN[k]){const m=N*MOIS_MIN[k];big=m>=120?`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`:`${m} min`;sub=`${N} jours, ${MOIS_MIN[k]} minutes à chaque fois.`}
 else if(k==='lecture'){big=`${N*10} pages lues`;sub=N*10>=150?`Environ ${moFr(Math.round(N*10/30)/10)} livre${N*10>=450?'s':''} de 300 pages.`:`${N} jours de lecture.`}
 else if(k==='gratitude'){big=`${N*3} bonnes choses notées`;sub=`${N} jours de gratitude.`}
 else if(k==='proche'){big=`${N} appels à un proche`}
 else if(k==='vert'){const pp=APP==='fre'?2:3;big=APP==='fre'?`${N} jours de vert`:`${N} jours de légumes à chaque repas`;sub=`Environ ${moFr(Math.round(N*pp*0.08*10)/10)} kg de légumes.`}
 else if(k==='fruit'){big=`${N} fruits mangés`;sub=`Environ ${moFr(Math.round(N*0.08*10)/10)} kg de fruits.`}
 else if(k==='soda'){big=`${N} jours sans soda`;if(B.soda>0){const n=Math.round(B.soda*N);sub=`Environ ${n} canette${n>1?'s':''} évitée${n>1?'s':''}, soit ${n*6} morceaux de sucre.`}}
 else if(k==='cig'){if(APP==='oli'&&B.cig>0){const tgt=(typeof CIG!=='undefined'&&CIG[ctx().b-1])||B.cig,n=Math.max(0,B.cig-tgt)*N;big=`${n} cigarettes en moins`;sub=n?`Soit environ ${moFr(Math.round(n*20/60*10)/10)} heures de vie gagnées, en moyenne.`:''}
  else{big=APP==='oli'?`${N} jours sous ton objectif`:`${N} jours de baisse`;sub='Chaque cigarette en moins, c’est environ 20 minutes de vie.'}}
 else if(k==='alcool'){big=`${N} jours sans alcool`;if(B.alcool>0){const n=Math.round(B.alcool/7*N);if(n)sub=`Environ ${n} verre${n>1?'s':''} évité${n>1?'s':''}, soit ${n*70} kcal rien que pour l’alcool.`}}
 else if(k==='fastfood'){big=`${N} jours sans fast-food`;if(B.ff>0){const n=Math.round(B.ff/7*N);if(n)sub=`Environ ${n} menu${n>1?'s':''} évité${n>1?'s':''}${B.prix>0?`, soit ${moNf(n*B.prix)} € gardés`:''}.`}}
 else{big=`${N} jours réussis`}
 return `<div class="mo-c"><small>${esc(moisTitle(k))}</small><b>${esc(big)}</b>${sub?`<span>${esc(sub)}</span>`:''}<p>${esc(F.f||F.c||'')}</p><em>${F.s?'Étude : '+esc(F.s):F.c?'Avis du coach':''}</em></div>`}
function moisPick(ym){const st=moisStats(ym);return Object.entries(st).filter(([k,s])=>s.n>=4).sort((a,b)=>b[1].n-a[1].n).slice(0,4)}
function moisShow(ym,manual){ym=ym||moisPrev();const R=moisRange(ym),P=moisPick(ym);document.getElementById('mois')?.remove();
 const el=document.createElement('div');el.id='mois';el.setAttribute('role','dialog');el.setAttribute('aria-label','Ton mois');
 const cr=(typeof CREA!=='undefined'&&CREA[S.st.lvl])||'';
 el.innerHTML=`<div class="mo-w"><div class="mo-h"><small>TON MOIS GYMONSTERS</small><b>${esc(R.name.charAt(0).toUpperCase()+R.name.slice(1))} ${R.y}</b><span>${P.length?`Voilà ce que tu as construit${cr?' avec '+esc(cr):''}.`:'Pas encore assez de quêtes ce mois-là pour un bilan. Le prochain sera le tien.'}</span></div>
  ${P.map(([k,s])=>moisCard(k,s)).join('')}
  <p class="mo-n">Les chiffres de santé sont des moyennes observées sur des milliers de personnes, pas des promesses.</p>
  <button class="btn gold full" data-mois="ok">${manual?'Fermer':'Merci, on continue'}</button></div>`;
 document.body.appendChild(el);try{snd('trophy')}catch(e){}try{mtr('mois_bilan',{ym,n:P.length,manual:!!manual})}catch(e){}}
/* quand l'afficher : du 1er au 7, une fois, ancienneté 21 jours, accueil calme */
function moisDue(){try{if(VIEW||(APP==='gym'&&!ME))return false;const t=today();if(+t.slice(8,10)>7)return false;const ym=moisPrev();if(localStorage.getItem(MOIS_K())===ym)return false;
 if(APP==='gym'){const s=(typeof GCFG!=='undefined'&&GCFG.start)||'';if(!s||addD(s,21)>t)return false}
 return moisPick(ym).length>=1}catch(e){return false}}
const moisBusy=()=>!!document.querySelector('#evo.on,#eva,#egg,#qz,#nz,#bilp,#vr,#vbw,#vbs,#story,#hw,#obp,#dp,#trs,#motd,#rgc,#voy,#mois,#mobq,#annee,#acc')||(S.cur&&S.view==='sess')||S.view!=='home';
setInterval(()=>{try{if(moisBusy())return;if(moisDue()){localStorage.setItem(MOIS_K(),moisPrev());moisShow(moisPrev());return}baseCheck()}catch(e){}},3000);
/* ---- points de départ ---- */
function baseNeeded(){const ks=[];try{let act=[];if(APP==='gym')act=(GCFG.quests||[]);else if(APP==='oli')act=['cig'];
 const B=moisBase();if(act.includes('cig')&&B.cig==null)ks.push('cig');if(act.includes('alcool')&&B.alcool==null)ks.push('alcool');if(act.includes('soda')&&B.soda==null)ks.push('soda');if(act.includes('fastfood')&&B.ff==null)ks.push('fastfood')}catch(e){}return ks}
const BASE_Q={cig:{q:'Avant Gymonsters, tu fumais combien de cigarettes par jour ?',f:[['cig','cigarettes par jour']]},
 alcool:{q:'Combien de verres d’alcool par semaine, en moyenne ?',f:[['alcool','verres par semaine']]},
 soda:{q:'Combien de canettes de soda par jour ?',f:[['soda','canettes par jour']]},
 fastfood:{q:'Combien de fast-foods par semaine, et combien coûte ton menu ?',f:[['ff','fois par semaine'],['prix','€ le menu']]}};
function baseCheck(){if(VIEW||(APP==='gym'&&(!ME||(typeof j1Day==='function'&&j1Day()))))return;if(localStorage.getItem(LK+'_baseask')===today())return;
 const ks=baseNeeded();if(!ks.length)return;try{if(localStorage.getItem(LK+'_nzd')&&JSON.parse(localStorage.getItem(LK+'_nzd')).at===today())return;if(localStorage.getItem(LK+'_evd')===today())return}catch(e){}
 localStorage.setItem(LK+'_baseask',today());baseShow(ks)}
function baseShow(ks,edit){ks=ks||['cig','alcool','soda','fastfood'];const B=moisBase();document.getElementById('mobq')?.remove();
 const el=document.createElement('div');el.id='mobq';el.setAttribute('role','dialog');el.setAttribute('aria-label','Tes points de départ');
 el.innerHTML=`<div class="mo-w"><div class="mo-nz"><img src="nz-pense.webp" alt=""><div><b>MAÎTRE NEZUMI</b><p>Réponds honnêtement, personne d’autre que toi ne verra ce chiffre. Il ne sert qu’à mesurer tes vrais progrès. Si tu l’arrondis, ce sont tes victoires qui deviennent fausses.</p></div></div>
  ${ks.map(k=>`<div class="mo-q"><p>${esc(BASE_Q[k].q)}</p>${BASE_Q[k].f.map(([id,u])=>`<label><input type="number" inputmode="decimal" min="0" step="any" id="mob_${id}" value="${B[id]!=null&&B[id]>=0?esc(B[id]):''}"><span>${esc(u)}</span></label>`).join('')}</div>`).join('')}
  <p class="mo-n">Gardé sur ce téléphone seulement. Jamais dans le duel, la ligue ni chez tes amis.</p>
  <button class="btn gold full" data-mois="bsave">Enregistrer</button><button class="btn ghost full" style="margin-top:8px" data-mois="bskip">${edit?'Fermer':'Je préfère ne pas répondre'}</button></div>`;
 el.dataset.ks=ks.join(',');document.body.appendChild(el)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mois]');if(!b)return;e.preventDefault();const a=b.dataset.mois;
 if(a==='ok'){document.getElementById('mois')?.remove();return}
 if(a==='open'){try{rgMclose()}catch(x){}moisShow(moisPrev(),true);return}
 if(a==='base'){try{rgMclose()}catch(x){}baseShow(null,true);return}
 const el=document.getElementById('mobq');if(!el)return;const ks=el.dataset.ks.split(','),B=moisBase();
 if(a==='bsave'){for(const k of ks)for(const [id] of BASE_Q[k].f){const i=document.getElementById('mob_'+id);const v=parseFloat(String(i&&i.value||'').replace(',','.'));B[id]=isFinite(v)&&v>=0?v:(B[id]!=null?B[id]:-1)}moisBaseSet(B);el.remove();try{toast('C’est noté. Merci pour ton honnêteté.')}catch(x){}try{mtr('base_set',{n:ks.length})}catch(x){}return}
 if(a==='bskip'){for(const k of ks)for(const [id] of BASE_Q[k].f)if(B[id]==null)B[id]=-1;moisBaseSet(B);el.remove()}});
/* menu : revoir le mois, modifier ses points de départ */
if(typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-mois=open]')){
 a.insertAdjacentHTML('beforebegin',`<button class="rgmi" data-mois="open"><span>📅</span><div>Mon mois<small>Le bilan de ${esc(moisRange(moisPrev()).name)}</small></div></button>${(APP==='gym'||APP==='oli')?'<button class="rgmi" data-mois="base"><span>🎯</span><div>Mes points de départ<small>Cigarettes, alcool, soda, fast-food</small></div></button>':''}`)}}catch(e){}}}
(()=>{const st=document.createElement('style');st.textContent=`
#mois,#mobq{position:fixed;inset:0;z-index:99350;background:#07040c;overflow-y:auto;padding:calc(18px + env(safe-area-inset-top,0px)) 14px calc(24px + env(safe-area-inset-bottom,0px))}
.mo-w{max-width:460px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.mo-h{text-align:center;padding:10px 6px 4px}.mo-h small{font:800 11px Inter,sans-serif;letter-spacing:.14em;color:var(--acc2,#f5c451)}.mo-h b{display:block;font:700 34px/1.1 Oswald,Inter,sans-serif;margin:4px 0}.mo-h span{opacity:.8;font-size:14px}
.mo-c{border-radius:16px;padding:14px 16px;background:linear-gradient(150deg,#1b1328,#110b1a);border:1px solid rgba(245,196,81,.35);animation:moIn .45s both}
.mo-c:nth-of-type(2){animation-delay:.08s}.mo-c:nth-of-type(3){animation-delay:.16s}.mo-c:nth-of-type(4){animation-delay:.24s}
.mo-c small{font:800 11px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.7}.mo-c b{display:block;font:700 26px/1.15 Oswald,Inter,sans-serif;color:var(--acc2,#f5c451);margin:4px 0 2px}
.mo-c span{display:block;font-size:14px;font-weight:600}.mo-c p{margin:8px 0 4px;font-size:13.5px;line-height:1.45;opacity:.9}.mo-c em{font-size:11.5px;opacity:.6;font-style:normal}
.mo-n{font-size:12px;opacity:.6;text-align:center;margin:2px 4px}
.mo-nz{display:flex;gap:10px;align-items:flex-start;padding:12px;border-radius:14px;background:rgba(139,92,246,.14);border:1px solid rgba(139,92,246,.5)}.mo-nz img{width:58px;flex:none}.mo-nz b{font:800 11px Inter,sans-serif;letter-spacing:.1em;color:#c4b5fd}.mo-nz p{margin:4px 0 0;font-size:14px;line-height:1.45}
.mo-q{padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}.mo-q p{margin:0 0 8px;font-weight:700}
.mo-q label{display:flex;align-items:center;gap:10px;margin-top:6px}.mo-q input{width:110px;font:16px Inter,sans-serif;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:inherit}.mo-q span{opacity:.8;font-size:14px}
@keyframes moIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.mo-c{animation:none}}`;document.head.appendChild(st)})();
window.moisShow=moisShow;window.moisPrev=moisPrev;
