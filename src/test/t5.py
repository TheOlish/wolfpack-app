import json,asyncio
from playwright.async_api import async_playwright
MOCK=open('mock.js').read();BASE=json.load(open('base.json'))
FRE='u-fre';OLI='u-oli'
W=lambda kg,r,e:{'k':'w','kg':kg,'reps':r,'enc':str(e),'rpe':10-e}
fl=[{'id':l['id'],'owner':FRE,'data':l} for l in BASE['logs']]
d7={'id':'d7','day':'J1','date':'2026-12-07','week':3,'status':'done','t0':0,'doneAt':'2026-12-07T15:00:00Z','ex':{'ht':{'slot':'ht','n':'Hip thrust barre','alt':'','sets':[{'k':'top','kg':162.5,'reps':8,'enc':'2','rpe':8}]}},'extra':[{'n':'Kick back poulie','sets':[W(25,12,2)]}],'cardio':[{'m':'Stairmaster','q':8,'lv':'5'},{'m':'Marche inclinée','q':15,'lv':'11'}],'fb':{'nrj':3}}
fl.append({'id':'d7','owner':FRE,'data':d7})
db={'members':[{'user_id':FRE,'name':'Fré','app':'fre'},{'user_id':OLI,'name':'Oli','app':'oli'}],'logs':fl,'checkins':[],'quests':[],'state':[{'owner':FRE,'key':'status','data':{'lvl':1}}]}
async def page(b,url,sess):
    ctx=await b.new_context(viewport={'width':375,'height':760})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};window.__LOG=[];localStorage.setItem('wpg_news','2');localStorage.setItem('wlf_news','1');"%(json.dumps(db),sess))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto(url);await p.wait_for_timeout(2000);return p,errs
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/index.html',FRE)
    await p.evaluate("document.querySelector('#evo').classList.remove('on')")
    duel=await p.evaluate("JSON.stringify((__DB.state.find(s=>s.owner==='u-fre'&&s.key==='duel')||{}).data.logs.slice(-1))")
    print('fre summary last',duel)
    await p.click('[data-act=nav][data-v=duel]');await p.wait_for_timeout(400)
    print('fre duel',(await p.inner_text('#app'))[:700].replace('\n',' | '))
    await p.click('[data-act=nav][data-v=home]');await p.wait_for_timeout(300)
    await p.click('[data-act=tab][data-v=seances]');await p.wait_for_timeout(200)
    await p.click('[data-act=start][data-d=J1]');await p.wait_for_timeout(400)
    print('fre prev',(await p.inner_text('#app'))[:600].replace('\n',' | '))
    print('errs',e)
    q,e2=await page(b,'http://localhost:8765/oli.html',OLI)
    await q.evaluate("document.querySelector('#evo').classList.remove('on')")
    for d in ['J1','J2']:
        await q.click('[data-act=nav][data-v=home]');await q.wait_for_timeout(300)
        await q.click('[data-act=tab][data-v=seances]');await q.wait_for_timeout(200)
        await q.click(f'[data-act=start][data-d={d}]');await q.wait_for_timeout(400)
        print('oli prev',d,(await q.inner_text('#app'))[:900].replace('\n',' | '))
    await q.click('[data-act=nav][data-v=duel]');await q.wait_for_timeout(400)
    print('oli duel',(await q.inner_text('#app'))[:500].replace('\n',' | '))
    print('errs2',e2);await b.close()
asyncio.run(main())
