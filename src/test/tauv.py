import asyncio
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,uid,key,n in [('index.html',FRE,'accueil_fre','fre'),('oli.html',OLI,'accueil_oli','oli')]:
      q,e=await op(b,'http://localhost:8765/'+url,uid,'2026-12-18T09:00:00',key)
      await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade').forEach(n=>n.remove())");await q.click('#nav [data-v=home]');await q.wait_for_timeout(800)
      info=""
      await q.evaluate("document.querySelectorAll('#app .sprbox > canvas,#app .sprbox > img').forEach(n=>{n.classList.add('szau');n.style.setProperty('--au','#ff9ec7')})")
      await q.wait_for_timeout(1400)
      bx=await q.evaluate("(()=>{const r=document.querySelector('#app .sprbox').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
      await q.screenshot(path=f'au_{n}_home.png',clip={'x':max(0,bx[0]-30),'y':max(0,bx[1]-30),'width':bx[2]+60,'height':bx[3]+60})
      await q.evaluate("document.querySelector('.djgo').click()");await q.wait_for_timeout(1500)
      await q.evaluate("document.querySelectorAll('#dojo .djspr').forEach(n=>{n.classList.add('szau');n.style.setProperty('--au','#ff9ec7')})")
      await q.wait_for_timeout(1400)
      await q.screenshot(path=f'au_{n}_dojo.png')
      print(n,info,e[:2])
    await b.close()
asyncio.run(main())
