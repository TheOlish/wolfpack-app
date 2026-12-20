import asyncio,json,sys,copy
src=open('tpz.py').read();exec(src[:src.index('async def main():\n  async with')])
def lg(id,date,mins,day='J1'):
  t0=int(__import__('datetime').datetime.fromisoformat(date+'T10:00:00').timestamp()*1000)
  return {'id':id,'owner':'u-ray','data':{'id':id,'day':day,'date':date,'week':2,'status':'done','t0':t0,'tf':t0,'doneAt':__import__('datetime').datetime.fromtimestamp((t0+mins*60000)/1000,__import__('datetime').timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),'ex':{'g_gsq':{'slot':'SQ00','n':'Goblet squat','alt':'','sets':[{'k':'w','kg':20,'reps':10,'tkg':20,'tr':'8-12'},{'k':'w','kg':20,'reps':10,'tkg':20,'tr':'8-12'}]}},'cardio':[{'m':'Tapis','q':'','lv':''}],'fb':{'nrj':'','pain':'','note':''},'extra':[]}}
async def run(b,logs,day='2026-12-22T20:00:00',quests=None):
    global db
    d0=copy.deepcopy(db);db['logs']=[x for x in db['logs'] if x.get('owner')!='u-ray']+logs
    if quests: db['quests']=[x for x in db['quests'] if x.get('owner')!='u-ray']+quests
    p,e=await page(b,day,dict(CFG,start='2026-12-14'));db=d0
    r=await p.evaluate("JSON.stringify({xpl:[__gr.xpl('b1'),__gr.xpl('b4')],xp:__gr.xp(),sess:__gr.sess(),cnt:__gr.cnt(),req:__gr.req(1),ch:__gr.rgch(),elig:__gr.elig()})")
    return r,e
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    old=[lg('a1','2026-12-15',40),lg('a2','2026-12-15',30,'J2')]
    new=[lg('b1','2026-12-21',40),lg('b2','2026-12-21',45,'J2'),lg('b3','2026-12-22',5,'J3'),lg('b4','2026-12-22',35,'J3')]
    print('anciennes (2 le même jour, avant le 21) :',*(await run(b,old)))
    print('nouvelles :',*(await run(b,new)))
    q=[{'owner':'u-ray','date':'2026-12-22','data':{'eau':3,'pas':9000,'chest':{'xp':2}}},{'owner':'u-ray','date':'2026-12-15','data':{'eau':3,'pas':9000,'chest':{'xp':40}}}]
    print('quêtes + coffres :',*(await run(b,[],quests=q)))
    st=[{'owner':'u-ray','key':'acts','data':{'list':[{'id':'aRun','t':'run','date':'2026-12-21','min':40,'at':1797900000000},{'id':'aYoga','t':'sport','date':'2026-12-22','min':45,'at':1797990000000}]}}]
    db['state']=[x for x in db['state'] if not (x.get('owner')=='u-ray' and x.get('key')=='acts')]+st
    print('2/jour + activités :',*(await run(b,new)))
    await b.close()
asyncio.run(main())
