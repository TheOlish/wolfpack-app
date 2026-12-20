import asyncio
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await op(b,'http://localhost:8765/index.html',FRE,'2026-12-22T09:00:00','accueil_fre')
    await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade,#nzt').forEach(n=>n.remove())")
    await q.evaluate("document.querySelectorAll('#nav button')[1].click()");await q.wait_for_timeout(500)
    await q.evaluate("document.querySelector('[data-act=start][data-d=J4]').click()");await q.wait_for_timeout(500)
    await q.evaluate("document.querySelector('[data-act=go]').click()");await q.wait_for_timeout(1200)
    await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade,#nzt').forEach(n=>n.remove())")
    print('dbg',(await q.inner_text('#app'))[:200].replace('\n',' | '),await q.evaluate("document.querySelectorAll('[data-f=ck]').length"))
    await q.fill('input[data-f=ck]','245');await q.wait_for_timeout(300)
    el=await q.query_selector('.ckc');await el.scroll_into_view_if_needed();await q.wait_for_timeout(300)
    box=await el.bounding_box();await q.screenshot(path='kcal.png',clip={'x':0,'y':max(0,box['y']-160),'width':375,'height':260})
    print('err',e[:2])
    await b.close()
asyncio.run(main())
