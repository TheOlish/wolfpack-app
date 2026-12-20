import asyncio,json,sys
src=open('tg1.py').read();exec(src[:src.index('async def main():\n  async with')])
async def page(b,day,cfg):
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
    await ctx.clock.set_fixed_time(day)
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];if(!localStorage.getItem('gym_cfg')){localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');localStorage.setItem('gym_x','1')}"%(json.dumps(db),json.dumps(json.dumps(cfg))))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(4000);await p.evaluate(CLR)
    return p,errs
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'2026-12-20T10:00:00',CFG)
    print('W avant:',await p.evaluate("ctxW=(()=>{try{return document.querySelector('#app').innerText.match(/JOUR \\d+/)[0]}catch(e){return '?'}})()"))
    await p.click('#nav [data-v=suivi]');await p.wait_for_timeout(800);await p.evaluate(CLR)
    c=await p.query_selector('.pzcard');await c.scroll_into_view_if_needed();await c.screenshot(path='pz_card.png')
    await p.click('[data-act=pzgo][data-w="14"]');await p.wait_for_timeout(800)
    cfg=json.loads(await p.evaluate("localStorage.getItem('gym_cfg')"));print('pauses:',cfg.get('pauses'),'| état cloud:',await p.evaluate("JSON.stringify((__DB.state.find(s=>s.owner==='u-ray'&&s.key==='gymcfg')||{}).data&&(__DB.state.find(s=>s.owner==='u-ray'&&s.key==='gymcfg')).data.pauses)"))
    await p.click('#nav [data-v=home]');await p.wait_for_timeout(800);await p.evaluate(CLR)
    ban=await p.query_selector('.pzban');print('bandeau accueil:',bool(ban))
    await p.screenshot(path='pz_home.png')
    print('err',e)
    for day in ['2026-12-27T10:00:00','2027-01-05T10:00:00']:
      p2,e2=await page(b,day,cfg)
      print(day[:10],'jour programme:',await p2.evaluate("(document.querySelector('#app').innerText.match(/JOUR \\d+/)||['?'])[0]"),'| bandeau:',bool(await p2.query_selector('.pzban')),'| gym_last:',await p2.evaluate("localStorage.getItem('gym_last')"),'| err',e2)
    # reprise anticipée
    p3,e3=await page(b,'2026-12-24T10:00:00',cfg)
    await p3.click('.pzban [data-act=pzstop]');await p3.wait_for_timeout(600)
    print('reprise le 24 :',json.loads(await p3.evaluate("localStorage.getItem('gym_cfg')")).get('pauses'),'bandeau:',bool(await p3.query_selector('.pzban')),'|',(await p3.evaluate("(document.querySelector('#app').innerText.match(/JOUR \\d+/)||['?'])[0]")))
    await b.close()
asyncio.run(main())
