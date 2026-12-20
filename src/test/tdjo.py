import asyncio,sys
src=open('tfo.py').read().replace("viewport={'width':375,'height':760}","viewport={'width':390,'height':844},device_scale_factor=2");exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,uid,key,n in [('oli.html',OLI,'accueil_oli','oli'),('index.html',FRE,'accueil_fre','fre')]:
      q,e=await op(b,'http://localhost:8765/'+url,uid,'2026-12-18T09:00:00',key)
      await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade').forEach(n=>n.remove())");await q.click('#nav [data-v=home]');await q.wait_for_timeout(800)
      await q.evaluate("window.djRecs=k=>({n:4,top:null,best:100})")
      for f in [1,2]:
        await q.evaluate("document.querySelector('#dojo')&&document.querySelector('#dojo').classList.remove('on');document.querySelector('.djgo').click()")
        await q.wait_for_timeout(1200)
        await q.evaluate("(f)=>{document.querySelectorAll('#dojo canvas[data-spr]').forEach(n=>n.dataset.spr=f);paintAll()}",f)
        await q.wait_for_timeout(900)
        await q.screenshot(path=f'dj_{n}_{f}.png')
      print(n,e[:2])
    await b.close()
asyncio.run(main())
