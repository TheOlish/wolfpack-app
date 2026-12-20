import asyncio
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for who,uid in [('FRE',FRE),('OLI',OLI),('RAYAN','u-ray')]:
      for url in ['http://localhost:8765/gym.html','http://localhost:8765/test/gym.html']:
        q,e=await op(b,url,uid,'2026-12-20T09:00:00','gym_x')
        await q.wait_for_timeout(2500)
        print(who,url.split('8765')[1],'->',q.url.split('8765')[1],'|',await q.title(),'| err',e[:2])
    # nouvel appareil : pas de session, Fré se connecte depuis Gymonsters
    ctx=await b.new_context(viewport={'width':390,'height':844})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={'fre@x.fr':{id:'%s',p:'pw'}};window.__SESS=null;window.__LOG=[];"%(json.dumps(db),FRE))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    q=await ctx.new_page();e=[];q.on('pageerror',lambda x:e.append(str(x)))
    await q.goto('http://localhost:8765/gym.html');await q.wait_for_timeout(5000)
    await q.screenshot(path='fus_new.png')
    print('nouvel appareil, avant connexion :',(await q.evaluate("document.body.innerText"))[:200].replace('\n',' | '),e[:2])
    await b.close()
asyncio.run(main())
