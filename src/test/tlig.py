import asyncio,json,copy
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    db.setdefault('members',[]).append({'user_id':'u-ray','name':'Rayan','app':'gym'})
    db.setdefault('state',[]).append({'owner':'u-ray','key':'duel','data':{'name':'Rayan','lvl':3,'crea':'Bananou','wk':{'2026-12-21':412}}})
    for who,uid,key,url in [('OLI',OLI,'accueil_oli','oli.html'),('FRE',FRE,'accueil_fre','index.html')]:
      for day in ['2026-12-20T11:00:00','2026-12-22T11:00:00']:
        q,err=await op(b,'http://localhost:8765/'+url,uid,day,key)
        if day.startswith('2026-12-22'):
          await add(q,'run' if who=='OLI' else 'sport',45,km=8 if who=='OLI' else None,sport=None if who=='OLI' else 'danse')
        await q.click('#nav [data-v=duel]');await q.wait_for_timeout(1800)
        lg=await q.evaluate("(document.querySelector('.lgcard')||{}).innerText||'(pas de ligue)'")
        pub=await q.evaluate("JSON.stringify(((__DB.state.find(s=>s.owner==='%s'&&s.key==='duel')||{}).data||{}).wk||{})"%uid)
        print(who,day[:10],'|',lg.replace('\n',' | ')[:260]);print('   publié wk:',pub,'| err',err[:1])
        if day.startswith('2026-12-22') and who=='OLI':await q.screenshot(path='lig_oli.png',full_page=False)
    await b.close()
asyncio.run(main())
