import asyncio,json,sys
src=open('tpz.py').read();exec(src[:src.index('async def main():\n  async with')])
CFG3=dict(CFG,suivi='simple',lieu='S',start='2026-12-20')
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'2026-12-20T10:00:00',CFG3)
    el=await p.query_selector('.rgdec');print('offre visible:',bool(el))
    if el:
      await el.scroll_into_view_if_needed();await p.screenshot(path='dec_home.png')
      await p.evaluate(CLR);await p.evaluate("document.querySelector('.rgdec').click()");await p.wait_for_timeout(1000);await p.evaluate(CLR)
      await p.screenshot(path='dec_prev.png');print('vue',await p.evaluate("window.__app.S.view"))
      await p.evaluate("document.querySelector('[data-act=go]').click()");await p.wait_for_timeout(1000);await p.evaluate(CLR)
      print('séance:',await p.evaluate("window.__app.S.cur.day"),await p.evaluate("Object.keys(window.__app.S.cur.ex)"),'| Fait:',await p.evaluate("document.querySelectorAll('.b1').length"))
      await p.screenshot(path='dec_sess.png')
      n=await p.evaluate("document.querySelectorAll('.b1').length")
      for i in range(n): await p.evaluate(f"document.querySelectorAll('.b1')[{i}].click()");await p.wait_for_timeout(120)
      await p.evaluate(CLR);await p.evaluate("document.querySelector('[data-act=finish]').click()");await p.wait_for_timeout(2500);await p.evaluate(CLR)
      print('fin:',await p.evaluate("JSON.stringify(window.__app.S.logs.map(l=>[l.day,l.status]))"),'| offre encore:',bool(await p.query_selector('.rgdec')),'| prochaine:',await p.evaluate("(document.querySelector('.rgcta b')||{}).textContent"))
    print('err',e)
    await b.close()
asyncio.run(main())
