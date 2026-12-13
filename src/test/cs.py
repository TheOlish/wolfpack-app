exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'csf'),('oli.html',OLI,'cso')]:
      p,e=await page(b,'http://localhost:8765/'+url,u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(4000)
      await p.evaluate("document.querySelectorAll('#nz').forEach(n=>n.remove())")
      await p.click('[data-act=tab][data-v=seances]');await p.wait_for_timeout(300)
      d='J3' if n=='csf' else 'J2'
      await p.click(f'[data-act=start][data-d={d}]');await p.wait_for_timeout(500)
      if n=='csf': print('prev uni', 'Split squat haltères' in await p.inner_text('#app'))
      await p.click('[data-act=go] >> nth=0');await p.wait_for_timeout(1500)
      sel=await p.query_selector('select[data-f=cm]')
      await sel.select_option('Marche inclinée' if n=='csf' else 'Tapis');await p.wait_for_timeout(400)
      await p.fill('input[data-f=cq]','15');await p.fill('input[data-f=cl]','12');await p.fill('input[data-f=cs]','5.5');await p.wait_for_timeout(300)
      el=await p.query_selector('.cardio');await el.scroll_into_view_if_needed();card=await p.evaluate_handle("document.querySelector('.cardio').closest('.card')")
      await card.as_element().screenshot(path=n+'.png')
      print(n,await p.evaluate("JSON.stringify((window.__app&&window.__app.S||{}).cur&&window.__app.S.cur.cardio)"),e)
    await b.close()
asyncio.run(main())
