exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/index.html',FRE)
    await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(4000)
    await p.evaluate("document.querySelectorAll('#nz').forEach(n=>n.remove())")
    await p.click('[data-act=tab][data-v=seances]');await p.click('[data-act=start][data-d=J3]');await p.wait_for_timeout(400);await p.click('[data-act=go] >> nth=0');await p.wait_for_timeout(1200)
    await p.evaluate("window.__app.S.cur.t0=Date.now()-91*60000;window.dispatchEvent(new Event('focus'))");await p.wait_for_timeout(1500)
    print('popup',bool(await p.query_selector('#nzr')));await p.screenshot(path='rem.png')
    await p.click('[data-nzr=go]');await p.wait_for_timeout(800);print('popup after',bool(await p.query_selector('#nzr')))
    await p.evaluate("window.dispatchEvent(new Event('focus'))");await p.wait_for_timeout(1200);print('again?',bool(await p.query_selector('#nzr')),e)
    await b.close()
asyncio.run(main())
