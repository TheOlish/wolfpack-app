exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'rf'),('oli.html',OLI,'ro')]:
      for W in [375,390]:
        p,e=await page(b,'http://localhost:8765/'+url,u)
        await p.set_viewport_size({'width':W,'height':800})
        await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(5000)
        await p.evaluate("document.querySelectorAll('#nz').forEach(n=>n.remove())")
        el=await p.query_selector('.panel');await el.screenshot(path=f'{n}{W}.png');print(n,W,e)
        await p.close()
    await b.close()
asyncio.run(main())
