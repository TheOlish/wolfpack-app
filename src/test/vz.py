exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'vzf'),('oli.html',OLI,'vzo')]:
      p,e=await page(b,'http://localhost:8765/'+url+'?meteo=clear',u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3500)
      await p.evaluate("document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove())")
      await p.click('[data-act=nav][data-v=suivi]');await p.wait_for_timeout(800)
      el=await p.query_selector('.vzcard');
      svg=await p.query_selector('svg.vz')
      if svg:
        bb=await svg.bounding_box();await p.mouse.move(bb['x']+bb['width']*0.6,bb['y']+bb['height']/2);await p.wait_for_timeout(200)
      await el.screenshot(path=n+'.png');print(n,e)
    await b.close()
asyncio.run(main())
