import asyncio
src=open('tfo.py').read();exec(src[:src.index('async def main():\n')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for day in ['2026-12-16','2026-12-22','2026-12-29','2027-01-05','2027-01-12','2027-01-19','2027-02-02']:
      q,e=await op(b,'http://localhost:8765/index.html',FRE,day+'T11:00:00','accueil_fre')
      out=[]
      for d in ['J1','J2','J3','J4']:
        print(e[:2]) if d=="J1" else None;await q.evaluate(f"startDay('{d}')");await q.wait_for_timeout(250)
        t=await q.evaluate("(()=>{const h=[...document.querySelectorAll('#app h3')].find(x=>x.textContent==='Cardio');return h.parentElement.querySelector('.pres').innerText})()")
        out.append(d+': '+t.replace('Objectif : ',''))
      print(day,'W',await q.evaluate('ctx().W'),'|',' ; '.join(out),'| err',e[:1])
      await q.context.close()
    await b.close()
asyncio.run(main())
