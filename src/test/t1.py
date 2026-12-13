import json,asyncio
from playwright.async_api import async_playwright
MOCK=open('mock.js').read();BASE=json.load(open('base.json'))
FRE='u-fre';OLI='u-oli'
def dbinit(members,extra_state=[]):
    db={'members':members,'logs':[{'id':l['id'],'owner':FRE,'data':l} for l in BASE['logs']],'checkins':[{'owner':FRE,'date':c['date'],'data':c} for c in BASE['chk']],'quests':[],'state':extra_state}
    return db
OLID={'owner':OLI,'key':'duel','data':{'name':'Oli','crea':'Louvi','status':'Louveteau','logs':[{'date':'2026-12-06','n':'Push — Force','cardio':False}],'chk':[],'quests':{'2026-12-07':3},'rev':'1|x'}}
async def page(b,url,db,users,sess=None):
    ctx=await b.new_context(viewport={'width':375,'height':760})
    await ctx.add_init_script("window.__DB=%s;window.__USERS=%s;window.__SESS=%s;window.__LOG=[];"%(json.dumps(db),json.dumps(users),json.dumps(sess)))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    await ctx.route("https://fonts.googleapis.com/**",lambda r:r.fulfill(body=''))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:m.type=='error' and errs.append(m.text))
    await p.goto(url);await p.wait_for_timeout(800);return p,errs
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    users={'fre@x.fr':{'id':FRE,'p':'secret1'},'oli@x.fr':{'id':OLI,'p':'secret2'}}
    # Fré, première connexion
    p,errs=await page(b,'file://'+__import__('os').path.abspath('../site')+'/index.html',dbinit([{'user_id':OLI,'name':'Oli','app':'oli'}],[OLID]),users)
    print('login visible:',await p.is_visible('#lg_e'))
    await p.fill('#lg_e','fre@x.fr');await p.fill('#lg_p','bad123');await p.click('[data-act=lgin]');await p.wait_for_timeout(300)
    print('err:',await p.inner_text('#lg_m'))
    await p.fill('#lg_p','secret1');await p.click('[data-act=lgin]');await p.wait_for_timeout(1500)
    print('members:',await p.evaluate('__DB.members.map(m=>m.app)'))
    print('evo text:',(await p.inner_text('#evo'))[:120].replace('\n',' | '))
    await p.screenshot(path='f1.png')
    # fermer les popups
    for _ in range(4):
        for act in ['newsok','stno','duelok']:
            if await p.locator(f'#evo.on [data-act={act}]').count(): await p.click(f'#evo [data-act={act}]');await p.wait_for_timeout(700)
    print('LV:',await p.evaluate("document.querySelector('.lv b')&&document.querySelector('.lv b').textContent"),'logs',await p.evaluate('__app.S.logs.length'))
    await p.screenshot(path='f2.png',full_page=False)
    # quête pas
    pas=p.locator('input[data-q=pas]')
    if await pas.count():
        await pas.fill('9000');await pas.dispatch_event('change');await p.wait_for_timeout(2000)
    print('quests cloud:',await p.evaluate('__DB.quests.map(q=>[q.owner,q.date,q.data])'))
    print('duel pub:',await p.evaluate("JSON.stringify((__DB.state.find(s=>s.owner==='u-fre'&&s.key==='duel')||{}).data).slice(0,200)"))
    # duel tab
    await p.click('[data-act=nav][data-v=duel]');await p.wait_for_timeout(500);await p.screenshot(path='f3.png')
    print('duel nums:',await p.evaluate("[...document.querySelectorAll('.num')].map(n=>n.textContent)"))
    # realtime: Oli finit une séance
    await p.evaluate("""(()=>{const c=__CH.find(c=>c[0].startsWith('duel-'));c[2]({new:{owner:'u-oli',key:'duel',data:{name:'Oli',crea:'Louvi',status:'Louveteau',logs:[{date:'2026-12-06',n:'Push — Force',cardio:false},{date:'2026-12-07',n:'Pull — Force',cardio:true}],chk:[],quests:{},rev:'2|y'}}})})()""")
    await p.wait_for_timeout(500);print('live pop:',(await p.inner_text('#evo'))[:160].replace('\n',' | '))
    await p.screenshot(path='f4.png')
    print('errs',errs)
    # Oli sur son app
    db2=await p.evaluate('JSON.stringify(__DB)')
    q,errs2=await page(b,'file://'+__import__('os').path.abspath('../site')+'/oli.html',json.loads(db2),users)
    await q.fill('#lg_e','oli@x.fr');await q.fill('#lg_p','secret2');await q.click('[data-act=lgin]');await q.wait_for_timeout(1500)
    print('oli members:',await q.evaluate('__DB.members.map(m=>m.app)'))
    print('oli evo:',(await q.inner_text('#evo'))[:200].replace('\n',' | '))
    await q.screenshot(path='o1.png')
    for _ in range(4):
        for act in ['newsok','duelok']:
            if await q.locator(f'#evo.on [data-act={act}]').count(): await q.click(f'#evo [data-act={act}]');await q.wait_for_timeout(800)
    await q.click('[data-act=nav][data-v=duel]');await q.wait_for_timeout(500);await q.screenshot(path='o2.png',full_page=True)
    print('oli duel nums:',await q.evaluate("[...document.querySelectorAll('.num')].map(n=>n.textContent)"),'nav',await q.evaluate("[...document.querySelectorAll('#nav button')].map(b=>b.textContent)"))
    print('errs2',errs2)
    # Oli regarde l'app de Fré (coach)
    r,errs3=await page(b,'file://'+__import__('os').path.abspath('../site')+'/index.html',json.loads(await q.evaluate('JSON.stringify(__DB)')),users,{'user':{'id':OLI}})
    await r.wait_for_timeout(1200)
    print('viewer view:',await r.evaluate('[__app.S.view,__app.S.ro,__app.VIEW,__app.S.logs.length]'),'nav',await r.evaluate("[...document.querySelectorAll('#nav button')].map(b=>b.textContent)"))
    await r.screenshot(path='v1.png')
    print('errs3',errs3)
    await b.close()
asyncio.run(main())
