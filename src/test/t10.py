import json,asyncio
exec(open('t5.py').read().split('async def main')[0])
W=lambda kg,r,e,k='w':{'k':k,'kg':kg,'reps':r,'enc':str(e),'rpe':10-e}
db['logs'].append({'id':'d8','owner':FRE,'data':{'id':'d8','day':'J2','date':'2026-12-08','week':3,'status':'done','t0':0,'doneAt':'2026-12-08T17:00:00Z','ex':{'lat':{'slot':'lat','n':'Tirage vertical','alt':'','sets':[W(50,12,2),W(50,10,1),W(50,10,0)]},'inc_s':{'slot':'incdb','n':'Développé incliné Smith','alt':'','sets':[W(42.5,8,0),W(40,8,1),W(40,7,0)]}},'cardio':[]}})
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await page(b,'http://localhost:8765/index.html',FRE)
    await q.evaluate("document.querySelector('#evo').classList.remove('on')");await q.wait_for_timeout(3000)
    await q.click('[data-act=tab][data-v=seances]');await q.wait_for_timeout(300)
    print((await q.inner_text('#app'))[-700:].replace('\n',' | '))
    await q.click('[data-act=start][data-d=J2]');await q.wait_for_timeout(400)
    print((await q.inner_text('#app'))[:900].replace('\n',' | '))
    await q.click('[data-act=go] >> nth=0');await q.wait_for_timeout(800)
    print('SESS',(await q.inner_text('#app'))[:500].replace('\n',' | '),e)
    await b.close()
asyncio.run(main())
