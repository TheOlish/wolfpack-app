import asyncio,json,sys,copy
src=open('tgr.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    global db
    logs=[lg('b1','2026-12-21',40),lg('b4','2026-12-22',35,'J2')]
    for l in logs: l['data']['cardio']=[{'m':'Tapis','q':'15','lv':'7:30'}]
    logs[1]['data']['pr']=1
    q=[{'owner':'u-ray','date':'2026-12-21','data':{'eau':3,'pas':9000,'sommeil':8,'ecran':1}},{'owner':'u-ray','date':'2026-12-22','data':{'eau':3,'pas':9000}}]
    db['logs']=[x for x in db['logs'] if x.get('owner')!='u-ray']+logs;db['quests']=[x for x in db['quests'] if x.get('owner')!='u-ray']+q
    db['checkins']=[x for x in db['checkins'] if x.get('owner')!='u-ray']+[{'owner':'u-ray','date':'2026-12-21','data':{'date':'2026-12-21','forme':3}}]
    fr={'name':'Lisa','anim':'lapin','lvl':1,'logs':[{'date':'2026-12-22','n':'S','cardio':True,'b':0}],'sk':{'2026-12-21':{'s':125,'x':0,'ch':0,'c':40,'q':30,'b':0,'t':195}}}
    db['members'].append({'user_id':'u-lisa','name':'Lisa','app':'gym'});db['links']=[{'a':'u-ray','b':'u-lisa'}];db['state'].append({'owner':'u-lisa','key':'duel','data':fr})
    p,e=await page(b,'2026-12-23T20:00:00',dict(CFG,start='2026-12-14',days=3,quests=['sommeil','ecran']))
    print('défis:',await p.evaluate("__gr.chk()"))
    print('semaine:',await p.evaluate("JSON.stringify(__gr.dw('2026-12-21'))"))
    print('semaine passée (ancien barème):',await p.evaluate("JSON.stringify(__gr.dw('2026-12-14').m)"))
    print('publié sk:',await p.evaluate("JSON.stringify(__gr.dm().sk)"),'| wk:',await p.evaluate("JSON.stringify(__gr.dm().wk)"))
    await p.click('#nav [data-v=duel]');await p.wait_for_timeout(2500);await p.evaluate(CLR)
    await p.screenshot(path='sc_duel.png',full_page=True)
    d2=await p.query_selector('.d2card');print('carte ami:',(await d2.inner_text())[:300].replace('\n',' | ') if d2 else None)
    print('err',e)
    await b.close()
asyncio.run(main())
