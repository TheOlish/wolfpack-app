# Auto-contrôle : chaque appli (et sa copie de test) s'ouvre sans erreur JavaScript.
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');ctx=await b.new_context(viewport={'width':390,'height':800})
    MOCK=open('mock.js').read()
    await ctx.add_init_script("window.__DB={};window.__USERS={};window.__SESS=null;window.__LOG=[];")
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    bad=0
    for f in ['gym.html','oli.html','index.html','darli.html','test/gym.html','test/oli.html','test/index.html','test/visite.html']:
      pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e,errs=errs:errs.append(str(e)[:160]))
      await pg.goto('http://localhost:8765/'+f+'?meteo=clear');await pg.wait_for_timeout(2500)
      ok=await pg.evaluate("!!document.querySelector('#acc .enter, #app .wrap, #qz, #evo.on')")
      print('LOAD',f,'OK' if ok and not errs else 'ECHEC',errs[:2]);bad+=0 if ok and not errs else 1
      await pg.close()
    print('LOAD TOTAL',bad);await b.close()
asyncio.run(main())
