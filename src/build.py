import re,sys
from gym_build import gym_src as GSRC,gym_extra as GEX
from darli_build import darli_src as DSRC,dar_extra as DEX
from build_extra import duel_ch as DCH,oli_course as OCR,fre_ladder as FLD,no_timer as NTM,cardio_speed as CSP,fre_kcal as FKC,fre_uni as FUN,oli_stats as STX,fre_j2 as J2X,fre as FX,oli as OX,xp as XX,quests_fre as QF,quests_oli as QO
SUPA='<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js"></script>\n'
shim=open('shim.js').read()
LOGOUT=' · <button data-act="logout" style="background:none;border:0;color:inherit;text-decoration:underline;font:inherit;padding:0;cursor:pointer">Se déconnecter</button>'
import gym_build as _gb
GLINE_LITE="\n".join(l for l in _gb.GLINE.split("\n") if l.startswith(("const GLINE=","const GLNEW=","const GANIN=","const gLine=","const gImgs=","function gRowImg")))
def common(s,extra,ver,app):
    t='Gymonsters'
    ic='gym' if app in ('fre','oli') else app
    head=f'<link rel="manifest" href="manifest-{app}.json">\n<link rel="apple-touch-icon" href="{ic}-180.png">\n<link rel="icon" href="{ic}-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="{t}">\n'
    s=s.replace('<meta name="viewport"',head+'<meta name="viewport"',1)
    a="$('#nav').innerHTML=navH();paintAll();"
    assert a in s
    s=s.replace(a,a+"if(window.addNotif)addNotif();",1)
    s=s.replace("const LK=","let LK=",1)
    # put/del
    a=s.index("async function put(col,id,data){");b=s.index("const putSt=")
    s=s[:a]+s[b:]
    # boot
    a=s.index("/* ---------- démarrage ---------- */");b=s.index("})();",a)+5
    s=s[:a]+open('errlog.js').read()+"\n"+open('kbd.js').read()+"\n"+open('fond.js').read()+"\n"+open('nzsaison.js').read()+"\n"+extra+"\n"+open('names.js').read()+"\n"+open('arcade.js').read()+"\n"+open('xmas.js').read()+"\n"+open('dojo.js').read()+"\n"+open('nezumi.js').read()+"\n"+open('remind.js').read()+"\n"+open('chal.js').read()+"\n"+open('charts.js').read()+"\n"+open('reorg.js').read()+"\n"+open('onboard.js').read()+"\n"+open('accueil.js').read()+"\n"+open('league.js').read()+"\n"+(open('acts.js').read()+"\n" if app in ('oli','gym','dar','fre') else '')+(open('friends.js').read()+"\n" if app in ('oli','gym') else '')+(open('score1000.js').read()+"\n"+GLINE_LITE+"\n" if app in ('oli','fre') else '')+open('fiches.js').read()+"\n"+open('account.js').read()+"\n"+open('confirm.js').read()+"\n"+(open('pause.js').read()+"\n"+open('pain.js').read()+"\n"+open('decouverte.js').read()+"\n"+open('consent.js').read()+"\n"+open('regles.js').read()+"\n"+open('invite.js').read()+"\n"+open('defis.js').read()+"\n" if app=='gym' else '')+open('surprise.js').read()+"\n"+open('victory.js').read()+"\n"+open('xpcap.js').read()+"\n"+open('ecrans.js').read()+"\n"+open('trophees.js').read()+"\n"+open('pro.js').read()+"\n"+open('natif.js').read()+"\n"+open('vendor_qr.js').read()+"\n"+open('carte.js').read()+"\n"+open('rituels.js').read()+"\n"+open('motdoux.js').read()+"\n"+open('sons.js').read()+"\n"+open('evo_anime.js').read()+"\n"+open('eggs.js').read()+"\n"+open('voyage.js').read()+"\n"+open('story_data.js').read()+"\n"+open('story.js').read()+"\n"+open('bascule.js').read()+"\n"+open('jour1.js').read()+"\n"+open('accueil2.js').read()+"\n"+open('mois.js').read()+"\n"+open('annee.js').read()+"\n"+shim+s[b:]
    s=re.sub(r"const VERSION='[^']*'","const VERSION='%s'"%ver,s,1)
    s=s.replace('Version ${VERSION}</p>','Version ${VERSION}'+LOGOUT+'</p>')
    i=s.index('<script>');s=s[:i]+SUPA+s[i:]
    s=XX(s)
    if app in ('fre','oli'):
        s=GZB(s,app)
    return s
def GZB(s,app):
    import json as _j,re as _r
    from gym_build import GLINE as _G
    who={'fre':'Fré','oli':'Oli'}[app]
    s=_r.sub(r'<title>[^<]*</title>','<title>%s · Gymonsters</title>'%who,s,1)
    for a,b in [("APP_TITLE='Fré · Glute Club'","APP_TITLE='Fré · Gymonsters'"),("APP_TITLE='Oli · Wolfpack'","APP_TITLE='Oli · Gymonsters'"),
                ("sub:'Oli · Wolfpack'","sub:'Oli · Gymonsters'"),("sub:'Fré · Glute Club'","sub:'Fré · Gymonsters'"),
                ('<small id="sub">Oli · Wolfpack</small>','<small id="sub">Gymonsters</small>'),
                ('Wolfpack · version ${VERSION}','Gymonsters · version ${VERSION}')]:
        s=s.replace(a,b)
    keys=_r.findall(r"(\w+):\[",_G.split('const GLNEW')[0].split('const GLINE={',1)[1])
    s=s.replace('<body>','<body>'+open('gym_splash.html').read().replace('__GLINE_KEYS__',_j.dumps(keys)).replace('__LDK__','ld_'+app),1)
    hook="""/* écran de chargement Gymonsters (fondateurs) */
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(S.mode&&S.mode!=='pending'&&S.mode!=='loading'&&window.ldHide)ldHide();
 localStorage.setItem('ld_%s_fname',CREA[Math.max(0,Math.min(CREA.length-1,(S.st&&S.st.lvl)|0))]||'');
 const ds=(S.logs||[]).filter(l=>l.status==='done').map(l=>l.date).sort();if(ds.length)localStorage.setItem('ld_%s_last',ds[ds.length-1])}catch(e){}return x}}
{const _l=loginView;loginView=function(){try{window.ldHide&&ldHide()}catch(e){}return _l.apply(this,arguments)}}
"""%(app,app)
    k='window.__app={get S(){return S},get VIEW(){return VIEW}};'
    assert s.count(k)==1
    s=s.replace(k,k+'\n'+hook)
    return s
# ---- Fré
f=open('glute/index.html').read()
f=re.sub(r"const BASE_LOGS=\[.*?\];\n","const BASE_LOGS=[];\n",f,1,flags=re.S)
f=re.sub(r"const BASE_CHK=\[.*?\];\n","const BASE_CHK=[];\n",f,1,flags=re.S)
f=f.replace("const OPP_REV='2026-12-06a';","let OPP_REV='';")
f=f.replace("logs:[{date:'2026-12-06',n:'Push — Force',cardio:false}],chk:[]","logs:[],chk:[]")
f=f.replace("function patchLocal(){}\n","")
f=f.replace('<div class="vs" style="margin:0 auto">${WOLF}</div>','<div class="vs" style="margin:0 auto">${oppImg(\'oli\',OPP.lvl)}</div>')
assert 'WOLF}' not in f
f=f.replace('<li><b>Cardio</b> mieux noté','<li><b>Duel en direct</b> contre Oli : quand l’un finit sa séance, l’autre le voit tout de suite. Active les notifications pour être prévenue.</li>\n <li><b>Cardio</b> mieux noté',1)
f=(NTM(FLD(FUN(FKC(CSP(J2X(QF(FX(f)))))))))
f=common(f,open('fre_extra.js').read(),'6.2','fre')
assert 'BASE_LOGS=[];' in f and "let OPP_REV=''" in f
open('site/index.html','w').write(f)
# ---- Oli
o=open('oli_src.html').read()
o=o.replace("t.push(['suivi','Ma semaine']);","t.push(['duel','Duel']);t.push(['suivi','Ma semaine']);",1)
o=o.replace("$('#app').innerHTML=S.view==='sess'?","$('#app').innerHTML=S.view==='duel'?vDuel():S.view==='sess'?",1)
o=o.replace("#evo.on{display:flex}","#evo.on{display:flex}.vs{width:96px;height:96px;margin:0 auto}.vs svg{width:100%;height:100%}",1)
o=o.replace("$('#app').innerHTML=S.view==='duel'?vDuel():","$('#app').innerHTML=S.view==='duel'?vDuel():S.view==='prev'?vPrev():",1)
a=" else if(a==='start'){S.flash=null;S.stNo=0;if(S.cur&&S.cur.day===b.dataset.d){S.view='sess';render();return}if(S.cur)await flush();startDay(b.dataset.d)}"
assert a in o
o=o.replace(a," else if(a==='start'){S.flash=null;S.stNo=0;const d=b.dataset.d;if(S.cur&&S.cur.day===d){S.view='sess';render();return}const c=ctx();if(S.logs.find(l=>l.status==='draft'&&l.day===d&&l.week===c.W)){if(S.cur)await flush();startDay(d);return}S.prevDay=d;S.view='prev';render();scrollTo(0,0)}\n else if(a==='go'){if(S.cur)await flush();startDay(S.prevDay)}\n else if(a==='back'){S.view='home';render();scrollTo(0,0)}",1)
o=(OCR(NTM(CSP(STX(QO(OX(o)))))))
o_base=o
o=common(o,open('oli_prev.js').read()+open('oli_extra.js').read(),'5.2','oli')
o=o.replace('<div class="vs" style="margin:0 auto">${FREI}</div>','<div class="vs" style="margin:0 auto">${oppImg(\'fre\',OPP.lvl)}</div>')
assert 'FREI}' not in o
# appli d'Oli seulement : à partir de la 3e forme (Chasseur), son loup prend les illustrations du loup grand public (cybernétique)
assert o.count('const SPR_CACHE={};')==1
o=o.replace('const SPR_CACHE={};',"SPR_IMG[2]='creatures/loup2.png';SPR_IMG[3]='creatures/loup3.png';SPR_IMG[4]='creatures/loup4.png';const SPR_CACHE={};",1)
open('site/oli.html','w').write(o)
# ---- Darli (Gymonsters, maison)
d=DSRC(o_base)
d=common(d,DEX(open('oli_prev.js').read()+open('oli_extra.js').read())+"\n"+open('quiz.js').read(),'1.0','dar')
d=d.replace('<div class="vs" style="margin:0 auto">${FREI}</div>','<div class="vs" style="margin:0 auto">${oppImg(\'oli\',OPP.lvl)}</div>')
assert 'FREI}' not in d
open('site/darli.html','w').write(d)
# ---- Gymonsters (version test, multi-joueurs)
g=GSRC(o_base,open('gym_prog.js').read())
g=common(g,GEX(open('oli_prev.js').read()+open('oli_extra.js').read())+"\n"+open('gym_extra.js').read()+"\n"+open('gym_quiz.js').read()+"\n"+open('metrics.js').read(),'0.1','gym')
g=g.replace('<b>Sortie de nuit / fatigué</b>','<b>Fatigué(e) aujourd’hui ?</b>').replace('<li><b>Sortie de nuit / fatigué</b>','<li><b>Fatigué(e) aujourd’hui ?</b>')
import re as _re2,json as _js2
from gym_build import GLINE as _GL
_keys=_re2.findall(r"(\w+):\[",_GL.split('const GLNEW')[0].split('const GLINE={',1)[1])
g=g.replace('<body>','<body>'+open('gym_splash.html').read().replace('__GLINE_KEYS__',_js2.dumps(_keys)).replace('__LDK__','gym'),1)
g=g.replace('<div class="vs" style="margin:0 auto">${FREI}</div>','<div class="vs" style="margin:0 auto">${ombreImg(OPP.lvl)}</div>')
assert 'FREI}' not in g
open('site/gym.html','w').write(g)
print(len(f),len(o),len(d))

# ---- copie de test : mêmes applis, branchées sur le projet Supabase « gymonsters-test », stockage local séparé ----
import os as _os
_os.makedirs('site/test',exist_ok=True)
TEST_URL='https://lnazmxpgwizptkyvbiet.supabase.co';TEST_KEY='sb_publishable_MLCbob_8007tEik0QzsIGA_RqzqUqt5'
_HEAD="""<base href="../"><script>(function(){var P='T_',S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}})();</script><style>#tstb{position:fixed;left:6px;bottom:6px;z-index:2147483647;background:#ff3b30;color:#fff;font:700 10px/1 system-ui;padding:4px 6px;border-radius:6px;pointer-events:none;letter-spacing:.5px}</style>"""
for _n in ['index','oli','gym']:
    _h=open('site/%s.html'%_n).read()
    _u=_re2.search(r"SB_URL='([^']+)',SB_KEY='([^']+)'",_h)
    assert _u,_n
    _h=_h.replace(_u.group(0),"SB_URL='%s',SB_KEY='%s'"%(TEST_URL,TEST_KEY))
    _h=_h.replace('<head>','<head>'+_HEAD,1).replace('<body>','<body><div id="tstb">TEST</div>',1)
    open('site/test/%s.html'%_n,'w').write(_h)

# visite guidée : copie de gym sans serveur (faux backend dans le téléphone) + curseur guide
_h=open('site/gym.html').read()
_cdn=_re2.search(r'<script src="https://cdn\.jsdelivr\.net/npm/@supabase/supabase-js[^"]*"></script>',_h)
assert _cdn
_mk=open('test/mock.js').read().replace('window.__LDFAST=1;','',1)
for _a,_b in [("signUp:async({email,password})=>({data:{session:null},error:null})","signUp:async({email,password})=>{if((window.__USERS||{})[email])return {data:{},error:{message:'User already registered'}};const id='u-'+Math.random().toString(36).slice(2,8);window.__USERS[email]={id,p:password};sess={user:{id}};window.__SESS=sess;return {data:{session:sess},error:null}}"),
  ("sess={user:{id:u.id}};return {data:{session:sess},error:null}","sess={user:{id:u.id}};window.__SESS=sess;return {data:{session:sess},error:null}"),
  ("signOut:async()=>{sess=null}","signOut:async()=>{sess=null;window.__SESS=null}")]:
    assert _a in _mk,_a;_mk=_mk.replace(_a,_b)
_vh=_HEAD.replace("P='T_'","P='V_'").replace('#tstb{','#tstb{display:none;')
_h=_h.replace(_cdn.group(0),'<script>'+open('visite_pre.js').read()+'</script><script>'+_mk+'</script>',1)
_h=_h.replace('<head>','<head>'+_vh,1).replace('</body>','<script>'+open('guide.js').read()+'</script></body>',1)
open('site/test/visite.html','w').write(_h)
