import asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/oli.html?meteo=clear',OLI)
    await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3000);await p.evaluate("document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove())")
    await p.evaluate("""(()=>{const S=window.__app.S;const mk=(id,date,ex)=>({id,day:'J3',date,week:1,status:'done',doneAt:date+'T19:00:00Z',ex,extra:[],cardio:[]});
      const st=(kg,r)=>({sets:[{k:'top',kg,reps:r,enc:'1',rpe:9}]});
      S.logs.push(mk('t1','2026-12-01',{sq:st(120,5),dc:st(100,5),dl:st(150,3),kb0:st(20,15)}));
      S.logs.push(mk('t2','2026-12-05',{sq:st(125,5),dc:st(102.5,5),dl:st(155,3),kb1:st(24,15)}));
      S.logs.push(mk('t3','2026-12-10',{sq:st(127.5,5),dc:st(105,5),dl:st(160,3),kb1:st(24,18)}));})()""")
    await p.click('[data-act=nav][data-v=suivi]');await p.wait_for_timeout(700)
    for t in await p.eval_on_selector_all('.vzc','els=>els.slice(0,5).map(e=>e.innerText)'): print('::',t.replace('\n',' | ')[:160])
    el=await p.query_selector('.vzcard');await el.screenshot(path='vzo2.png');print(e)
    await b.close()
asyncio.run(main())
