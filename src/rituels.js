/* ---------- 25 déc. : la phrase de l'accueil change chaque jour ----------
   Des phrases positives, appuyées sur des faits bien établis (sommeil, hydratation, force, régularité…),
   choisies en priorité parmi les habitudes que le joueur a lui-même choisies. Un jour sur deux une phrase « habitude »,
   l'autre jour une phrase « entraînement ». Pas de chiffres douteux, pas de culpabilisation. */
const PHR={
 sommeil:['Le muscle se reconstruit pendant que tu dors : ta nuit, c’est la moitié de ta séance.',
  'Une bonne nuit aide à réguler la faim : moins de fringales demain.',
  'Après une nuit courte, tout paraît plus lourd. Ce soir, offre-toi 7 heures ou plus.',
  'Se coucher et se lever à heure fixe règle ton horloge interne : tu t’endors plus vite.',
  'La lumière des écrans retarde l’endormissement. Le téléphone posé, c’est déjà du repos.'],
 eau:['Même une légère déshydratation fait baisser les performances. Un verre d’eau maintenant, une rep de plus tout à l’heure.',
  'L’eau, c’est ton premier complément : gratuit, et ton corps en est fait à plus de moitié.',
  'Une gourde à portée de main, c’est l’habitude la plus simple à tenir.'],
 pas:['Marcher 10 minutes après un repas aide ton corps à mieux gérer le sucre.',
  'Les pas du quotidien dépensent souvent plus que la séance elle-même. Chaque escalier compte.',
  'Bouger un peu toutes les heures protège ton dos et ton cœur, même quand tu t’entraînes déjà.'],
 prot:['Des protéines à chaque repas aident tes muscles à se reconstruire toute la journée.',
  'Les protéines rassasient mieux que le reste : ton meilleur allié contre le grignotage.'],
 nutri:['Cuisiner toi-même, c’est savoir ce que tu manges : plus de protéines, moins de sucres cachés.',
  'Des légumes à chaque repas, c’est des fibres qui calent et des vitamines qui aident à récupérer.',
  'Pas besoin d’être parfait : manger bien 8 repas sur 10, ça suffit pour avancer.'],
 cig:['Dès les premières semaines sans tabac, le souffle et la circulation s’améliorent. Ton cardio le sentira.',
  'Chaque cigarette en moins, c’est un peu plus d’oxygène pour tes muscles.'],
 alcool:['L’alcool freine la récupération musculaire et le sommeil profond. Une soirée sans, c’est une séance mieux digérée.'],
 mobil:['Quelques minutes de mobilité par jour gardent tes articulations libres et tes mouvements plus propres.',
  'Le gainage protège ton dos dans toutes les autres séries : c’est la base de tout.'],
 ecran:['Moins de temps sur les réseaux, c’est plus de temps pour ce qui te fait vraiment avancer.',
  'Lire avant de dormir plutôt qu’un écran aide à s’endormir plus vite.'],
 mental:['Le sport réduit le stress et améliore l’humeur : on ressort toujours mieux qu’on est entré.',
  'Noter trois bonnes choses par jour entraîne ton cerveau à voir ce qui va bien.',
  'Respirer lentement quelques minutes calme ton système nerveux. Ça marche avant une grosse série aussi.'],
 entrainement:['Les premières semaines, tu progresses vite : ton système nerveux apprend à recruter tes muscles.',
  'Un peu plus de charge ou une rep de plus, semaine après semaine : c’est comme ça que le muscle grandit.',
  'Plus de muscle, c’est plus d’énergie dépensée, même au repos.',
  'Les courbatures ne mesurent pas une bonne séance. La régularité, si.',
  'Une semaine plus légère de temps en temps, c’est là que ton corps encaisse les progrès.',
  'Faire un peu souvent bat faire beaucoup rarement.',
  'Rater un jour ne casse pas une habitude. Ce qui compte, c’est de revenir vite.',
  'Chaque séance grave l’habitude un peu plus : bientôt, tu n’auras plus besoin de motivation.',
  'Tu ne te souviendras pas des séances faciles. Tu te souviendras d’avoir été là.',
  'La force se construit aussi dans la tête : chaque série terminée prouve que tu peux.',
  'Le cardio renforce ton cœur, et un cœur plus fort récupère plus vite entre les séries.',
  'Courir à une allure où tu peux encore parler construit ton endurance de fond.']};
const PHRMAP={sommeil:'sommeil',coucher:'sommeil',lever:'sommeil',ecran:'sommeil',sieste:'sommeil',cafe:'sommeil',prot:'prot',petitdej:'prot',
 vert:'nutri',fruit:'nutri',cuisine:'nutri',sucre:'nutri',soda:'nutri',grignot:'nutri',fastfood:'nutri',cig:'cig',alcool:'alcool',
 etire:'mobil',mobil:'mobil',gain:'mobil',dehors:'pas',escalier:'pas',bouge:'pas',ecranj:'ecran',reseaux:'ecran',lecture:'ecran',
 medit:'mental',respir:'mental',journal:'mental',gratitude:'mental',proche:'mental'};
function phrTags(){const t=new Set(['eau','pas']);
 try{if(APP==='gym'){for(const k of (GCFG.quests||[]))if(PHRMAP[k])t.add(PHRMAP[k])}else (APP==='fre'?['prot','sommeil','nutri']:['prot','sommeil','cig']).forEach(x=>t.add(x))}catch(e){}return [...t]}
function homePhrase(){const day=Math.floor(Date.parse(today()+'T12:00:00')/864e5);
 if(day%2===0){const L=PHR.entrainement;return L[Math.floor(day/2)%L.length]}
 const tags=phrTags(),pool=[];for(const k of tags)for(const p of (PHR[k]||[]))pool.push(p);
 return pool.length?pool[Math.floor(day/2)%pool.length]:PHR.entrainement[day%PHR.entrainement.length]}

/* ---------- 25 déc. : le bilan de la semaine s'impose ----------
   Du samedi au lundi midi, tant que le bilan n'est pas fait : une fenêtre à l'ouverture de l'appli (au plus toutes les 4 heures)
   qui emmène directement au bilan. Toutes les applis (Fré, Oli, Gymonsters). */
const BILPK=()=>LK+'_bilpop';
const bilDate=()=>{try{if(typeof grBilDate==='function')return grBilDate()}catch(e){}const t=today(),d=new Date(t+'T12:00').getDay(),h=new Date().getHours();if(d===6||d===0)return t;if(d===1&&h<12)return addD(t,-1);return null};
function bilPending(){try{if(VIEW||!ME)return false;if(typeof doneLogs==='function'&&!doneLogs().length)return false;const bd=bilDate();if(!bd)return false;const ws=wkStart(bd);return !S.checkins.some(b=>b.date>=ws&&b.date<=addD(ws,6))}catch(e){return false}}
function bilBusy(){return !!(document.getElementById('nz')||document.getElementById('mois')||document.getElementById('mobq')||document.getElementById('hw')||document.getElementById('qz')||document.getElementById('obp')||document.getElementById('dp')||document.getElementById('trs')||document.querySelector('#evo.on,#dojo.on')||document.getElementById('bilp')||document.getElementById('vr')||document.getElementById('egg')||document.getElementById('eva')||document.getElementById('voy'))}
function bilPop(){{const o=document.getElementById('bilp');if(o&&['qz','nz','egg','eva','obp'].some(i=>document.getElementById(i)))o.remove()}if(window.__noBil||!bilPending()||bilBusy()||S.view!=='home')return;let last=0;try{last=+localStorage.getItem(BILPK())||0}catch(e){}if(Date.now()-last<4*3600e3)return;
 try{localStorage.setItem(BILPK(),String(Date.now()))}catch(e){}
 const el=document.createElement('div');el.id='bilp';el.setAttribute('role','dialog');el.setAttribute('aria-label','Bilan de la semaine');
 el.innerHTML=`<div class="hwbox" style="text-align:center"><div style="font-size:42px;line-height:1">📋</div><h2 style="margin-top:6px">Ton bilan de la semaine</h2>
 <p class="sm">Une minute pour faire le point : ton énergie, ta faim, ton miroir. C’est ce qui sert à ajuster ton programme pour la semaine qui vient.</p>
 <p class="sm"><b>${APP==='gym'?'+15 XP · +60 points de duel':'+30 XP'}</b> · ouvert jusqu’à lundi midi</p>
 <button class="btn gold full" data-bilp="go">Faire mon bilan</button><button class="btn ghost full" style="margin-top:8px" data-bilp="later">Plus tard</button></div>`;
 document.body.appendChild(el);try{mtr('bilan_rappel',{a:'vu'})}catch(e){}}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-bilp]');if(!b)return;ev.preventDefault();ev.stopPropagation();document.getElementById('bilp')?.remove();
 try{mtr('bilan_rappel',{a:b.dataset.bilp})}catch(e){}
 if(b.dataset.bilp==='go'){const n=document.querySelector('#nav [data-v=suivi]');if(n)n.click();else{S.view='suivi';try{render()}catch(e){}}
  setTimeout(()=>{const c=[...document.querySelectorAll('#app .card')].find(x=>/Bilan de la semaine/.test((x.querySelector('h2')||{}).textContent||''));if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},450)}},true);
(()=>{const st=document.createElement('style');st.textContent=`#bilp{position:fixed;inset:0;z-index:99300;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}
.lgd{border-bottom:1px solid var(--line)}.lgd>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 2px}.lgd>summary::-webkit-details-marker{display:none}
.lgd>summary span{flex:1;min-width:0}.lgd>summary b{display:block;font-weight:700}.lgd>summary small{display:block;opacity:.65;font-size:12.5px;margin-top:2px}
.lgd>summary:after{content:'▾';opacity:.6;transition:transform .2s}.lgd[open]>summary:after{transform:rotate(180deg)}`;document.head.appendChild(st)})();
setInterval(()=>{try{bilPop()}catch(e){}},3000);
