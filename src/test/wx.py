exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n,modes in [('index.html',FRE,'wf',['clear','night','rain','golden']),('oli.html',OLI,'wo',['clear','cloudy','snow','storm'])]:
      for m in modes:
        p,e=await page(b,f'http://localhost:8765/{url}?meteo={m}',u)
        await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3500)
        await p.evaluate("document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove())")
        await p.click('.djgo');await p.wait_for_timeout(900);await p.screenshot(path=f'{n}_{m}.png')
        if m=='clear':
          await p.click('[data-dj=close]');await p.click('[data-act=tab][data-v=quetes]');await p.wait_for_timeout(400)
          print(n,(await p.inner_text('.chsec')).replace('\n',' | '))
        await p.close()
    await b.close()
asyncio.run(main())
