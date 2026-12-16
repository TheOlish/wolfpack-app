import asyncio,json,sys
exec(open('ray.py').read().split('async def main():\n  async with')[0])
db['state'].append({'owner':'u-ray','key':'gymcfg','data':CFG})
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':780})
    await ctx.clock.install(time='2026-12-15T09:00:00')
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];localStorage.setItem('accueil_gym','1');"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');await p.clock.run_for(5000);await p.wait_for_timeout(800)
    print(await p.evaluate("document.body.innerText.slice(0,300)"))
    await p.screenshot(path='r3.png')
    print('ERR',errs);await b.close()
asyncio.run(main())
