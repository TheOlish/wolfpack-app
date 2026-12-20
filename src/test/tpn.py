import asyncio,json,sys
src=open('tpz.py').read();exec(src[:src.index('async def main():\n  async with')])
CFG2=dict(CFG,suivi='complet',pains=[],prog='forme')
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'2026-12-20T10:00:00',CFG2)
    await p.evaluate("document.querySelector('[data-act=start]').click()");await p.wait_for_timeout(1200)
    await p.evaluate("document.querySelector('[data-act=go]').click()");await p.wait_for_timeout(1200);await p.evaluate(CLR)
    ks=await p.evaluate("Object.keys(window.__app.S.cur.ex)");print('exos:',ks,'| boutons douleur',await p.evaluate("document.querySelectorAll('[data-act=pnopen]').length"))
    await p.click('[data-act=pnopen] >> nth=0');await p.wait_for_timeout(500)
    box=await p.query_selector('.pnbox');print('swap proposé:',await p.evaluate("(document.querySelector('[data-act=pnswap]')||{}).textContent"))
    card=await p.query_selector('.card.ex');await card.screenshot(path='pn_box.png')
    if await p.query_selector('[data-act=pnswap]'):
      await p.click('[data-act=pnswap]');await p.wait_for_timeout(800)
      print('après remplacement:',await p.evaluate("Object.keys(window.__app.S.cur.ex)"),'| note:',await p.evaluate("window.__app.S.cur.fb.pain"))
    await p.click('[data-act=pnopen] >> nth=1');await p.wait_for_timeout(400);await p.click('[data-act=pnstop]');await p.wait_for_timeout(500)
    k1=(await p.evaluate("Object.keys(window.__app.S.cur.ex)"))[1]
    print('arrêt:',await p.evaluate(f"window.__app.S.cur.ex['{k1}'].stop"),'| note:',await p.evaluate("window.__app.S.cur.fb.pain"))
    cards=await p.query_selector_all('.card.ex');await cards[1].screenshot(path='pn_stop.png')
    n=await p.evaluate("document.querySelectorAll('.card.ex').length");print('cartes',n)
    # finir la séance
    await p.evaluate("""document.querySelectorAll('[data-f=reps]').forEach(i=>{if(i.offsetParent){i.value='10';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}})""")
    await p.evaluate("document.querySelector('[data-act=finish]').click()");await p.wait_for_timeout(2500);await p.evaluate(CLR)
    print('fin:',await p.evaluate("JSON.stringify(window.__app.S.logs.map(l=>[l.day,l.status]))"),'err',e)
    await b.close()
asyncio.run(main())
