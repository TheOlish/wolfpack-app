import asyncio,json,sys,copy
src=open('tgr.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'2026-12-21T10:00:00',dict(CFG,start='2026-12-14',quests=['sommeil','ecran']))
    await p.wait_for_timeout(1500)
    print('quêtes affichées:',await p.evaluate("document.querySelectorAll('.qcard').length"),'| anneau:',await p.evaluate("(document.querySelector('.rgring b')||{}).textContent"),'| cfg:',json.loads(await p.evaluate("localStorage.getItem('gym_cfg')"))['quests'])
    for k in ['etire']:
      await p.evaluate(f"document.querySelector('[data-act=qchk][data-k={k}]').click()");await p.wait_for_timeout(500)
    print('xp:',await p.evaluate("JSON.stringify(__gr.xp())"))
    await p.click('#nav [data-v=suivi]');await p.wait_for_timeout(700);await p.evaluate(CLR)
    await p.evaluate("document.querySelector('[data-act=gqopen]').click()");await p.wait_for_timeout(400)
    for k in ['etire','prot','journal']:
      await p.evaluate(f"document.querySelector('[data-act=gqtog][data-k={k}]').click()");await p.wait_for_timeout(150)
    print('sélection modale:',await p.evaluate("[...document.querySelectorAll('[data-act=gqtog]')].filter(b=>b.getAttribute('style')).map(b=>b.dataset.k)"))
    n=await p.query_selector('#evo .news');await n.screenshot(path='q5_pick.png')
    await p.evaluate("[...document.querySelectorAll('[data-act=gqtog]')].filter(b=>b.getAttribute('style')).slice(3).forEach(b=>b.click())")
    sel=await p.evaluate("[...document.querySelectorAll('[data-act=gqtog]')].filter(b=>b.getAttribute('style')).map(b=>b.dataset.k)");print('après ajustement',sel)
    await p.evaluate("document.querySelector('[data-act=gqsave]').click()");await p.wait_for_timeout(500)
    print('nouvelles habitudes:',json.loads(await p.evaluate("localStorage.getItem('gym_cfg')"))['quests'],'err',e)
    await p.click('#nav [data-v=home]');await p.wait_for_timeout(700);await p.evaluate(CLR)
    sec=await p.query_selector('.rgday');await sec.screenshot(path='q5_home.png')
    await b.close()
asyncio.run(main())
