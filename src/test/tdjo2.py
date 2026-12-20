import asyncio,sys
src=open('tfo.py').read().replace("viewport={'width':375,'height':760}","viewport={'width':390,'height':844},device_scale_factor=2");exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,uid,key,n in [('oli.html',OLI,'accueil_oli','oli'),('index.html',FRE,'accueil_fre','fre')]:
      q,e=await op(b,'http://localhost:8765/'+url,uid,'2026-12-18T09:00:00',key)
      await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade').forEach(n=>n.remove())");await q.click('#nav [data-v=home]');await q.wait_for_timeout(800)
      await q.evaluate("window.djRecs=k=>({n:4,top:null,best:100})")
      for f in [1,2]:
        await q.evaluate("document.querySelector('#dojo')&&document.querySelector('#dojo').classList.remove('on');document.querySelector('.djgo').click()")
        await q.wait_for_timeout(1200)
        await q.evaluate("(f)=>{document.querySelectorAll('#dojo canvas[data-spr]').forEach(n=>n.dataset.spr=f);paintAll()}",f)
        await q.wait_for_timeout(900)
        await q.evaluate("(()=>{const st=document.querySelector('#dojo .djst');const pos=location.pathname.includes('oli')?[22,16]:[25,10];st.insertAdjacentHTML('beforeend',`<button class=vrtro style='left:${pos[0]}%;bottom:${pos[1]}%'><svg viewBox='0 0 80 210' style='width:100%'><rect x=10 y=60 width=60 height=150 fill='#e8e1d2' stroke='#1b1410' stroke-width=3 /><path d='M22 8 h36 v40 h-36z' fill='#f5c451' stroke='#1b1410' stroke-width=3 /></svg><em>DUELS</em></button><button class=djbust style='left:77%;bottom:17%'><span class=bh style='background:#c0c0c0'></span></button>`)})()")
        await q.wait_for_timeout(300)
        await q.screenshot(path=f'dj_{n}_{f}.png')
      print(n,e[:2])
    await b.close()
asyncio.run(main())
