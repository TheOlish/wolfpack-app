import asyncio,json
src=open('tpz.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url in ['gym.html','oli.html','index.html']:
      p,e=await page(b,'2026-12-20T10:00:00',CFG) if url=='gym.html' else (None,None)
      if not p:
        ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};localStorage.setItem('accueil_oli','1');localStorage.setItem('accueil_fre','1');"%(json.dumps(db),'u-oli' if url=='oli.html' else 'u-fre'))
        await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
        p=await ctx.new_page();e=[];p.on('pageerror',lambda x:e.append(str(x)));await p.goto('http://localhost:8765/'+url);await p.wait_for_timeout(4000)
      await p.evaluate("document.fonts.ready")
      print(url,await p.evaluate("JSON.stringify(['Inter','Oswald','Rubik','Press Start 2P','Dela Gothic One'].map(f=>[f,document.fonts.check('700 16px \"'+f+'\"')]))"),[r for r in await p.evaluate("[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight)")][:8])
      await p.screenshot(path='font_'+url.replace('.html','')+'.png')
    await b.close()
asyncio.run(main())
