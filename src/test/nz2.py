exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/oli.html',OLI)
    await p.evaluate("document.querySelector('#evo').classList.remove('on')")
    await p.wait_for_timeout(6000)
    print('lbl',await p.inner_text('#nz .nzday'),await p.inner_text('#nz .nzn'))
    tot=0
    while await p.query_selector('#nz'):
      await p.wait_for_timeout(700);await p.click('#nz .nznext');await p.wait_for_timeout(250)
      if await p.query_selector('#nz'):
        t=await p.inner_text('#nz .nztxt')
        if not t.endswith(('.','!','?','…')): await p.click('#nz .nznext');await p.wait_for_timeout(200)
      tot+=1
      if tot==8: await p.screenshot(path='nzall.png'); print(await p.inner_text('#nz .nzday'))
      if tot>40:break
    print('clicks',tot,await p.evaluate("localStorage.getItem('wlf_v1_nztest')"),e)
    await p.reload();await p.wait_for_timeout(5000);print('after reload nz?',bool(await p.query_selector('#nz')))
    await b.close()
asyncio.run(main())
