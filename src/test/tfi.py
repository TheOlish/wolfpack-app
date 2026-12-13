import asyncio,json
src=open('tact.py').read();exec(src[:src.index('\nasync def main():')])
async def check(p,name,start=True):
  out=[]
  await p.click('#nav [data-v=plan]');await p.wait_for_timeout(600)
  # aperçu d'une séance
  card=await p.query_selector('#app [data-act=start][data-d]')
  if card: await card.click();await p.wait_for_timeout(800)
  n1=await p.evaluate("document.querySelectorAll('#app .fiq').length");out.append('aperçu:%d'%n1)
  if start:
    go=await p.query_selector('#app [data-act=go]')
    if go: await go.click();await p.wait_for_timeout(1200)
    n2=await p.evaluate("document.querySelectorAll('#app .card.ex').length+'/'+document.querySelectorAll('#app .card.ex .fiq').length");out.append('séance exos/fiches:'+n2)
  b=await p.query_selector('#app .fiq')
  if b:
    await b.click();await p.wait_for_timeout(700)
    out.append('fiche:'+(await p.evaluate("(()=>{const m=document.querySelector('#fim');if(!m)return 'NON';const i=m.querySelector('img');return m.querySelector('h2').innerText+' / '+m.querySelector('.fien').innerText+' / img '+i.getAttribute('src')+' '+i.naturalWidth+'px / coach:'+!!/mot du coach/i.test(m.innerText)})()")))
    await p.screenshot(path=f'fi_{name}.png')
    await p.click('#fim [data-act=fix]');await p.wait_for_timeout(300);out.append('fermée:'+str(await p.evaluate("!document.querySelector('#fim')")))
  return ' | '.join(out)
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    q,e=await oli(b,'http://localhost:8765/oli.html',None);print('OLI',await check(q,'oli'),e)
    g,e=await page(b,'http://localhost:8765/gym.html',RAY)
    await g.evaluate("localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1')"%json.dumps(CFG));await g.reload();await g.wait_for_timeout(3000);await g.evaluate(CLEAN)
    print('GYM',await check(g,'gym'),e)
    d,e=await page(b,'http://localhost:8765/darli.html',DAR)
    await d.evaluate("localStorage.setItem('drl_avatar','paresseux');localStorage.setItem('accueil_dar','1')");await d.reload();await d.wait_for_timeout(3000);await d.evaluate(CLEAN)
    print('DAR',await check(d,'dar'),e)
    f,e=await page(b,'http://localhost:8765/index.html',FRE)
    await f.evaluate("localStorage.setItem('accueil_fre','1')");await f.reload();await f.wait_for_timeout(3000);await f.evaluate(CLEAN)
    print('FRE',await check(f,'fre'),e)
    await b.close()
asyncio.run(main())
