import asyncio,json,copy
# L'aura gagnée par Fré : équipée d'office, publiée dans son duel, visible chez Oli.
src=open('tsz.py').read();exec(src[:src.index('\nasync def main():\n  async with')])
async def vs(q):
  await q.click('#nav [data-v=duel]');await q.wait_for_timeout(900)
  return await q.evaluate("[...document.querySelectorAll('.vs canvas,.vs img')].map(n=>(n.getAttribute('src')||'canvas').split('/').pop()+(n.classList.contains('szau')?' AURA '+n.style.getPropertyValue('--au'):'')).join(' | ')")
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    d=copy.deepcopy(BASE);d.setdefault('quests',[]).append({'owner':FRE,'date':'2026-12-13','data':{'gift':[{'at':'2026-12-13T17:11:26.123Z','id':'gmxm2r4z7','msg':'x','from':'oli','item':'a_flamme'}],'chest':{'at':'2026-12-13T17:11:44.570Z','xp':15}}})
    q,e=await openq(b,'http://localhost:8765/index.html',FRE,'2026-12-13T22:50:00','accueil_fre',d)
    await q.wait_for_timeout(2500);await home(q)
    print('Fré accueil, aura:',await q.evaluate("[...document.querySelectorAll('.szau')].map(n=>n.style.getPropertyValue('--au')).join(',')"))
    d0=await duel(q);print('Fré écran duel:',await vs(q));await q.screenshot(path='aura_fre_duel.png')
    D=json.loads(await q.evaluate('JSON.stringify(__DB)'));row=[s for s in D['state'] if s['owner']==FRE and s['key']=='duel']
    print('ligne duel publiée: aura =',row and row[0]['data'].get('aura'),'| rev =',row and row[0]['data'].get('rev'),'| err',e[:1]);await q.context.close()
    q,e=await openq(b,'http://localhost:8765/oli.html',OLI,'2026-12-13T22:50:00','accueil_oli',D)
    await q.wait_for_timeout(2000);print('Oli écran duel:',await vs(q),'| err',e[:1]);await q.screenshot(path='aura_oli_duel.png')
    await q.context.close()
    # même données sans l'aura : duel et rev identiques
    q,e=await openq(b,'http://localhost:8765/fre_old.html',FRE,'2026-12-13T22:50:00','accueil_fre',d);await q.wait_for_timeout(2500)
    D2=json.loads(await q.evaluate('JSON.stringify(__DB)'));r2=[s for s in D2['state'] if s['owner']==FRE and s['key']=='duel']
    print('version en ligne : rev =',r2 and r2[0]['data'].get('rev'),'| duel identique:',d0==await duel(q))
    # expiration : 7 jours après le cadeau (13/12 17:11 -> 20/12 17:11)
    for day in ['2026-12-19T12:00:00','2026-12-21T12:00:00']:
      q,e=await openq(b,'http://localhost:8765/index.html',FRE,day,'accueil_fre',copy.deepcopy(D))
      await q.wait_for_timeout(2500);await home(q)
      au=await q.evaluate("[...document.querySelectorAll('.szau')].length")
      await q.click('[data-rg=menu]');await q.wait_for_timeout(300);await q.click('#rgm [data-sz=coll]');await q.wait_for_timeout(500)
      cl=await q.evaluate("(n=>n.innerText.replace(/\\n/g,' '))(document.querySelector('#szc .szcl:not(.lock)'))")
      DX=json.loads(await q.evaluate('JSON.stringify(__DB)'));rx=[s for s in DX['state'] if s['owner']==FRE and s['key']=='duel'][0]['data']
      print(day[:10],'| aura sur créature:',au,'| collection:',cl,'| publiée:',rx.get('aura'),'| err',e[:1]);await q.context.close()
    # Oli le 21 avec l'ancienne ligne (aura encore publiée) : n'affiche plus rien
    q,e=await openq(b,'http://localhost:8765/oli.html',OLI,'2026-12-21T12:00:00','accueil_oli',D)
    await q.wait_for_timeout(2000);print('Oli le 21 avec ligne périmée:',await vs(q));await q.context.close()
    # formulaire d'activité de Fré
    q,e=await openq(b,'http://localhost:8765/index.html',FRE,'2026-12-14T19:00:00','accueil_fre',copy.deepcopy(BASE))
    await q.click('#nav [data-v=plan]');await q.wait_for_timeout(700);await q.click('[data-act=actnew]');await q.wait_for_timeout(400);await q.click('#actm [data-at=sport]');await q.wait_for_timeout(300)
    print('sports Fré:',await q.evaluate("[...document.querySelectorAll('#acsp option')].slice(0,4).map(o=>o.textContent+(o.selected?' *':'')).join(' | ')"));await q.context.close()
    q,e=await openq(b,'http://localhost:8765/oli.html',OLI,'2026-12-14T19:00:00','accueil_oli',copy.deepcopy(BASE))
    await q.click('#nav [data-v=plan]');await q.wait_for_timeout(700);await q.click('[data-act=actnew]');await q.wait_for_timeout(400);await q.click('#actm [data-at=sport]');await q.wait_for_timeout(300)
    print('sports Oli:',await q.evaluate("[...document.querySelectorAll('#acsp option')].slice(0,3).map(o=>o.textContent).join(' | ')"),'| pole ?',await q.evaluate("[...document.querySelectorAll('#acsp option')].some(o=>o.value==='pole')"));await q.context.close()
    await b.close()
asyncio.run(main())
