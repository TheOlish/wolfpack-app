exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/index.html',FRE)
    await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(9000)
    el=await p.query_selector('.panel');await el.screenshot(path='fs0.png')
    await p.click('[data-act=info]');await p.wait_for_timeout(400)
    el=await p.query_selector('.panel');await el.screenshot(path='fs.png');print(e)
    await b.close()
asyncio.run(main())
