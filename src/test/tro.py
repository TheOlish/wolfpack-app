exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n,v in [('index.html',FRE,'tfk','k'),('oli.html',OLI,'tok','k')]:
      p,e=await page(b,f'http://localhost:8765/{url}?meteo=clear&kkdemo=1',u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3500)
      await p.evaluate("document.querySelectorAll('#nz,#nzr,#arc').forEach(n=>n.remove())")
      await p.click('.djgo');await p.wait_for_timeout(900)
      await p.evaluate("document.querySelectorAll('#arc,.arc').forEach(n=>n.remove())")
      await p.screenshot(path=n+'.png');print(n,e)
      await p.close()
    await b.close()
asyncio.run(main())
