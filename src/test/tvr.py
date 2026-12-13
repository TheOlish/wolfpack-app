import asyncio,json,copy
# Écran de fin de duel, bilan V/D et trophée de duel dans le dojo.
src=open('tsz.py').read();exec(src[:src.index('\nasync def main():\n  async with')])
CLEAN=CLEAN.replace(',#vr','')  # ici on veut voir l'écran de victoire
def mk(owner,date,i):
  l=copy.deepcopy([r for r in BASE['logs'] if r['owner']==FRE][-1]);l['owner']=owner;l['id']=l['data']['id']=f'v{owner[-3:]}{i}';l['data']['date']=date;l['data']['doneAt']=date+'T18:00:00Z';return l
async def seed(b):
  d=copy.deepcopy(BASE)
  for i,x in enumerate(['2026-12-01','2026-12-03','2026-12-08']):d['logs'].append(mk(FRE,x,i))
  for i,x in enumerate(['2026-12-02','2026-12-07','2026-12-09','2026-12-11']):d['logs'].append(mk(OLI,x,i))
  for url,uid,key in [('http://localhost:8765/index.html',FRE,'accueil_fre'),('http://localhost:8765/oli.html',OLI,'accueil_oli')]:
    q,e=await openq(b,url,uid,'2026-12-13T21:00:00',key,d);await q.wait_for_timeout(1500);d=json.loads(await q.evaluate('JSON.stringify(__DB)'));await q.context.close()
  return d
DB0=None
async def run(b,url,uid,key,tag):
  q,e=await openq(b,url,uid,'2026-12-14T09:00:00',key,copy.deepcopy(DB0))
  await q.wait_for_timeout(3000)
  vr=await q.evaluate("(n=>n?n.className+' | '+n.innerText.replace(/\\n+/g,' / '):'(pas d’écran)')(document.getElementById('vr'))")
  print(tag,'écran :',vr[:260]);await q.screenshot(path=f'vr_{tag}.png')
  if await q.query_selector('#vr [data-vr=dojo]'):
    await q.click('#vr [data-vr=dojo]');await q.wait_for_timeout(1200);await q.screenshot(path=f'vr_{tag}_dojo.png')
    print(tag,'pilier dans le dojo :',await q.evaluate("(n=>n?n.getAttribute('aria-label'):'absent')(document.querySelector('#dojo .vrtro'))"))
    await q.click('#dojo .vrtro');await q.wait_for_timeout(300);print(tag,'bulle :',await q.evaluate("(n=>n&&n.textContent)(document.querySelector('.vrtip'))"))
    await q.click('#dojo [data-dj=close]');await q.wait_for_timeout(300)
  elif await q.query_selector('#vr [data-vr=ok]'):
    await q.click('#vr [data-vr=ok]');await q.wait_for_timeout(900)
  for sel in ['#evo [data-act=duelok]','#evo [data-act=newsok]']:
    if await q.query_selector(sel):await q.click(sel);await q.wait_for_timeout(500)
  await q.evaluate("document.querySelectorAll('#evo').forEach(n=>n.classList.remove('on'))")
  await home(q);print(tag,'carte accueil :',await q.evaluate("(n=>n?n.innerText.replace(/\\n/g,' '):'-')(document.querySelector('.rgduel'))"))
  await q.click('#nav [data-v=duel]');await q.wait_for_timeout(700)
  print(tag,'en-tête duel :',await q.evaluate("[...document.querySelectorAll('.top .pill')].map(n=>n.textContent).join(' | ')"),'| err',e[:2])
  await q.reload();await q.wait_for_timeout(3000);print(tag,'2e ouverture, écran encore là ?',await q.evaluate("!!document.getElementById('vr')"))
  await q.context.close()
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    global DB0;DB0=await seed(b)
    await run(b,'http://localhost:8765/oli.html',OLI,'accueil_oli','oli')
    await run(b,'http://localhost:8765/index.html',FRE,'accueil_fre','fre')
    await b.close()
asyncio.run(main())
