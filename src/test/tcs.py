import asyncio,json,sys
src=open('tpz.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    # 1. inscription
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2)
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS=null;window.__LOG=[];"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    q=await ctx.new_page();e0=[];q.on('pageerror',lambda x:e0.append(str(x)))
    await q.goto('http://localhost:8765/gym.html');await q.wait_for_timeout(4500)
    await q.click('text=Entrer');await q.wait_for_timeout(1200);await q.click('#qz >> text=me connecter');await q.wait_for_timeout(800)
    await q.fill('#lg_e','new@x.fr');await q.fill('#lg_p','secret1')
    await q.evaluate("document.querySelector('[data-act=lgup]').click()");await q.wait_for_timeout(800)
    print('sans case:',await q.evaluate("document.querySelector('#lg_m').textContent"),'| signups',await q.evaluate("__LOG.filter(x=>x[0]==='signup').length"))
    ev=await q.query_selector('#evo .news');await ev.screenshot(path='cs_login.png')
    await q.check('#lg_cs');await q.evaluate("document.querySelector('[data-act=lgup]').click()");await q.wait_for_timeout(1200)
    print('avec case:',(await q.evaluate("document.querySelector('#lg_m').textContent"))[:60],'| accord local:',await q.evaluate("localStorage.getItem('gz_consent')"),e0)
    await ctx.close()
    # 2. compte existant sans accord
    p,e=await page(b,'2026-12-20T10:00:00',dict(CFG,pains=['genou']))
    await p.wait_for_timeout(3000);await p.evaluate(CLR);await p.evaluate("render()") if False else None
    await p.click('#nav [data-v=suivi]');await p.wait_for_timeout(500);await p.click('#nav [data-v=home]');await p.wait_for_timeout(800);await p.evaluate(CLR)
    c=await p.query_selector('.cscard');print('carte demande:',bool(c))
    if c: await c.screenshot(path='cs_card.png')
    await p.evaluate("document.querySelector('[data-act=csno]').click()");await p.wait_for_timeout(800)
    print('refus -> body:',await p.evaluate("document.body.className"),'| cloud:',await p.evaluate("JSON.stringify((__DB.state.find(s=>s.owner==='u-ray'&&s.key==='consent')||{}).data)"),'| douleurs cfg:',json.loads(await p.evaluate("localStorage.getItem('gym_cfg')")).get('pains'),'| carte:',bool(await p.query_selector('.cscard')))
    await p.evaluate("document.querySelector('[data-act=start]').click()");await p.wait_for_timeout(1000);await p.evaluate("document.querySelector('[data-act=go]').click()");await p.wait_for_timeout(1000);await p.evaluate(CLR)
    print('séance: champ douleur visible',await p.evaluate("[...document.querySelectorAll('[data-f=pain]')].some(x=>x.offsetParent)"),'| bouton Ça fait mal visible',await p.evaluate("[...document.querySelectorAll('[data-act=pnopen]')].some(x=>x.offsetParent)"))
    print('err',e)
    await b.close()
asyncio.run(main())
