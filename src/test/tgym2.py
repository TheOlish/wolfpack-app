import asyncio,json
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
PROFILES=[
 ('Aaron',{'name':'Aaron','prog':'forme','lvl':1,'lieu':'S','days':3,'dur':30,'pains':[],'cardio':'Vélo','quests':['sommeil','sucre'],'suivi':'simple','crea':'lapin'}),
 ('Emma',{'name':'Emma','prog':'perte','lvl':2,'lieu':'S','days':3,'dur':45,'pains':['genou'],'cardio':'Vélo','quests':['vert','ecran'],'suivi':'simple','crea':'paresseux'}),
 ('Laura',{'name':'Laura','prog':'forme','lvl':1,'lieu':'P','days':2,'dur':45,'pains':['dos'],'cardio':'Marche rapide','quests':['cig','alcool'],'suivi':'complet','crea':'panthere'}),
 ('Coureur',{'name':'Sam','prog':'running','lvl':2,'lieu':'H','days':4,'dur':60,'pains':['epaule'],'cardio':'Course dehors','quests':['medit','lecture'],'suivi':'complet','crea':'aigle'}),
]
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for nm,cfg in PROFILES:
      cfg={**cfg,'start':'2026-12-12','at':1}
      ctx=await b.new_context(viewport={'width':390,'height':800})
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-%s'}};window.__LOG=[];localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_v1_nztest','1');"%(json.dumps(db),nm,json.dumps(json.dumps(cfg))))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/gym.html?meteo=clear');await p.wait_for_timeout(2500)
      await p.evaluate("document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove());const e=document.querySelector('#evo');e&&e.classList.remove('on')")
      q=await p.evaluate("[...document.querySelectorAll('.qcard h3')].map(h=>h.textContent).join(' / ')")
      await p.click('#nav [data-v=plan]');await p.wait_for_timeout(400)
      for d in ['J1','J2']:
        await p.click(f'[data-act=start][data-d={d}]');await p.wait_for_timeout(500)
        t=await p.inner_text('#app')
        print(nm,d,t[:260].replace('\n',' | '))
        await p.click('#nav [data-v=home]');await p.wait_for_timeout(300);await p.click('#nav [data-v=plan]');await p.wait_for_timeout(400)
      await p.click('#nav [data-v=duel]');await p.wait_for_timeout(500)
      await p.click('#nav [data-v=suivi]');await p.wait_for_timeout(600)
      print(nm,'quêtes:',q,'| ERR',errs)
      await ctx.close()
    await b.close()
asyncio.run(main())
