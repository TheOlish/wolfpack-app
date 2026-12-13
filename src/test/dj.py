exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'df'),('oli.html',OLI,'do')]:
      p,e=await page(b,'http://localhost:8765/'+url,u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(9000)
      await p.click('.djgo');await p.wait_for_timeout(1200);await p.screenshot(path=n+'.png')
      await p.click('[data-dj=col][data-c="#2bb673"]');await p.wait_for_timeout(500)
      t=await p.query_selector('.djtro')
      if t: await t.click();await p.wait_for_timeout(300)
      await p.screenshot(path=n+'2.png');await p.click('[data-dj=close]');await p.wait_for_timeout(300)
      await p.screenshot(path=n+'3.png');print(n,e)
    await b.close()
asyncio.run(main())
