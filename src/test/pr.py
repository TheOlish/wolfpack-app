import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/proto.html');await p.wait_for_timeout(1500)
    await p.screenshot(path='pr1.png',full_page=True)
    for t in ['seance','duel','prog']:
      await p.click(f'nav [data-tab={t}]');await p.wait_for_timeout(400);await p.screenshot(path=f'pr_{t}.png')
    await p.click('nav [data-tab=dojo]');await p.click('[data-menu]');await p.wait_for_timeout(400);await p.screenshot(path='pr_menu.png')
    print(errs)
    await b.close()
asyncio.run(main())
