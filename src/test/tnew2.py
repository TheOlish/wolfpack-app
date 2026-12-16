import asyncio,json
exec(open('ray.py').read().split('async def main():\n  async with')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for force in [False,True]:
      ctx=await b.new_context(viewport={'width':390,'height':780})
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS=null;window.__LOG=[];localStorage.setItem('accueil_gym','1');"%json.dumps(db))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      if force:
        H=open('../site/gym.html').read().replace("const GHAS=a=>!!GLINE[a];","const GHAS=a=>true;")
        await ctx.route("**/gym.html",lambda r:r.fulfill(body=H,content_type='text/html'))
      p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(2500)
      fi=await p.evaluate("['g_shad','g_pig','g_mup','g_rtw'].map(k=>{fiOpen(k);const m=document.getElementById('fim');const t=m?m.innerText.slice(0,60).replace(/\\n/g,' '):'X';m&&m.remove();return t}).join(' || ')")
      await p.fill('#gzname','Test');await p.click('[data-gz=next]') if await p.query_selector('[data-gz=next]') else None
      await p.wait_for_timeout(400)
      opts=await p.evaluate("[...document.querySelectorAll('.qzo')].map(b=>b.innerText).join(' / ')")
      print('images forcées' if force else 'sans images','->',opts,'\n  fiches:',fi,'\n  err',errs)
      if force:
        for label in ['Sports de combat, boxe','Street workout, poids du corps','Souplesse et mobilité','Un peu de tout']:
          await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(2000)
          await p.fill('#gzname','T');await p.click('[data-gz=next]');await p.wait_for_timeout(300)
          for _ in range(14):
            if await p.query_selector('.qzc'):break
            if label and await p.query_selector(f'.qzo:text-is("{label}")'):
              await p.click(f'.qzo:text-is("{label}")');label_used=label;label=None;await p.wait_for_timeout(300);continue
            cont=await p.query_selector('#qz button.btn.full')
            if cont:
              os_=await p.query_selector_all('.qzo');await os_[1].click();await p.wait_for_timeout(100);os_=await p.query_selector_all('.qzo');await os_[2].click();await p.wait_for_timeout(100)
              await p.click('#qz button.btn.full')
            else:
              await p.click('.qzo')
            await p.wait_for_timeout(300)
          cr=await p.evaluate("[...document.querySelectorAll('.qzc span')].map(b=>b.innerText.replace(/\s+/g,' ')).join(' / ')")
          c=await p.query_selector('.qzc');await c.click();await p.wait_for_timeout(300)
          print(' ',label_used,'| créatures:',cr,'| récap:',(await p.evaluate("document.querySelector('.qzrec').innerText")).replace('\n',' | '))
      await ctx.close()
    await b.close()
asyncio.run(main())
