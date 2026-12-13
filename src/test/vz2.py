import asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u in [('index.html',FRE),('oli.html',OLI)]:
      p,e=await page(b,'http://localhost:8765/'+url+'?meteo=clear',u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3000);await p.evaluate("document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove())")
      await p.click('[data-act=nav][data-v=suivi]');await p.wait_for_timeout(600)
      for t in await p.eval_on_selector_all('.vzc','els=>els.map(e=>e.innerText)'): print(url,'::',t.replace('\n',' | ')[:150])
      print(e)
    await b.close()
asyncio.run(main())
