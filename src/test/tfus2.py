import asyncio
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':844})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={'fre@x.fr':{id:'%s',p:'secret1'}};window.__SESS=null;window.__LOG=[];"%(json.dumps(db),FRE))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    q=await ctx.new_page();e=[];q.on('pageerror',lambda x:e.append(str(x)))
    await q.goto('http://localhost:8765/gym.html');await q.wait_for_timeout(5000)
    await q.click('text=Entrer');await q.wait_for_timeout(1500);await q.screenshot(path='fus_2.png')
    await q.click('#qz >> text=me connecter');await q.wait_for_timeout(1200);await q.screenshot(path='fus_3.png')
    ins=await q.query_selector_all('input');print('inputs',[await i.get_attribute('type') for i in ins])
    await q.fill('input[type=email]','fre@x.fr');await q.fill('input[type=password]','secret1')
    await q.click('[data-act=lgin]');await q.wait_for_timeout(4000)
    await q.wait_for_timeout(2000);print('connectée:', 'Me connecter' not in await q.evaluate('document.body.innerText'));print('après connexion ->',q.url.split('8765')[1],await q.title(),'| fre dans la page:',await q.evaluate("!!window.__app&&window.__app.S&&window.__app.S.logs.length"),e[:2])
    await b.close()
asyncio.run(main())
