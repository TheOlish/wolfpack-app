import asyncio,json,copy
src=open('tact.py').read();exec(src[:src.index('\nasync def main():')])
async def op(b,url,uid,day,key):
  ctx=await b.new_context(viewport={'width':375,'height':760})
  await ctx.clock.set_fixed_time(day)
  await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};window.__LOG=[];localStorage.setItem('wpg_news','2');localStorage.setItem('wlf_news','1');localStorage.setItem('wpg_v1_oliprie','1');localStorage.setItem('%s','1');new MutationObserver(()=>document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove())).observe(document,{childList:true,subtree:true});"%(json.dumps(db),uid,key))
  await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
  q=await ctx.new_page();err=[];q.on('pageerror',lambda e:err.append(str(e)))
  await q.goto(url);await q.wait_for_timeout(3000);await q.evaluate(CLEAN)
  await q.evaluate("document.querySelectorAll('.pop,#pop,.modal.on').forEach(n=>n.remove())")
  return q,err
async def duel(q):
  await q.click('#nav [data-v=duel]');await q.wait_for_timeout(1200);return await q.evaluate(MAIN)
async def xp(q):
  await q.click('#nav [data-v=home]');await q.wait_for_timeout(600);return await q.evaluate("(document.querySelector('#app').innerText.match(/\\d+ XP/)||[''])[0]")
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for day in ['2026-12-13T11:00:00','2026-12-15T11:00:00']:
      d=day[:10];print('=====',d)
      for who,uid,key,old,new in [('OLI',OLI,'accueil_oli','oli_old.html','oli.html'),('FRE',FRE,'accueil_fre','fre_old.html','index.html')]:
        qo,eo=await op(b,'http://localhost:8765/'+old,uid,day,key);a=await duel(qo);xa=await xp(qo)
        qn,en=await op(b,'http://localhost:8765/'+new,uid,day,key);c=await duel(qn);xc=await xp(qn)
        print(who,'avant ajout : duel identique',a==c,'| XP',xa,xc,'| err',eo[:1],en[:1])
        await add(qn,'run' if who=='OLI' else 'sport',45,km=8 if who=='OLI' else None,sport=None if who=='OLI' else 'danse')
        c2=await duel(qn)
        print(who,'après ajout 45 min :',c2.split(' // ')[0].replace('\n',' ')[:90],'| identique au début:',c2==c)
        if who=='OLI':print('   ligne publiée oli:',await qn.evaluate("(d=>JSON.stringify({act:(d.act||[]).length,logs:d.logs.map(x=>x.date+(x.a?'*':'')),rev:d.rev}))(__DB.state.find(s=>s.owner==='u-oli'&&s.key==='duel').data)"))
        await qn.click('#nav [data-v=plan]');await qn.wait_for_timeout(400)
        print('   texte carte:',(await qn.evaluate("document.querySelector('.actcard p').innerText")))
        if en:print('   ERR',en)
    await b.close()
asyncio.run(main())
