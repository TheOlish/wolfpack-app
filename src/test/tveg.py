import asyncio
src=open('tfo.py').read().replace("viewport={'width':375,'height':760}","viewport={'width':390,'height':844},device_scale_factor=2");exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await op(b,'http://localhost:8765/oli.html',OLI,'2026-12-20T09:00:00','accueil_oli')
    await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade,#nzt').forEach(n=>n.remove())")
    await q.click('#nav [data-v=home]');await q.wait_for_timeout(600)
    el=await q.query_selector('.chcard:has-text("végétale")');await el.scroll_into_view_if_needed()
    await q.click('[data-ch=plus][data-k=vege]');await q.wait_for_timeout(1500)
    await q.evaluate("document.querySelectorAll('.arcade').forEach(n=>n.remove())")
    sec=await q.query_selector('.chsec');await sec.scroll_into_view_if_needed();await sec.screenshot(path='veg.png')
    print('err',e[:3]);await b.close()
asyncio.run(main())
