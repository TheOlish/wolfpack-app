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
 // ---- mobilité et souplesse (serpent) ----
 g_cat:['Chat-vache (reps)','MO','SHP','',0,0,'À quatre pattes, arrondis le dos en expirant puis creuse-le en inspirant, lentement. 0 kg.',[8,12]],
 g_wgs:['Fente « meilleur étirement du monde » (reps par côté)','MO','SHP','k',0,0,'Grande fente, main au sol à l’intérieur du pied avant, ouvre l’autre bras vers le plafond en suivant ta main du regard. 0 kg.',[4,6]],
 g_ankle:['Mobilité chevilles, genou vers le mur (reps par côté)','MO','SHP','',0,0,'Pied à une main du mur, avance le genou jusqu’à toucher le mur sans décoller le talon. Recule le pied quand c’est facile. 0 kg.',[8,12]],
 g_shp:['Passage d’épaules avec une serviette ou un bâton','MO','SHP','s',0,0,'Bras tendus, mains écartées, passe la serviette de devant à derrière toi puis reviens. Écarte plus les mains si ça tire trop. 0 kg.',[8,12]],
 g_wall:['Glissés au mur, bras en W','MO','SHP','',0,0,'Dos, tête et bras collés au mur, monte les bras en gardant le contact, puis redescends lentement. 0 kg.',[8,12]],
 g_cos:['Squat cosaque (reps par côté)','MS','SHP','k',0,0,'Pieds très écartés, descends sur une jambe en gardant l’autre tendue, talon au sol. Tiens-toi à un support au début. 0 kg.',[5,8]],
 g_pgob:['Goblet squat profond, pause 3 s en bas','MS','SH','k',.45,2,'Descends le plus bas possible en gardant le dos droit, tiens 3 s en bas, coudes qui poussent les genoux vers l’extérieur, puis remonte.'],
 g_srdl:['Soulevé de terre roumain haltères, descente en 4 s','MS','SH','b',.6,2,'Descends en 4 secondes jusqu’à sentir l’étirement derrière les cuisses, dos plat, puis remonte normalement.'],
 g_dpu2:['Pompes en amplitude, mains sur deux livres ou haltères','MS','SHP','s',0,0,'Descends plus bas que tes mains pour étirer les pectoraux, sans douleur à l’épaule. Trop dur : genoux au sol. 0 kg.',[6,12]],
 g_lfl:['Fente basse tenue, bras levés (secondes par côté)','MS','SHP','k',0,0,'Genou arrière au sol, serre le fessier arrière et avance le bassin, bras tendus au-dessus de la tête. 0 kg.'],
 g_pig:['Étirement du pigeon (secondes par côté)','ST','SHP','k',0,0,'Jambe avant pliée devant toi, jambe arrière tendue, descends le buste vers l’avant et respire lentement. 0 kg.',[30,60]],
 g_ham:['Étirement arrière des cuisses, assis (secondes)','ST','SHP','b',0,0,'Jambes tendues, dos long, penche-toi depuis les hanches vers tes pieds, sans arrondir le dos. 0 kg.',[30,60]],
 g_hfx:['Étirement fléchisseurs de hanche à genoux (secondes par côté)','ST','SHP','',0,0,'Un genou au sol, serre le fessier de ce côté et avance doucement le bassin. 0 kg.',[30,60]],
 g_chl:['Posture de l’enfant, bras tendus (secondes)','ST','SHP','',0,0,'Assis sur les talons, allonge les bras loin devant et laisse la poitrine descendre vers le sol. 0 kg.',[30,60]],
 g_pecw:['Étirement des pectoraux contre un mur (secondes par côté)','ST','SHP','s',0,0,'Avant-bras contre le mur à hauteur d’épaule, tourne doucement le buste du côté opposé. 0 kg.',[30,60]],
 g_dsq:['Squat profond tenu (secondes)','ST','SHP','k',0,0,'Descends tout en bas, talons au sol, coudes contre les genoux. Tiens-toi à un support si besoin. 0 kg.',[30,60]],
 g_bfly:['Papillon assis (secondes)','ST','SHP','',0,0,'Plantes de pieds collées, dos long, laisse les genoux descendre sans forcer. 0 kg.',[30,60]],
 // ---- sports de combat (kangourou) ----
 g_shad:['Shadow boxing (minutes par round)','BX','SHP','',0,0,'Garde haute, menton rentré, toujours en mouvement sur les appuis. Débutant : jab (bras avant) et direct (bras arrière) seulement. Expire à chaque coup. Note les minutes du round, 0 kg.',[2,3]],
 g_bag:['Sac de frappe (minutes par round)','BX','S','s',0,0,'Gants ou bandes obligatoires. Enchaîne jab, direct, crochet, puis recule. Frappe avec la rotation des hanches, pas seulement les bras. 0 kg.',[2,3]],
 g_rope:['Corde à sauter (minutes par round)','BX','SHP','k',0,0,'Petits sauts sur l’avant du pied, poignets qui tournent, coudes près du corps. Pas de corde ? Mime le geste. 0 kg.',[1,3]],
 g_sprawl:['Sprawls','CN','SHP','k',0,0,'Comme un burpee sans pompe : jette les jambes en arrière et plaque les hanches au sol, puis reviens vite en garde. 0 kg.',[6,12]],
 g_wood:['Bûcheron à la poulie (reps par côté)','RO','S','b',.25,2.5,'Bras tendus, tourne depuis les pieds et les hanches en tirant la poignée en diagonale. Contrôle le retour.'],
 g_mbrt:['Lancer rotatif de médecine-ball contre un mur (reps par côté)','RO','S','',.08,1,'De profil face au mur, charge la jambe arrière et lance en tournant les hanches, comme un crochet. Rattrape et recommence.'],
 g_pal:['Pallof press, anti-rotation (reps par côté)','RO','S','',.15,1,'De profil à la poulie, pousse les mains devant la poitrine sans laisser le buste tourner. Tiens 2 s bras tendus.'],
 g_rtw:['Rotations russes (reps par côté)','RO','SHP','b',0,0,'Assis, buste incliné en arrière, pieds au sol, tourne les épaules d’un côté puis de l’autre. 0 kg, ou un poids léger contre la poitrine.',[8,15]],
 // ---- street workout (chimpanzé) ----
 g_apull:['Tractions australiennes à la barre basse','RH','SP','',0,0,'Barre à hauteur de hanches, corps droit, tire la poitrine jusqu’à la barre. Plus dur : pieds surélevés. 0 kg.'],
 g_scap:['Tirage d’omoplates suspendu','RV','SP','',0,0,'Suspendu bras tendus, abaisse les épaules loin des oreilles sans plier les coudes, puis relâche. 0 kg.',[6,12]],
 g_cpull:['Tractions supination (chin-up)','RV','SP','x',0,2.5,'Paumes vers toi, tire jusqu’au menton au-dessus de la barre, redescends jusqu’aux bras tendus. 0 kg sans lest.',[3,10]],
 g_mup:['Muscle-up','RV','SP','x',0,0,'Traction explosive jusqu’à la poitrine, bascule les poignets au-dessus de la barre puis pousse comme un dips. Seulement si tu fais 10 tractions propres. 0 kg.',[1,5]],
 g_ipu:['Pompes inclinées, mains surélevées','PH','SHP','',0,0,'Mains sur un banc ou une table, corps gainé, poitrine jusqu’au bord. Plus la surface est basse, plus c’est dur. 0 kg.'],
 g_archp:['Pompes archer (reps par côté)','PH','SHP','sx',0,0,'Mains très écartées, descends vers une main en gardant l’autre bras tendu sur le côté. 0 kg.',[4,8]],
 g_dipb:['Dips sur un banc ou une chaise','TR','SHP','s',0,0,'Mains sur le bord, jambes devant, descends jusqu’à 90° aux coudes. Plus dur : jambes tendues. 0 kg.'],
 g_hspu:['Pompes en appui renversé contre un mur','PV','SP','sx',0,0,'Pieds contre le mur, descends la tête vers le sol en contrôle puis pousse. Commence par tenir la position. 0 kg.',[3,8]],
 g_pist:['Pistol squat assisté (reps par côté)','LU','SHP','kx',0,0,'Sur une jambe, l’autre tendue devant, descends en te tenant à un support, puis remonte. 0 kg.',[3,8]],
 g_hollow:['Hollow body (secondes)','CO','SHP','',0,0,'Sur le dos, bas du dos plaqué au sol, bras et jambes tendus décollés. Plus facile : genoux pliés. 0 kg.'],
 g_lsit:['L-sit sur barres ou deux chaises (secondes)','CO','SP','x',0,0,'Bras tendus, épaules basses, jambes tendues à l’horizontale. Plus facile : genoux pliés. 0 kg.',[10,30]],
 g_tuck:['Relevés de genoux suspendu','CO','SP','',0,0,'Suspendu, épaules engagées, monte les genoux vers la poitrine sans te balancer. 0 kg.',[8,15]],
 g_hang:['Suspension passive à la barre (secondes)','MO','SP','',0,0,'Suspendu bras tendus, épaules relâchées, respire. Décompresse le dos et renforce la poigne. 0 kg.',[20,45]],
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
 mobilite:{n:'Mobilité et souplesse',cr:'serpent',nw:1,nx:1,m:[8,12,3,75],a:[8,12,2,45],fin:[10,12,15],T:[['MO.c','MS.m','ST.a','HI.a','CO.c','MO.c','ST.a'],['MO.c','LU.m','ST.a','RH.a','CO.c','MO.c','ST.a'],['MO.c','MS.m','ST.a','PH.a','CO.c','MO.c','ST.a'],['MO.c','GL.m','ST.a','RV.a','CO.c','MO.c','ST.a'],['MO.c','MS.a','ST.a','CO.c','MO.c','ST.a','ST.a']]},
 combat:{n:'Sports de combat',cr:'kangourou',nw:1,need:'Technique, cardio et force, sans sparring : tout se fait dans le vide ou au sac.',m:[5,8,3,120],a:[8,12,3,60],p:[5,10,3,60],fin:[10,12,15],T:[['BX.p','SQ.m','PH.m','RO.a','CN.p','CO.c'],['BX.p','HI.m','RH.m','PL.p','RO.a','CO.c'],['BX.p','CN.p','BX.p','LU.a','RO.a','CO.c'],['BX.p','PL.p','PV.a','RV.a','CN.p','CO.c'],['BX.p','RO.a','CN.p','CO.c','MO.c']]},
 street:{n:'Street workout',cr:'chimpanze',nw:1,bw:1,need:'Il te faut une barre de traction : porte, parc ou salle.',m:[5,10,4,120],a:[8,15,3,75],fin:[8,10,12],T:[['RV.m','PH.m','RH.a','TR.a','CO.c','MO.c'],['LU.m','SQ.a','HI.a','PL.p','CO.c','GL.a'],['PH.m','RV.m','PV.a','RH.a','CO.c','CO.c'],['RV.m','PV.m','LU.a','CO.c','MO.c'],['PH.m','RH.m','RV.a','TR.a','CO.c','MO.c']]},
 hybride:{n:'Hybride',cr:'araignee',m:[5,8,4,150],a:[10,15,3,75],p:[3,5,3,90],fin:[10,12,15],T:[['SQ.m','PH.m','RV.a','CN.p','CO.c'],['HI.m','PV.m','RH.a','PL.p','CO.c'],['LU.m','PH.a','RV.a','CN.p','CO.c'],['SQ.m','RH.m','PV.a','PL.p'],['HI.m','PH.a','CN.p','MO.c']]}};
/* street workout : lest ajouté quand toutes les séries sont réussies au poids du corps (ceinture, gilet ou sac à dos) */
const GLEST={g_pull:2.5,g_cpull:2.5,g_dip:2.5,g_pu:2.5,g_apull:2.5,g_bwsq:2.5,g_rl:2,g_pist:2,g_sgb:2.5,g_hspu:0,g_tuck:1};
const GPAT={SQ:'Squat',HI:'Charnière',GL:'Fessiers',LU:'Jambes unilatéral',PH:'Poussée',PV:'Épaules',RH:'Tirage',RV:'Dos',AR:'Biceps',TR:'Triceps',SH:'Épaules',CA:'Mollets',CO:'Gainage',MO:'Mobilité',PL:'Explosivité',CN:'Cardio express',MS:'Force en amplitude',ST:'Étirements',BX:'Boxe',RO:'Rotation'};
const GDEF={name:'',prog:'forme',lvl:1,lieu:'S',days:3,dur:45,pains:[],cardio:'Tapis',quests:['sommeil','vert'],suivi:'complet',crea:'lapin',start:''};
/* zones de douleur : k genou, b dos, s épaule, n nuque, e coude, w poignet, h hanche, a cheville */
const GPAIN={genou:'k',dos:'b',epaule:'s',nuque:'n',coude:'e',poignet:'w',hanche:'h',cheville:'a'};
{const X={w:['g_bp','g_pu','g_ipu','g_archp','g_dpu','g_dpu2','g_ppu','g_pike','g_hspu','g_bcurl','g_burp','g_mc','g_sprawl','g_dip','g_dipb','g_bag'],
 e:['g_dip','g_dipb','g_dext','g_tpd','g_curl','g_bcurl','g_dpu','g_pull','g_cpull','g_mup','g_archp','g_hspu','g_bag'],
 h:['g_bsq','g_dl','g_pist','g_cos','g_pgob','g_dsq','g_pig','g_wl','g_bss','g_jsq','g_lfl','g_bj'],
 a:['g_jsq','g_bj','g_rope','g_burp','g_jj','g_sprawl','g_calf','g_pist','g_wl','g_mc'],
 n:['g_ohp','g_dohp','g_pike','g_hspu','g_bsq','g_dext','g_mup']};
 for(const [f,ids] of Object.entries(X))for(const k of ids)if(GLIB[k]&&!GLIB[k][3].includes(f))GLIB[k][3]+=f}
function gymCfg(){try{const c=JSON.parse(localStorage.getItem('gym_cfg')||'null');if(c)return {...GDEF,...c}}catch(e){}return {...GDEF}}
function gymPick(pat,cfg,used,day){day=day||new Set();
 const pl=cfg.lieu,bad=(cfg.pains||[]).map(p=>GPAIN[p]).filter(Boolean);
 const bw=(GPROG[cfg.prog]||{}).bw;
 const ok=k=>{const e=GLIB[k];if(e[1]!==pat||day.has(k))return false;if(bw&&e[4]!==0)return false;if(!e[2].includes(pl)&&!(pl==='S'&&e[2].includes('H'))&&!(bw&&e[2].includes('P')))return false;if((cfg.lvl<2||(GPROG[cfg.prog]||{}).nx)&&e[3].includes('x'))return false;return !bad.some(f=>e[3].includes(f))};
 let c=Object.keys(GLIB).filter(ok);
 if(!c.length){const alt={SQ:'GL',HI:'GL',LU:'GL',PV:'SH',PH:'PH',PL:'CN',RV:'RH',MS:'MO',ST:'MO',BX:'CN',RO:'CO'}[pat];if(alt&&alt!==pat)return gymPick(alt,cfg,used,day)}
 const sc=k=>{const e=GLIB[k];let v=used.has(k)?10:0;if(bw){if(!e[2].includes(pl))v+=2;if(cfg.lvl>=3&&!e[3].includes('x'))v+=1}return v};
 c.sort((a,b)=>sc(a)-sc(b));return c.slice(0,3)}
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
   ex.push({id:p+d+i,v,t:'dp',sets:Math.max(2,sets),rr:GLIB[v[0]][7]?GLIB[v[0]][7].slice():p==='MO'?[6,10]:sec?[20,40]:k==='c'?[8,15]:/^g_(pull|dip|negp)$/.test(v[0])?[4,10]:bw&&k!=='p'?(k==='m'?[8,15]:[10,20]):[R[0],R[1]],rpe:k==='c'?7:rpe,rest:R[3],c:GLIB[v[0]][6]})});
  const fm=G.fin.map(x=>Math.round(x*(cfg.dur===30?.6:cfg.dur>=60?1.3:1)));
  const cl=(Array.isArray(cfg.cardio)?cfg.cardio:[cfg.cardio]).filter(Boolean);FIN['f'+key]={m:cl.length?cl[d%cl.length]:'Tapis',v:fm,dl:Math.round(fm[0]*.7)};
  const names=[...new Set(ex.filter(e=>!/^(CO|MO|ST)/.test(e.id)).map(e=>GPAT[e.id.slice(0,2)]))].slice(0,3);
  /* 23/12 : chaque séance est nommée par ce qu'elle contient (zone + exercice principal), pour que A à F ne se ressemblent plus */
  const main=ex.filter(e=>!/^(CO|MO|ST)/.test(e.id)),pz=main.map(e=>e.id.slice(0,2)),up=pz.filter(p=>/^(PH|PV|RH|RV|AR|TR|SH)$/.test(p)).length,lo=pz.filter(p=>/^(SQ|HI|GL|LU|CA)$/.test(p)).length;
  const zone=up&&lo&&Math.min(up,lo)>=2?'Corps entier':up>lo?'Haut du corps':lo>up?'Bas du corps':G.n;
  const short=k=>GLIB[k][0].replace(/\s*\(.*\)$/,'');
  const head=main[0]?short(main[0].v[0]):G.n,others=main.slice(1,4).map(e=>short(e.v[0]));
  P[key]={n:`${zone} · ${head}`,s:others.join(', ')+(ex.some(e=>/^CO/.test(e.id))?' + gainage':''),min:cfg.dur,fin:'f'+key,ex}}
 return {P,FIN,G}}
