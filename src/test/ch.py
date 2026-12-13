exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'chf'),('oli.html',OLI,'cho')]:
      p,e=await page(b,'http://localhost:8765/'+url,u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(4000)
      await p.evaluate("document.querySelectorAll('#nz').forEach(n=>n.remove())")
      await p.click('[data-act=tab][data-v=quetes]');await p.wait_for_timeout(500)
      xp0=await p.evaluate("1")
      await p.click('[data-ch=plus] >> nth=0');await p.wait_for_timeout(300)
      if n=='cho':
        await p.fill('[data-ch=runx]','6');await p.press('[data-ch=runx]','Tab');await p.wait_for_timeout(1500)
      el=await p.query_selector('.chsec');await el.screenshot(path=n+'.png')
      print(n,(await p.inner_text('.chsec')).replace('\n',' | '),e)
    await b.close()
asyncio.run(main())
