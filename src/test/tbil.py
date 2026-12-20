import asyncio,json,sys,copy
src=open('tgr.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    global db
    db['logs']=[x for x in db['logs'] if x.get('owner')!='u-ray']+[lg('s1','2026-12-02',40)]
    for day,lab in [('2026-12-23T10:00:00','mercredi'),('2026-12-28T09:00:00','lundi 9h')]:
      p,e=await page(b,day,dict(CFG,start='2026-11-30',days=3))
      print(lab,'| carte retour:',bool(await p.query_selector('.grret')))
      await p.click('#nav [data-v=suivi]');await p.wait_for_timeout(600);await p.evaluate(CLR)
      print('   bilan formulaire:',bool(await p.query_selector('[data-act=bilsave]')),'|',(await p.evaluate("(()=>{const c=[...document.querySelectorAll('.card h2')].find(h=>/Bilan/.test(h.textContent));return c?c.parentElement.innerText.slice(0,90):''})()")).replace('\n',' '))
      if await p.query_selector('[data-act=bilsave]'):
        await p.evaluate("document.querySelector('[data-act=bil][data-f=miroir]').click()");await p.wait_for_timeout(300)
        await p.evaluate("document.querySelector('[data-act=bilsave]').click()");await p.wait_for_timeout(600)
        print('   bilan daté:',await p.evaluate("JSON.stringify(__DB.checkins.filter(c=>c.owner==='u-ray').map(c=>c.date))"),'| score semaine passée b:',await p.evaluate("__gr.dw('2026-12-21').m.b"))
      if lab=='mercredi':
        await p.click('#nav [data-v=home]');await p.wait_for_timeout(600);await p.evaluate(CLR)
        await p.evaluate("document.querySelector('[data-act=grretok]').click()");await p.wait_for_timeout(500)
        await p.evaluate("document.querySelector('[data-act=start]').click()");await p.wait_for_timeout(800);await p.evaluate("document.querySelector('[data-act=go]').click()");await p.wait_for_timeout(800)
        print('   retour accepté -> objectif:',await p.evaluate("__gr.dw('2026-12-21').m.s>=0"),'récup auto:',await p.evaluate("window.__app.S.cur&&window.__app.S.cur.recup"))
      print('   err',e)
    await b.close()
asyncio.run(main())
