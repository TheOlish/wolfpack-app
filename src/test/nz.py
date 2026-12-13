import sys
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    shots=[]
    for app,u,days in [('index.html',FRE,[1,2,3,4]),('oli.html',OLI,[6,7])]:
      for d in days:
        p,e=await page(b,f'http://localhost:8765/{app}?nezumi={d}',u)
        await p.evaluate("document.querySelector('#evo').classList.remove('on')")
        await p.wait_for_timeout(4500)
        steps=await p.evaluate("document.querySelectorAll('#nz .nzdots i').length")
        for k in range(steps):
          await p.wait_for_timeout(1800);n=f'nz{app[0]}{d}_{k}.png';await p.screenshot(path=n);shots.append(n)
          if k<steps-1: await p.click('#nz .nznext')
        print(app,d,steps,e)
        await p.close()
    await b.close()
    print(' '.join(shots))
asyncio.run(main())
