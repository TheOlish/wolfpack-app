import json,asyncio
exec(open('t5.py').read().split('async def main')[0])
W=lambda kg,r,e,k='w':{'k':k,'kg':kg,'reps':r,'enc':str(e),'rpe':10-e}
db['logs'].append({'id':'o2','owner':OLI,'data':{'id':'o2','day':'J2','date':'2026-12-08','week':1,'status':'done','t0':0,'doneAt':'2026-12-08T17:00:00Z','ex':{'row':{'slot':'row','n':'Rowing barre','alt':'','sets':[W(92.5,6,1,'top'),W(75,9,2,'bo'),W(75,9,2,'bo')]},'lat':{'slot':'lat','n':'Tirage vertical','alt':'','sets':[W(70,10,2),W(70,12,1),W(75,10,0)]}},'cardio':[]}})
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await page(b,'http://localhost:8765/oli.html',OLI)
    await q.evaluate("document.querySelector('#evo').classList.remove('on')");await q.wait_for_timeout(3000)
    await q.click('[data-act=tab][data-v=seances]');await q.wait_for_timeout(300)
    await q.click('[data-act=start][data-d=J2]');await q.wait_for_timeout(400)
    print((await q.inner_text('#app'))[:900].replace('\n',' | '),e)
    await b.close()
asyncio.run(main())
