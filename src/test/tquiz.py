import asyncio,json
exec(open('ray.py').read().split('async def main():\n  async with')[0])
CASES=[(['Prendre du muscle'],'Musculation'),(['Progresser dans mon sport'],'Course à pied'),(['Perdre du gras','Être en forme, en meilleure santé'],'Aucun pour l’instant'),(['Gagner en souplesse'],'Yoga, danse ou gym douce'),(['Devenir plus fort','Progresser dans mon sport'],'Boxe ou sport de combat'),(['Muscler fessiers et jambes'],'Musculation')]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n,(goals,sport) in enumerate(CASES):
      ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS=null;window.__LOG=[];localStorage.setItem('accueil_gym','1');"%json.dumps(db))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(2500)
      await p.fill('#gzname','Test');await p.click('[data-gz=next]');await p.wait_for_timeout(200)
      for g in goals: await p.click(f'.qzo:text-is("{g}")');await p.wait_for_timeout(100)
      await p.click('[data-gz=next]');await p.wait_for_timeout(200)
      await p.click(f'.qzo:text-is("{sport}")');await p.wait_for_timeout(200);await p.click('#qz [data-gz=next]');await p.wait_for_timeout(300)
      opts=await p.evaluate("[...document.querySelectorAll('#qz .qzo')].slice(0,4).map(b=>b.innerText.replace(/\\n/g,' ')).join(' | ')")
      if n==0: await p.screenshot(path='quiz_prog.png',full_page=False)
      await p.click('#qz .qzo');await p.wait_for_timeout(200)
      # finir le quiz : 1er choix partout
      for _ in range(12):
        if await p.query_selector('[data-gz=crea]'):break
        nx=await p.query_selector('[data-gz=next]')
        os_=await p.query_selector_all('#qz .qzo')
        if os_: await os_[0].click();await p.wait_for_timeout(120)
        if os_ and nx:
          os_=await p.query_selector_all('#qz .qzo')
          if len(os_)>2: await os_[1].click();await p.wait_for_timeout(100)
          os_=await p.query_selector_all('#qz .qzo')
          if len(os_)>3: await os_[2].click();await p.wait_for_timeout(100)
          await p.click('[data-gz=next]')
        await p.wait_for_timeout(200)
      crea=await p.evaluate("[...document.querySelectorAll('[data-gz=crea]')].map(b=>b.dataset.k).join(',')")
      print(goals,'+',sport,'->',opts,'| créatures:',crea,'| err',errs[:2])
      await ctx.close()
    await b.close()
asyncio.run(main())
