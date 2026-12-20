import asyncio,json,sys,copy
src=open('tgr.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    global db
    days=['2026-11-30','2026-12-01','2026-12-02', '2026-12-14','2026-12-15','2026-12-16', '2026-12-21','2026-12-22','2026-12-23']
    db['logs']=[x for x in db['logs'] if x.get('owner')!='u-ray']+[lg('s%d'%i,d,40,'J%d'%(i%3+1)) for i,d in enumerate(days)]
    p,e=await page(b,'2026-12-28T10:00:00',dict(CFG,start='2026-11-30',days=3))
    print('série (semaine du 7 manquée, joker de décembre) :',await p.evaluate("JSON.stringify(__gr.stk())"),'| pastille:',await p.evaluate("(document.querySelector('.pill.fire')||{}).textContent"),e)
    await b.close()
asyncio.run(main())
