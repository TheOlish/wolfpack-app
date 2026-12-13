import asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'af'),('oli.html',OLI,'ao')]:
      p,e=await page(b,'http://localhost:8765/'+url+'?meteo=clear',u)
      await p.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('accueil_')||k.endsWith('_nztest')).forEach(k=>localStorage.removeItem(k))")
      await p.reload();await p.wait_for_timeout(4500)
      await p.screenshot(path=n+'_1.png')
      nz1=await p.evaluate("!!document.getElementById('nz')")
      await p.click('#acc .enter');await p.wait_for_timeout(4000)
      gone=await p.evaluate("!document.getElementById('acc')");nz2=await p.evaluate("!!document.getElementById('nz')")
      await p.screenshot(path=n+'_2.png')
      await p.reload();await p.wait_for_timeout(2500)
      again=await p.evaluate("!!document.getElementById('acc')")
      print(n,'nz before',nz1,'acc gone',gone,'nz after',nz2,'shown again',again,e)
      await p.close()
    await b.close()
asyncio.run(main())
