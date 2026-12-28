/* 27 déc. : la bascule des applis fondatrices (Oli, Fré) vers les évolutions du jeu.
   Tant qu'ils n'ont pas fait leur prochaine évolution (Oli → Chasseur, forme 2 ; Fré → Jambes de cheval, forme 3),
   les anciennes règles s'appliquent (séances, cardios, force). Juste après : on évolue au NIVEAU, comme tous les joueurs.
   Oli : Spectre LV 19, Alpha LV 27. Fré : Minotaure LV 27, Minotaure géant LV 35 (forme bonus de fondatrice).
   Les objectifs de force restent récompensés par les bustes et trophées de records. Le duel n'est pas touché. */
const BASC={oli:{from:2,lv:[1,6,12,19,27]},fre:{from:3,lv:[1,6,12,19,27,35]}};
function basOn(){try{return typeof APP!=='undefined'&&!!BASC[APP]&&((S.st&&S.st.lvl)|0)>=BASC[APP].from}catch(e){return false}}
if(typeof APP!=='undefined'&&BASC[APP]&&typeof reqs==='function'){const _rq=reqs;reqs=function(i){if(!basOn())return _rq.apply(this,arguments);
 let L=1;try{L=lvlAt(xpCalc().all)}catch(e){}const T=BASC[APP].lv,t=T[Math.max(0,Math.min(T.length-1,i))];return [{l:'Niveau',v:L,t,txt:`LV ${L} / ${t}`}]}}
/* une fois, le jour de la bascule : Nezumi explique le changement */
function basNotice(){try{if(!basOn()||VIEW||S.view!=='home')return;const k=LK+'_bascule';if(localStorage.getItem(k))return;if(document.querySelector('#evo.on,#eva,#story,#vbw,#bilp,#nz'))return;
 localStorage.setItem(k,'1');if(typeof styPlay==='function')styPlay({kind:'bascule',label:'NOUVELLE RÈGLE',bg:`background-color:#120b1c;background-image:url('voyage/r${APP==='fre'?2:1}.webp')`,lines:[
  {qui:'nezumi',texte:'Bien joué, voyageur. À partir de maintenant, ta créature suit ton niveau.'},
  {qui:'nezumi',texte:APP==='fre'?'Minotaure au niveau 27. Et une forme bonus au 35, rien que pour toi.':'Spectre au niveau 19. Alpha au niveau 27. Comme tous les dompteurs.'},
  {qui:'nezumi',texte:'Tes records de force ? Ils restent gravés dans tes trophées.'},
  {qui:'nezumi',texte:'Et ton duel ne change pas. Allez, on continue !'}]})}catch(e){}}
setInterval(basNotice,4000);
/* 28 déc. : petit mot du grand Oli pour Fré, une seule fois, à sa prochaine ouverture */
function oliPrie(){try{if(APP!=='fre'||VIEW||S.view!=='home')return;const k=LK+'_oliprie';if(localStorage.getItem(k))return;
 if(typeof styBusy==='function'&&styBusy())return;if(typeof styPlay!=='function')return;localStorage.setItem(k,'1');
 styPlay({kind:'bascule',label:'UN MESSAGE DU CIEL',bg:`background-color:#120b1c;background-image:url('voyage/r1.webp')`,lines:[
  {qui:'nezumi',texte:'Psst… voyageuse ! Approche, j’ai un message urgent pour toi.'},
  {qui:'nezumi',texte:'Il vient du grand Oli. Oui, LE grand Oli : dieu vivant du dojo, gardien du développé couché et du soulevé de terre.'},
  {qui:'nezumi',texte:'Il a tout vu de là-haut. Chaque séance, chaque goutte de sueur. Et il est très fier de toi.'},
  {qui:'nezumi',texte:'Son commandement est simple : continue de le prier. Une séance, c’est une prière. Il entend tout.'},
  {qui:'nezumi',texte:'Et pour bien le prier, agenouille-toi devant lui. Il paraît qu’il adore ça. Je dis ça, je dis rien…'},
  {qui:'nezumi',texte:'Bon, je retourne méditer. Que le grand Oli soit avec toi !'}]})}catch(e){}}
setInterval(oliPrie,5000);
