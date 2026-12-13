/* ---------- Gymonsters : bibliothèque d'exercices et générateur de programmes ---------- */
/* lieu : S salle, H maison avec haltères, P poids du corps · gêne : k genou, b dos, s épaule · x = avancé */
const GLIB={
 // squat
 g_bsq:['Squat barre','SQ','S','kbx',1,2.5,'Barre sur le haut du dos, descends en poussant les hanches en arrière, genoux dans l’axe des pieds.'],
 g_gsq:['Goblet squat','SQ','SH','k',.55,2,'Haltère contre la poitrine, descends droit entre tes jambes, remonte en poussant le sol.'],
 g_lp:['Presse à cuisses','SQ','S','',1.6,5,'Pieds largeur d’épaules au milieu de la plateforme, descends sans décoller le bas du dos.'],
 g_box:['Squat sur une chaise (ou un banc)','SQ','SHP','',.5,2,'Assieds-toi en douceur sur la chaise puis relève-toi. Amplitude contrôlée, idéal si les genoux sont sensibles.'],
 g_bwsq:['Squat poids du corps','SQ','P','k',0,0,'Pieds largeur d’épaules, bras devant, descends le plus bas possible en gardant le dos droit. Mets 0 kg.'],
 // charnière
 g_dl:['Soulevé de terre','HI','S','bx',1.2,5,'Barre contre les tibias, dos plat, pousse le sol avec les jambes puis termine avec les hanches.'],
 g_rdl:['Soulevé de terre roumain barre','HI','S','b',.9,2.5,'Genoux légèrement fléchis, la barre glisse le long des cuisses, dos plat, tu sens l’arrière des cuisses.'],
 g_drdl:['Soulevé de terre roumain haltères','HI','SH','b',.8,2,'Haltères le long des cuisses, pousse les fesses en arrière, dos plat.'],
 g_bext:['Extension lombaire au banc','HI','S','',.3,2.5,'Hanches calées, descends le buste puis remonte jusqu’à l’alignement, sans cambrer.'],
 g_slrdl:['Soulevé de terre une jambe, poids du corps','HI','P','',0,0,'Sur une jambe, bascule le buste en tendant l’autre jambe derrière. Mets 0 kg.'],
 // fessiers
 g_ht:['Hip thrust barre','GL','S','',1.2,5,'Haut du dos sur le banc, barre sur les hanches, pousse dans les talons, serre les fessiers 1 s en haut.'],
 g_dht:['Hip thrust haltère','GL','SH','',.6,2,'Haut du dos sur un banc ou le canapé, haltère sur les hanches, serre fort en haut.'],
 g_gb:['Pont fessier au sol','GL','P','',0,0,'Allongé, pieds proches des fesses, monte les hanches et serre. Mets 0 kg.'],
 g_kb:['Kickback fessier à la poulie','GL','S','',.2,2.5,'Jambe tendue vers l’arrière, sans cambrer.'],
 // unilatéral
 g_wl:['Fentes marchées haltères (total 2 haltères)','LU','SH','k',.6,2,'Grands pas, genou arrière près du sol, buste droit.'],
 g_bss:['Split squat bulgare','LU','SHP','k',.5,2,'Pied arrière sur un banc ou le canapé, descends droit. Toutes les reps d’une jambe, puis l’autre.'],
 g_su:['Step-up sur une marche','LU','SHP','',.4,2,'Monte en poussant sur la jambe du dessus, redescends lentement.'],
 g_rl:['Fentes arrière poids du corps','LU','P','k',0,0,'Recule d’un grand pas, genou arrière près du sol. Mets 0 kg.'],
 g_sgb:['Pont fessier sur une jambe','LU','SHP','',0,0,'Comme le pont fessier, une jambe tendue en l’air. Mets 0 kg.'],
 // poussée horizontale
 g_bp:['Développé couché barre','PH','S','s',1,2.5,'Omoplates serrées, la barre descend au bas des pectoraux, pousse en expirant.'],
 g_dbp:['Développé couché haltères','PH','S','s',.4,2,'Sur un banc, coudes à 45°, descends contrôlé.'],
 g_fp:['Développé au sol haltères','PH','H','',.4,2,'Allongé au sol, coudes à 45°, les triceps touchent le sol, puis pousse.'],
 g_pu:['Pompes','PH','SHP','',0,0,'Corps gainé, poitrine près du sol. Trop dur ? Mains surélevées. Mets 0 kg.'],
 g_dip:['Dips','PH','SP','sx',0,2.5,'Buste légèrement penché, descends jusqu’à 90° aux coudes. Mets 0 kg sans lest.'],
 // poussée verticale
 g_ohp:['Développé militaire barre','PV','S','sbx',.65,2.5,'Debout, fessiers serrés, pousse la barre au-dessus de la tête.'],
 g_dohp:['Développé militaire haltères assis','PV','SH','s',.3,2,'Dos droit, pousse vers le plafond sans cambrer.'],
 g_pike:['Pompes piquées (pike push-up)','PV','P','s',0,0,'Fesses en l’air, descends la tête vers le sol entre les mains. Mets 0 kg.'],
 // tirage horizontal
 g_row:['Rowing barre buste penché','RH','S','b',.8,2.5,'Buste penché, dos plat, tire la barre vers le nombril.'],
 g_crow:['Rowing assis à la poulie','RH','S','',.7,2.5,'Tire vers le nombril, serre les omoplates, sans balancer.'],
 g_drow:['Rowing un bras haltère','RH','SH','',.4,2,'Main et genou sur un banc ou une chaise, tire le coude vers la hanche.'],
 g_inv:['Rowing inversé sous une table','RH','P','',0,0,'Allongé sous une table solide, tire ta poitrine vers le bord. Mets 0 kg.'],
 // tirage vertical
 g_pull:['Tractions','RV','SP','x',0,2.5,'Prise pronation, tire jusqu’au menton au-dessus de la barre. Mets 0 kg sans lest.'],
 g_lat:['Tirage vertical à la poulie','RV','S','',.7,2.5,'Tire la barre vers le haut de la poitrine, coudes vers le bas.'],
 g_dpo:['Pull-over haltère','RV','SH','s',.3,2,'Allongé, bras presque tendus, amène l’haltère derrière la tête puis ramène-le.'],
 g_negp:['Tractions négatives (descente lente)','RV','SP','',0,0,'Monte avec un saut, descends en 4 secondes. Mets 0 kg.'],
 // bras, épaules, mollets
 g_curl:['Curl haltères','AR','SH','',.15,1,'Coudes collés au corps, sans élan.'],
 g_bcurl:['Curl barre','AR','S','',.35,2.5,'Coudes fixes, descente contrôlée.'],
 g_tpd:['Extension triceps à la poulie','TR','S','',.3,2.5,'Coudes collés, tends les bras vers le bas.'],
 g_dext:['Extension triceps haltère au-dessus de la tête','TR','SH','s',.2,1,'Coudes pointés vers le plafond, descends derrière la tête.'],
 g_dpu:['Pompes serrées','TR','SHP','',0,0,'Mains rapprochées, coudes près du corps. Mets 0 kg.'],
 g_lr:['Élévations latérales','SH','SH','',.12,1,'Monte jusqu’à l’horizontale, descente lente.'],
 g_yr:['Y au sol (épaules)','SH','P','',0,0,'À plat ventre, lève les bras en Y, pouces vers le ciel. Mets 0 kg.'],
 g_calf:['Mollets debout','CA','SHP','',.5,2,'Monte sur la pointe des pieds, pause 1 s en haut.'],
 // gainage, mobilité
 g_plank:['Planche (secondes)','CO','SHP','',0,0,'Corps aligné, fessiers serrés. Note les secondes dans « reps », 0 kg.'],
 g_dbug:['Dead bug (reps par côté)','CO','SHP','',0,0,'Dos plaqué au sol, tends bras et jambe opposés. Mets 0 kg.'],
 g_side:['Gainage latéral (secondes par côté)','CO','SHP','',0,0,'Sur l’avant-bras, corps aligné. 0 kg.'],
 g_hlr:['Relevés de jambes suspendu','CO','S','x',0,0,'Suspendu à la barre, monte les genoux puis les jambes. 0 kg.'],
 g_9090:['Mobilité hanches 90/90 (reps par côté)','MO','SHP','',0,0,'Assis, jambes à 90°, bascule lentement d’un côté à l’autre. 0 kg.'],
 g_tho:['Rotations thoraciques (reps par côté)','MO','SHP','',0,0,'À quatre pattes, une main derrière la tête, ouvre le coude vers le plafond. 0 kg.'],
 // explosivité, conditionnement
 g_jsq:['Squat sauté','PL','SHP','k',0,0,'Descends à mi-hauteur et saute le plus haut possible, réception souple. 0 kg.'],
 g_bj:['Saut en longueur sans élan','PL','SHP','k',0,0,'Balance les bras, saute loin, stabilise la réception. 0 kg.'],
 g_mbs:['Slam au médecine-ball','PL','S','',.1,1,'Lève le ballon au-dessus de la tête et écrase-le au sol de toutes tes forces.'],
 g_kbs:['Kettlebell swing','PL','S','b',.3,4,'Charnière de hanche explosive, la kettlebell monte à hauteur d’épaules.'],
 g_ppu:['Pompes explosives','PL','SHP','s',0,0,'Pousse fort pour décoller les mains. 0 kg.'],
 g_burp:['Burpees','CN','SHP','',0,0,'Pompe, saut, à ton rythme. 0 kg.'],
 g_mc:['Mountain climbers (secondes)','CN','SHP','',0,0,'En position de pompe, ramène les genoux vite. 0 kg.'],
 g_jj:['Jumping jacks (secondes)','CN','SHP','',0,0,'Sauts écart-serré, bras au-dessus de la tête. 0 kg.'],
};
const GPROG={
 fessiers:{n:'Fessiers',cr:'taureau',m:[8,12,4,120],a:[12,15,3,60],fin:[8,10,12],T:[['GL.m','SQ.m','LU.a','HI.a','CO.c','SH.a'],['HI.m','GL.a','LU.a','RH.a','PH.a','CO.c'],['GL.m','SQ.a','HI.a','LU.a','CO.c','RV.a'],['LU.m','GL.a','HI.a','RV.a','CO.c','CA.a'],['GL.m','SQ.a','LU.a','CO.c','MO.c']]},
 force:{n:'Force',cr:'loup',m:[3,6,4,180],a:[6,10,3,90],fin:[6,8,10],T:[['SQ.m','PH.m','RH.a','CO.c','AR.a','TR.a'],['HI.m','PV.m','RV.a','LU.a','CO.c','SH.a'],['SQ.m','PH.m','GL.a','RV.a','TR.a','CO.c'],['HI.m','PV.m','RH.a','LU.a','AR.a','CO.c'],['SQ.m','PH.m','RV.a','CO.c','CA.a']]},
 masse:{n:'Prise de masse',cr:'gorille',m:[6,10,4,120],a:[10,15,3,75],fin:[6,8,10],T:[['PH.m','RH.m','PV.a','RV.a','SH.a','AR.a','TR.a'],['SQ.m','HI.m','LU.a','GL.a','CA.a','CO.c','HI.a'],['PV.m','RV.m','PH.a','SH.a','TR.a','AR.a','CO.c'],['HI.m','SQ.a','LU.a','GL.a','CA.a','CO.c','MO.c'],['PH.m','RH.m','SH.a','AR.a','TR.a','RV.a','CA.a'],['SQ.m','HI.a','LU.a','GL.a','CO.c','CA.a','MO.c']]},
 explo:{n:'Explosivité',cr:'panthere',p:[3,5,4,90],m:[4,6,3,150],a:[8,12,3,75],fin:[8,10,12],T:[['PL.p','SQ.m','PH.m','RH.a','CO.c'],['PL.p','HI.m','PV.a','RV.a','LU.a'],['PL.p','CN.p','SQ.a','PH.a','CO.c'],['PL.p','LU.m','RH.a','PV.a','CO.c'],['PL.p','CN.p','GL.a','CO.c']]},
 running:{n:'Running',cr:'aigle',m:[6,10,3,90],a:[10,15,2,60],fin:[15,20,25],run:[25,35,45],T:[['SQ.m','HI.a','LU.a','CA.a','CO.c'],['RUN'],['LU.m','GL.a','RH.a','CA.a','CO.c'],['RUN'],['MO.c','CO.c']]},
 natation:{n:'Natation',cr:'requin',m:[6,10,3,90],a:[10,12,3,60],fin:[10,12,15],swim:[25,35,45],T:[['RV.m','PH.m','RH.a','SH.a','CO.c'],['SWIM'],['SQ.m','PV.a','RV.a','GL.a','CO.c'],['SWIM'],['RH.m','PV.a','CO.c','MO.c']]},
 forme:{n:'Remise en forme',cr:'lapin',m:[8,12,3,90],a:[10,15,2,60],fin:[10,12,15],T:[['SQ.m','PH.m','RH.a','CO.c','MO.c'],['HI.m','PV.a','RV.a','LU.a','CO.c'],['GL.m','PH.a','RH.a','CO.c','MO.c'],['CN.p','SQ.a','RV.a','CO.c'],['LU.m','PH.a','RH.a','MO.c']]},
 perte:{n:'Perte de poids',cr:'paresseux',m:[10,15,3,75],a:[12,20,2,45],fin:[15,20,25],T:[['SQ.m','PH.m','RH.a','CN.p','CO.c'],['HI.m','PV.a','RV.a','LU.a','CN.p'],['GL.m','PH.a','RH.a','CO.c','CN.p'],['LU.m','PV.a','RV.a','CO.c'],['SQ.a','PH.a','CN.p','MO.c']]},
 hybride:{n:'Hybride',cr:'',m:[5,8,4,150],a:[10,15,3,75],p:[3,5,3,90],fin:[10,12,15],T:[['SQ.m','PH.m','RV.a','CN.p','CO.c'],['HI.m','PV.m','RH.a','PL.p','CO.c'],['LU.m','PH.a','RV.a','CN.p','CO.c'],['SQ.m','RH.m','PV.a','PL.p'],['HI.m','PH.a','CN.p','MO.c']]}};
const GPAT={SQ:'Squat',HI:'Charnière',GL:'Fessiers',LU:'Jambes unilatéral',PH:'Poussée',PV:'Épaules',RH:'Tirage',RV:'Dos',AR:'Biceps',TR:'Triceps',SH:'Épaules',CA:'Mollets',CO:'Gainage',MO:'Mobilité',PL:'Explosivité',CN:'Cardio express'};
const GDEF={name:'',prog:'forme',lvl:1,lieu:'S',days:3,dur:45,pains:[],cardio:'Tapis',quests:['sommeil','vert'],suivi:'complet',crea:'lapin',start:''};
function gymCfg(){try{const c=JSON.parse(localStorage.getItem('gym_cfg')||'null');if(c)return {...GDEF,...c}}catch(e){}return {...GDEF}}
function gymPick(pat,cfg,used,day){day=day||new Set();
 const pl=cfg.lieu,bad=(cfg.pains||[]).map(p=>({genou:'k',dos:'b',epaule:'s'})[p]).filter(Boolean);
 const ok=k=>{const e=GLIB[k];if(e[1]!==pat||day.has(k))return false;if(!e[2].includes(pl)&&!(pl==='S'&&e[2].includes('H')))return false;if(cfg.lvl<2&&e[3].includes('x'))return false;return !bad.some(f=>e[3].includes(f))};
 let c=Object.keys(GLIB).filter(ok);
 if(!c.length){const alt={SQ:'GL',HI:'GL',LU:'GL',PV:'SH',PH:'PH',PL:'CN',RV:'RH'}[pat];if(alt&&alt!==pat)return gymPick(alt,cfg,used,day)}
 c.sort((a,b)=>(used.has(a)?1:0)-(used.has(b)?1:0));return c.slice(0,3)}
function gymProg(cfg){
 const G=GPROG[cfg.prog]||GPROG.forme,L=Math.max(1,Math.min(3,cfg.lvl|0)),days=Math.max(2,Math.min(6,cfg.days|0)),P={},FIN={},used=new Set();
 const nSlots={30:3,45:5,60:6,75:7}[cfg.dur]||5,simple=cfg.suivi==='simple';
 const rpe=[7,8,8][L-1];
 for(let d=0;d<days;d++){const key='J'+(d+1),T=G.T[d%G.T.length];
  if(T[0]==='RUN'||T[0]==='SWIM'){const sw=T[0]==='SWIM',mins=(sw?G.swim:G.run)[L-1]*(cfg.dur===30?.7:1)|0;
   const ex=['MO','CO'].map((p,i)=>{const v=gymPick(p,cfg,used);return {id:p+d+i,v,t:'dp',sets:2,rr:p==='CO'?[20,40]:[6,8],rpe:6,rest:30,c:GLIB[v[0]][6]}});
   FIN['f'+key]={m:sw?'Natation':'Course dehors',v:[mins,mins+5,mins+10],dl:Math.round(mins*.7)};
   P[key]={n:sw?'Séance natation':'Sortie course',s:sw?'Nage à ton rythme + gainage':'Course à allure facile + gainage',min:mins+10,fin:'f'+key,ex};continue}
  const ex=[],inDay=new Set();const pats=T.slice(0,Math.max(3,nSlots-(simple&&nSlots>=5?1:0)));
  pats.forEach((s,i)=>{const [p,k]=s.split('.');const v=gymPick(p,cfg,used,inDay);if(!v.length)return;used.add(v[0]);v.forEach(x=>inDay.add(x));
   const R=k==='m'?G.m:k==='p'?(G.p||[5,8,3,75]):k==='c'?[20,40,2,45]:G.a;let sets=R[2]+(k==='m'?(L===1?-1:L===3?1:0):(L===3&&k==='a'?1:0));
   const bw=GLIB[v[0]][4]===0,sec=/secondes/.test(GLIB[v[0]][0]);
   ex.push({id:p+d+i,v,t:'dp',sets:Math.max(2,sets),rr:p==='MO'?[6,10]:k==='c'||sec?[20,40]:/^g_(pull|dip|negp)$/.test(v[0])?[4,10]:bw&&k!=='p'?(k==='m'?[8,15]:[10,20]):[R[0],R[1]],rpe:k==='c'?7:rpe,rest:R[3],c:GLIB[v[0]][6]})});
  const fm=G.fin.map(x=>Math.round(x*(cfg.dur===30?.6:cfg.dur>=60?1.3:1)));
  FIN['f'+key]={m:cfg.cardio||'Tapis',v:fm,dl:Math.round(fm[0]*.7)};
  const names=[...new Set(ex.filter(e=>!/^(CO|MO)/.test(e.id)).map(e=>GPAT[e.id.slice(0,2)]))].slice(0,3);
  P[key]={n:`Séance ${String.fromCharCode(65+d)} — ${G.n}`,s:names.join(', ')+(ex.some(e=>/^CO/.test(e.id))?' + gainage':''),min:cfg.dur,fin:'f'+key,ex}}
 return {P,FIN,G}}
