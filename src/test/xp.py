import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p=await b.new_page(viewport={'width':756,'height':1344})
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/xprev.html');await p.wait_for_timeout(800)
    await p.screenshot(path='/tmp/xprev.png',clip={'x':0,'y':760,'width':420,'height':380});print(errs)
    await b.close()
asyncio.run(main())
