import asyncio
src=open('tfo.py').read();exec(src[:src.index('async def main():\n')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for d in ['J1','J2','J3','J4']:
      q,e=await op(b,'http://localhost:8765/index.html',FRE,'2026-12-22T11:00:00','accueil_fre')
      await q.evaluate(f"startDay('{d}')");await q.wait_for_timeout(600)
      t=await q.evaluate("(()=>{const h=[...document.querySelectorAll('#app h3')].find(x=>x.textContent==='Cardio');return h.parentElement.innerText.slice(0,520)})()")
      print('==',d,'|',t.replace('\n',' | '));print('err',e)
      if d=='J2':
        el=await q.evaluate_handle("[...document.querySelectorAll('#app h3')].find(x=>x.textContent==='Cardio').parentElement");await el.scroll_into_view_if_needed();await q.screenshot(path='fc.png')
      await q.context.close()
    await b.close()
asyncio.run(main())
