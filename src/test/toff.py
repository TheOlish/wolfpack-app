import asyncio,json
src=open('tpz.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':844})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};if(!localStorage.getItem('gym_cfg')){localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1')}"%(json.dumps(db),json.dumps(json.dumps(CFG))))
    p=await ctx.new_page();e=[];p.on('pageerror',lambda x:e.append(str(x)))
    await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(5000)
    print('sw:',await p.evaluate("navigator.serviceWorker.controller?'contrôle':'pas encore'"))
    await p.reload();await p.wait_for_timeout(4000)
    print('sw après rechargement:',await p.evaluate("navigator.serviceWorker.controller?'contrôle':'non'"),'| caches:',await p.evaluate("caches.keys()"))
    await ctx.set_offline(True)
    await p.reload();await p.wait_for_timeout(5000)
    print('hors ligne :',await p.title(),'|',(await p.evaluate("document.body.innerText"))[:80].replace('\n',' '),'| err',e[:2])
    await p.screenshot(path='offline.png')
    await b.close()
asyncio.run(main())
