import asyncio
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await op(b,'http://localhost:8765/oli.html',OLI,'2026-12-18T17:00:00','accueil_oli')
    await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade,#nzt').forEach(n=>n.remove())")
    for d in ['J2','J3','J4']:
      await q.evaluate("document.querySelectorAll('#nav button')[1].click()");await q.wait_for_timeout(500)
      await q.evaluate(f"document.querySelector('[data-act=start][data-d={d}]').click()");await q.wait_for_timeout(700)
      t=await q.inner_text('#app');print(d,'|',' / '.join([x for x in t.split('\n') if x.strip()][:40]).replace('FICHE','')[:900]);print()
    print('err',e[:3]);await b.close()
asyncio.run(main())
