import asyncio,json,sys
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
db['members'].append({'user_id':'u-ray','name':'Rayan','app':'gym'})
CFG={'name':'Lisa','prog':'forme','lvl':1,'lieu':'S','days':3,'dur':45,'pains':[],'cardio':'Vélo','quests':['sommeil','ecran'],'suivi':'simple','crea':'lapin','start':'2026-12-12','at':1}
CLR="document.querySelectorAll('#nz,#nzr,#acc,#obp,#vr,#ld,.arcade').forEach(n=>n.remove());const e=document.querySelector('#evo');e&&e.classList.remove('on')"
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    await ctx.clock.set_fixed_time('2026-12-20T10:00:00')
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];if(!localStorage.getItem('gym_cfg')){localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_x','1')}"%(json.dumps(db),json.dumps(json.dumps(CFG))))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(4000);await p.evaluate(CLR)
    await p.evaluate("(()=>{const b=document.querySelector('[data-act=start]');b&&b.click()})()");await p.wait_for_timeout(1500);await p.evaluate(CLR)
    await p.evaluate("(()=>{const b=document.querySelector('[data-act=go]');b&&b.click()})()");await p.wait_for_timeout(1500);await p.evaluate(CLR)
    print('vue',await p.evaluate("window.__app.S.view"),'boutons Fait',await p.evaluate("document.querySelectorAll('.b1').length"))
    await p.click('.b1 >> nth=0');await p.wait_for_timeout(500);await p.evaluate(CLR)
    s=await p.evaluate("(()=>{const c=window.__app.S.cur;const k=Object.keys(c.ex)[0];return JSON.stringify(c.ex[k].sets[0])})()");print('série 1 après Fait:',s)
    print('bouton 1:',await p.evaluate("document.querySelector('.b1').textContent"))
    await p.screenshot(path='g1_sess.png',clip={'x':0,'y':0,'width':390,'height':844})
    el=await p.query_selector('.card.ex');await el.screenshot(path='g1_card.png')
    await p.click('.b1 >> nth=0');await p.wait_for_timeout(400);print('après 2e toucher:',await p.evaluate("(()=>{const c=window.__app.S.cur;const k=Object.keys(c.ex)[0];return c.ex[k].sets[0].reps})()"))
    await p.click('[data-act=g1det] >> nth=0');await p.wait_for_timeout(400);print('détail: inputs visibles',await p.evaluate("[...document.querySelectorAll('[data-f=kg]')].filter(e=>e.offsetWidth).length"))
    await p.click('[data-act=g1det] >> nth=0');await p.wait_for_timeout(400)
    n=await p.evaluate("document.querySelectorAll('.b1').length")
    for i in range(n):
      await p.evaluate(f"document.querySelectorAll('.b1')[{i}].click()");await p.wait_for_timeout(150)
    await p.evaluate(CLR);await p.evaluate("document.querySelector('[data-act=finish]').click()");await p.wait_for_timeout(2500);await p.evaluate(CLR)
    for t in ['Terminer','Valider','Oui']:
      try: await p.click('button:has-text("%s")'%t,timeout=800);await p.wait_for_timeout(1500)
      except Exception: pass
    print('fin:',await p.evaluate("JSON.stringify(window.__app.S.logs.map(l=>[l.day,l.status]))"),'vue',await p.evaluate("window.__app.S.view"))
    print('ERR',errs)
    await b.close()
asyncio.run(main())
