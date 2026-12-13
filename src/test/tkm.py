import asyncio,json
src=open('tact.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    g,e=await page(b,'http://localhost:8765/gym.html',RAY)
    await g.evaluate("localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1')"%json.dumps(CFG));await g.reload();await g.wait_for_timeout(3000);await g.evaluate(CLEAN)
    await add(g,'run',50,km=9.5);await add(g,'run',30,km=5,day=1)
    await g.click('#nav [data-v=suivi]');await g.wait_for_timeout(1200)
    t=await g.evaluate("document.querySelector('#app').innerText");print('VUE:',t[:300].replace('\n',' | '))
    import re;i=t.find('COURSE PAR');print(i,t[i:i+200].replace('\n',' | '))
    await g.screenshot(path='km.png',full_page=True);print('ERR',e)
    q,e2=await oli(b,'http://localhost:8765/oli.html',None);await add(q,'run',40,km=7)
    await q.click('#nav [data-v=suivi]');await q.wait_for_timeout(1200)
    t=await q.evaluate("document.querySelector('#app').innerText");i=t.find('COURSE PAR');print('OLI',i,t[i:i+200].replace('\n',' | '),e2)
    await b.close()
asyncio.run(main())
