import json,asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,sess,tag in [('http://localhost:8765/index.html',FRE,'f'),('http://localhost:8765/oli.html',OLI,'o')]:
        p,e=await page(b,url,sess)
        await p.wait_for_timeout(300);await p.screenshot(path=f'{tag}_a1.png')
        print(tag,'arc:',await p.evaluate("(document.getElementById('arc')||{}).innerText"))
        await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3500)
        await p.click('[data-act=tab][data-v=quetes]') if await p.locator('[data-act=tab][data-v=quetes]').count() else None
        await p.wait_for_timeout(300)
        pas=p.locator('input[data-q=pas]')
        print(tag,'pas inputs',await pas.count())
        if await pas.count():
            await pas.fill('12000');await pas.dispatch_event('change');await p.wait_for_timeout(900)
            print(tag,'arc2:',(await p.evaluate("(document.getElementById('arc')||{}).innerText")).replace('\n',' | '))
            await p.screenshot(path=f'{tag}_a2.png')
        await p.wait_for_timeout(3000)
        await p.click('[data-act=nav][data-v=suivi]');await p.wait_for_timeout(500)
        el=p.locator('.troom').first
        if await el.count():
            await el.scroll_into_view_if_needed();await p.locator('.card:has(.troom)').screenshot(path=f'{tag}_room.png')
        print(tag,'room',await p.locator('.troom').count(),'errs',e)
    await b.close()
asyncio.run(main())
