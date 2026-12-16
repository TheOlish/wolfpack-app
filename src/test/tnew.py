import asyncio,json
exec(open('ray.py').read().split('async def main():\n  async with')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for prog,crea in [('combat','kangourou'),('street','chimpanze'),('mobilite','serpent')]:
      cfg=dict(CFG,prog=prog,crea=crea,lieu='P',lvl=1,dur=45,days=3)
      ctx=await b.new_context(viewport={'width':390,'height':780})
      await ctx.clock.install(time='2026-12-17T18:00:00')
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_nztest','1')"%(json.dumps(db),json.dumps(json.dumps(cfg))))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/gym.html');await p.clock.run_for(4000)
      await p.evaluate("document.querySelectorAll('#evo,#vr,.pop,#nz,#nzspot').forEach(n=>n.remove())")
      await p.evaluate("startDay('J1')");await p.wait_for_timeout(500)
      t=await p.evaluate("document.querySelector('#app').innerText.slice(0,700)")
      fi=await p.evaluate("(()=>{const b=document.querySelector('[data-act=fiche],[data-fi]');if(!b)return 'pas de bouton fiche';b.click();const m=document.getElementById('fim');return m?m.innerText.slice(0,120):'fiche non ouverte'})()")
      print('=====',prog,'\n',t.replace('\n',' | ')[:600],'\n FICHE:',fi.replace('\n',' | '),'\n ERR',errs)
      await p.screenshot(path=f'new_{prog}.png');await ctx.close()
    await b.close()
asyncio.run(main())
