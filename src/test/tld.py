import asyncio,json
exec(open('ray.py').read().split('async def main():\n  async with')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name,last in [('normal','2026-12-15'),('evil','2026-12-01')]:
      ctx=await b.new_context(viewport={'width':390,'height':780})
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_nztest','1');localStorage.setItem('gym_form','2');localStorage.setItem('gym_fname','Mékagor');localStorage.setItem('gym_last','%s')"%(json.dumps(db),json.dumps(json.dumps(CFG)),last))
      async def slow(r):
        await asyncio.sleep(3);await r.fulfill(body=MOCK,content_type='application/javascript')
      await ctx.route("https://cdn.jsdelivr.net/**",slow)
      p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/gym.html',wait_until='commit');await p.wait_for_timeout(1200)
      await p.screenshot(path=f'ld_{name}.png')
      vis1=await p.evaluate("!!document.getElementById('ld')")
      await p.wait_for_timeout(5000)
      vis2=await p.evaluate("!!document.getElementById('ld')")
      print(name,'écran visible au début:',vis1,'| encore là après 6 s:',vis2,'| cache forme:',await p.evaluate("localStorage.getItem('gym_form')+' '+localStorage.getItem('gym_last')"),'| err',errs)
      await ctx.close()
    await b.close()
asyncio.run(main())
