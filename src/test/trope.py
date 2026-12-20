import asyncio,json
src=open('ray.py').read().replace("'crea':'gorille'","'crea':'chimpanze'").replace("'prog':'masse'","'prog':'street'");exec(src.split('async def main():\n  async with')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_v1_djnews','1')"%(json.dumps(db),json.dumps(json.dumps(CFG))))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    H=open('../site/gym.html').read().replace("S.st.lvl!==3","false").replace("sprite(S.st.lvl,'','djspr')","sprite(3,'','djspr')")
    await ctx.route("**/gym.html",lambda r:r.fulfill(body=H,content_type='text/html'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(3500)
    await p.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,#qz,#nzt,.arcade,#gzsplash').forEach(n=>n.remove())")
    await p.evaluate("document.querySelectorAll('#app .sprbox > canvas').forEach(n=>n.dataset.spr=3);paintAll()");await p.wait_for_timeout(800)
    await p.screenshot(path='rope_home.png')
    await p.evaluate("document.querySelector('.djgo').click()");await p.wait_for_timeout(1500)
    await p.screenshot(path='rope_dojo.png');print(errs[:3])
    await b.close()
asyncio.run(main())
