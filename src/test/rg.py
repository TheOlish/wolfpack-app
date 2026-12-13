import asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'rf'),('oli.html',OLI,'ro')]:
      p,e=await page(b,'http://localhost:8765/'+url+'?meteo=clear',u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3500);await p.evaluate("document.querySelectorAll('#nz,#nzr,.arc,#arc').forEach(n=>n.remove())")
      await p.screenshot(path=n+'_home.png',full_page=True)
      for v in ['plan','duel','suivi']:
        await p.click(f'#nav [data-v={v}]');await p.wait_for_timeout(600);await p.screenshot(path=f'{n}_{v}.png')
      await p.click('#nav [data-v=home]');await p.wait_for_timeout(400)
      await p.click('.rgmb');await p.wait_for_timeout(500);await p.screenshot(path=n+'_menu.png');await p.mouse.click(15,400);await p.wait_for_timeout(300)
      await p.click('[data-rg=chest]');await p.wait_for_timeout(500);await p.screenshot(path=n+'_c1.png');await p.wait_for_timeout(1500);await p.screenshot(path=n+'_c2.png')
      await p.click('[data-rg=close]');await p.wait_for_timeout(500)
      print(n,(await p.inner_text('.rgchest')).replace('\n',' | '),e)
      await p.close()
    await b.close()
asyncio.run(main())
