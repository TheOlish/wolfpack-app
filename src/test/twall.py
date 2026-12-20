import asyncio,json,sys,copy
src=open('tgr.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    global db
    db['logs']=[x for x in db['logs'] if x.get('owner')!='u-ray']+[lg('s%d'%i,d,40) for i,d in enumerate(['2026-12-14','2026-12-15','2026-12-21'])]
    p,e=await page(b,'2026-12-22T10:00:00',dict(CFG,start='2026-12-14'))
    await p.evaluate("document.querySelector('[data-rg=menu]')&&document.querySelector('[data-rg=menu]').click()");await p.wait_for_timeout(500)
    print('menu mur:',bool(await p.query_selector('#rgm [data-rg=wall]')))
    await p.evaluate("document.querySelector('#rgm [data-rg=wall]').click()");await p.wait_for_timeout(1200);await p.evaluate(CLR)
    w=await p.query_selector('#grwall');print('mur:',bool(w));
    if w: await w.screenshot(path='wall.png')
    print('err',e)
    await b.close()
asyncio.run(main())
