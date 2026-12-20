import asyncio,json,sys
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
db['members'].append({'user_id':'u-ray','name':'Rayan','app':'gym'})
CFG={'name':'Rayan','prog':'combat','lvl':2,'lieu':'S','days':5,'dur':75,'pains':[],'cardio':'Vélo','quests':['sommeil','ecran'],'suivi':'complet','crea':'kangourou','start':'2026-12-12','at':1}
DAY=sys.argv[1] if len(sys.argv)>1 else '2026-12-15T18:30:00'
VIS="""[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return (s.position==='fixed')&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05&&e.offsetWidth>150&&e.offsetHeight>150}).map(e=>(e.id||e.className||e.tagName)+':'+(e.innerText||'').slice(0,90).replace(/\\n/g,' / ')).join('\\n')"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True)
    await ctx.clock.set_fixed_time(DAY)
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];if(!localStorage.getItem('gym_cfg')){localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');}"%(json.dumps(db),json.dumps(json.dumps(CFG))))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');
    for i in range(6):
      await p.wait_for_timeout(1500)
      v=await p.evaluate(VIS)
      print(f'--- t={1.5*(i+1)}s overlays:\n'+v)
      await p.screenshot(path=f'k_{i}.png')
    print('ERR',errs)
    await b.close()
asyncio.run(main())
