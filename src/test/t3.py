import json,asyncio
from playwright.async_api import async_playwright
MOCK=open('mock.js').read()
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':375,'height':760})
    db={'members':[{'user_id':'u-fre','name':'Fré','app':'fre'}],'logs':[],'checkins':[],'quests':[],'state':[]}
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-fre'}};window.__LOG=[];"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/oli.html');await p.wait_for_timeout(1500)
    print('login:',await p.is_visible('#lg_e'),await p.inner_text('#lg_m'))
    print('writes:',await p.evaluate('__LOG.length'),'members',await p.evaluate('__DB.members.map(m=>m.app)'))
    print(errs);await b.close()
asyncio.run(main())
