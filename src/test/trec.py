import asyncio,json
src=open('tact.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    g,e=await page(b,'http://localhost:8765/gym.html',RAY)
    await g.evaluate("localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1')"%json.dumps(CFG));await g.reload();await g.wait_for_timeout(3000);await g.evaluate(CLEAN)
    await add(g,'run',30,km=5,day=3);await add(g,'run',58,km=10,day=2)
    toasts=[]
    await g.expose_function('tlog',lambda t:toasts.append(t))
    await g.evaluate("new MutationObserver(()=>{const t=document.querySelector('#toast,.toast');if(t&&t.innerText)tlog(t.innerText)}).observe(document.body,{childList:true,subtree:true,characterData:true})")
    await add(g,'run',27,km=5.2,day=0);await g.wait_for_timeout(1500)
    print('toasts:',[t for t in set(toasts) if 'record' in t.lower()])
    await add(g,'sport',60,sport='boxe',day=1)
    await g.click('#nav [data-v=suivi]');await g.wait_for_timeout(1200)
    t=await g.evaluate("document.querySelector('#app').innerText")
    i=t.find('MINUTES');print(t[i:i+120].replace('\n',' | '))
    i=t.find('TES RECORDS');print(t[i:i+400].replace('\n',' | '))
    await g.screenshot(path='rec.png',full_page=True);print('ERR',e)
    q,e2=await oli(b,'http://localhost:8765/oli.html',None);await q.click('#nav [data-v=suivi]');await q.wait_for_timeout(1000)
    t=await q.evaluate("document.querySelector('#app').innerText");i=t.find('MINUTES');print('OLI',t[i:i+100].replace('\n',' | '),e2)
    await b.close()
asyncio.run(main())
