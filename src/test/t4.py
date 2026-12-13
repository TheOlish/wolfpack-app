import json,asyncio
from playwright.async_api import async_playwright
MOCK=open('mock.js').read()
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':375,'height':760})
    db={'members':[{'user_id':'u-oli','name':'Oli','app':'oli'}],'logs':[],'checkins':[],'quests':[],'state':[]}
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-oli'}};window.__LOG=[];localStorage.setItem('wlf_news','1');localStorage.setItem('wlf_duel','|'+'x')"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/oli.html');await p.wait_for_timeout(1500)
    if await p.locator('#evo.on [data-act=duelok]').count(): await p.click('#evo [data-act=duelok]')
    await p.click('[data-act=tab][data-v=seances]');await p.wait_for_timeout(300)
    await p.click('[data-act=start][data-d=J2]');await p.wait_for_timeout(500)
    print('view',await p.evaluate('__app.S.view'),'drafts',await p.evaluate("__DB.logs.length"))
    await p.screenshot(path='prev.png',full_page=True)
    await p.click('[data-act=back]');await p.wait_for_timeout(300)
    await p.click('[data-act=start][data-d=J2]');await p.click('[data-act=go] >> nth=0');await p.wait_for_timeout(2500)
    print('view',await p.evaluate('__app.S.view'),'drafts',await p.evaluate("__DB.logs.length"))
    print(errs);await b.close()
asyncio.run(main())
