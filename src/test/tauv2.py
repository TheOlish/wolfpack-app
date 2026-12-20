import asyncio,sys
src=open('tfo.py').read().replace("viewport={'width':375,'height':760}","viewport={'width':375,'height':760},device_scale_factor=3");exec(src[:src.index('\nasync def main():')])
AU=sys.argv[1] if len(sys.argv)>1 else '#ff6a00'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await op(b,'http://localhost:8765/index.html',FRE,'2026-12-18T09:00:00','accueil_fre')
    await q.wait_for_timeout(2500);await q.evaluate("document.querySelectorAll('#evo,#acc,#ob,#rgc,.arcade').forEach(n=>n.remove())");await q.click('#nav [data-v=home]');await q.wait_for_timeout(800)
    for f in [1,2,3]:
      await q.evaluate("(f)=>{document.querySelectorAll('#app .sprbox > canvas').forEach(n=>{n.dataset.spr=f;n.classList.add('szau');n.style.setProperty('--au','%s')});paintAll()}"%AU,f)
      await q.wait_for_timeout(1300)
      bx=await q.evaluate("(()=>{const r=document.querySelector('#app .sprbox').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()")
      await q.screenshot(path=f'av_{f}.png',clip={'x':max(0,bx[0]-40),'y':max(0,bx[1]-40),'width':bx[2]+80,'height':bx[3]+80})
    print(e[:2]);await b.close()
asyncio.run(main())
