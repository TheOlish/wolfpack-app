import asyncio,json
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def plan(q):
  await q.click('#nav [data-v=plan]');await q.wait_for_timeout(700)
  return await q.evaluate("document.querySelector('#app .top').innerText.replace(/\\n/g,' ')+' | FAIT:'+(document.querySelector('#app').innerText.match(/FAIT/gi)||[]).length")
async def main():
  # vraies données d'Oli : début le 6 déc, séances 6/8/10/12 en semaine 1
  st=[x for x in db['state'] if x['owner']==OLI and x['key'] in ('config',)]
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for day in ['2026-12-13T08:00:00','2026-12-14T08:00:00','2026-12-21T08:00:00']:
      for who,uid,key,old,new in [('OLI',OLI,'accueil_oli','oli_old.html','oli.html'),('FRE',FRE,'accueil_fre','fre_old.html','index.html')]:
        qo,eo=await op(b,'http://localhost:8765/'+old,uid,day,key);qn,en=await op(b,'http://localhost:8765/'+new,uid,day,key)
        if who=='OLI':
          for q in (qo,qn): await q.evaluate("(()=>{const S=window.__app.S;S.cfg.start='2026-12-06';S.logs=S.logs.filter(l=>l.date<'2026-12-06').concat([['2026-12-06','J1'],['2026-12-08','J2'],['2026-12-10','J3'],['2026-12-12','J4']].map(([d,j],i)=>({id:'t'+i,date:d,day:j,week:1,status:'done',ex:{}})))})()")
        print(day[:10],who,'avant:',await plan(qo),'| après:',await plan(qn),eo[:1],en[:1])
    await b.close()
asyncio.run(main())
