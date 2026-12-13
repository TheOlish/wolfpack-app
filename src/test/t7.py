import json,asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,sess,tag in [('http://localhost:8765/index.html',FRE,'f'),('http://localhost:8765/oli.html',OLI,'o')]:
        p,e=await page(b,url,sess)
        await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3200)
        await p.click('[data-act=tab][data-v=quetes]');await p.wait_for_timeout(800)
        await p.locator('.qcard').first.scroll_into_view_if_needed()
        await p.screenshot(path=f'{tag}_q.png',full_page=True)
        print(tag,await p.locator('.qimg').count(),e)
    await b.close()
asyncio.run(main())
