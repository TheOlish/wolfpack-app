exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'xf'),('oli.html',OLI,'xo')]:
      p,e=await page(b,'http://localhost:8765/'+url,u)
      await p.evaluate("localStorage.setItem(LK_q='x','1')") if False else None
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(5000)
      await p.evaluate("document.querySelectorAll('#nz').forEach(n=>n.remove())")
      el=await p.query_selector('.panel');await el.screenshot(path=n+'p.png')
      await p.click('.djgo');await p.wait_for_timeout(1200);await p.screenshot(path=n+'d.png');print(n,e)
    await b.close()
asyncio.run(main())
