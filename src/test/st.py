exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/oli.html',OLI)
    await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(9000)
    await p.click('[data-act=info]');await p.wait_for_timeout(400)
    el=await p.query_selector('.panel');await el.screenshot(path='os.png')
    await p.click('[data-act=tab][data-v=evo]');await p.wait_for_timeout(300)
    print((await p.inner_text('#app'))[-900:].replace('\n',' | '),e)
    await b.close()
asyncio.run(main())
