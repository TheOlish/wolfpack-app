import asyncio,json
exec(open('ray.py').read().split('async def main():\n  async with')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for prog,exs in [('street',[('g_pull','RV00','10'),('g_dip','PH01','10')]),('forme',[('g_pu','PH01','15')]),('forme_P',[('g_pu','PH01','15')])]:
      cfg=dict(CFG,prog=prog.split('_')[0],lvl=3,lieu='P' if prog.endswith('_P') else 'S',dur=45,days=4,start='2026-12-07')
      d2=json.loads(json.dumps(db))
      ex={k:{'slot':sid,'n':k,'alt':'','sets':[{'kg':'0','reps':r,'rpe':''} for _ in range(5)]} for k,sid,r in exs}
      d2['logs'].append({'owner':'u-ray','id':'L1','data':{'id':'L1','day':'J1','date':'2026-12-14','week':2,'status':'done','ex':ex,'extra':[],'cardio':[],'fb':{}}})
      ctx=await b.new_context(viewport={'width':390,'height':780})
      await ctx.clock.install(time='2026-12-17T18:00:00')
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_nztest','1')"%(json.dumps(d2),json.dumps(json.dumps(cfg))))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/gym.html');await p.clock.run_for(4000)
      await p.evaluate("document.querySelectorAll('#evo,#vr,.pop,#nz,#nzspot').forEach(n=>n.remove())")
      await p.evaluate("startDay('J1')");await p.wait_for_timeout(500)
      tags=await p.evaluate("[...document.querySelectorAll('#app .tag')].map(t=>t.innerText).join(' || ')")
      kgs=await p.evaluate("[...document.querySelectorAll('#app input[data-f=kg]')].slice(0,6).map(i=>i.value||i.placeholder).join(',')")
      print(prog,'| tags:',tags[:400],'| kg:',kgs,'| err',errs)
      await ctx.close()
    await b.close()
asyncio.run(main())
