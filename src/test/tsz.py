import asyncio,json,copy
# Surprises du coffre : tirage garanti après 6 coffres sans surprise, déterminisme,
# duel inchangé, cadeau d'Oli pour Fré, collection, aura, parchemin (+100 XP).
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
BASE=copy.deepcopy(db)
def withq(d,days):
  d=copy.deepcopy(d)
  for x in days:d.setdefault('quests',[]).append({'owner':FRE,'date':x,'data':{'chest':{'xp':15,'at':x+'T08:00:00.000Z'}}})
  return d
DAYS=['2026-12-%02d'%i for i in range(13,20)]
async def openq(b,url,uid,day,key,dbx):
  global db
  db=dbx;q,e=await op(b,url,uid,day,key);return q,e
async def home(q):
  await q.click('#nav [data-v=home]');await q.wait_for_timeout(700)
async def chest(q):
  await home(q);await q.click('[data-rg=chest]');await q.wait_for_timeout(3600)
  r=await q.evaluate("(()=>{const v=document.querySelector('#rgc .szrv');return v?v.innerText.replace(/\\n/g,' | '):'(pas de surprise)'})()")
  return r
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    D='2026-12-20T09:00:00'
    # A. surprise garantie + duel inchangé + déterminisme
    res=[]
    for run in range(2):
      q,e=await openq(b,'http://localhost:8765/index.html',FRE,D,'accueil_fre',withq(BASE,DAYS))
      d0=await duel(q);x0=await xp(q)
      txt=(await q.inner_text('.rgchest')).replace('\n',' ')
      s=await chest(q)
      if run==0:await q.screenshot(path='sz_open.png')
      await q.click('#rgc [data-rg=close]');await q.wait_for_timeout(500)
      d1=await duel(q);x1=await xp(q)
      stored=await q.evaluate("JSON.stringify((__DB.quests.find(r=>r.owner==='u-fre'&&r.date==='2026-12-20')||{}).data)")
      res.append(stored)
      print(f'A{run} carte avant: {txt[:90]}\n   surprise: {s}\n   duel identique: {d0==d1} | XP {x0} -> {x1} | stocké {stored} | err {e[:1]}')
      await home(q);print('   accueil:',(await q.inner_text('#app'))[:0] or (await q.evaluate("[...document.querySelectorAll('.rgchest,.szdf')].map(n=>n.innerText.replace(/\\n/g,' ')).join(' // ')")))
      if run==0:await q.screenshot(path='sz_home.png',full_page=False)
      await q.context.close()
    a=json.loads(res[0]);b2=json.loads(res[1])
    print('A déterministe (même surprise et même XP au 2e essai):',a['chest'].get('s')==b2['chest'].get('s') and a['chest']['xp']==b2['chest']['xp'])
    # A bis : sans historique, le 13 décembre (pas de garantie) -> tirage normal possible
    q,e=await openq(b,'http://localhost:8765/index.html',FRE,'2026-12-13T09:00:00','accueil_fre',copy.deepcopy(BASE))
    print('A bis 13/12 sans historique:',await chest(q),'| err',e[:1]);await q.context.close()
    # B. Oli dépose une surprise pour Fré
    q,e=await openq(b,'http://localhost:8765/oli.html',OLI,D,'accueil_oli',copy.deepcopy(BASE))
    await home(q);await q.click('[data-rg=menu]');await q.wait_for_timeout(400)
    print('B menu Oli:',await q.evaluate("[...document.querySelectorAll('#rgm .rgmi')].map(n=>n.innerText.split('\\n')[0]).join(' | ')"))
    await q.click('#rgm [data-sz=send]');await q.wait_for_timeout(900)
    await q.fill('#szmsg','Fière de toi pour cette semaine 💪');await q.select_option('#szit','a_or')
    await q.screenshot(path='sz_send.png');await q.click('[data-sz=post]');await q.wait_for_timeout(900)
    print('   liste envoyée:',await q.inner_text('#szs .szlist'))
    DB2=json.loads(await q.evaluate('JSON.stringify(__DB)'));print('   ligne gift:',json.dumps([s for s in DB2['state'] if s['key']=='gift']))
    await q.context.close()
    # C. Fré reçoit, ouvre, équipe l'aura
    q,e=await openq(b,'http://localhost:8765/index.html',FRE,D,'accueil_fre',DB2)
    await q.wait_for_timeout(1500);await home(q)
    g=await q.evaluate("(n=>n?n.innerText.replace(/\\n/g,' '):'(rien)')(document.querySelector('.szgift'))");print('C carte cadeau:',g)
    await q.screenshot(path='sz_gift_card.png')
    d0=await duel(q);await home(q)
    await q.click('[data-sz=gift]');await q.wait_for_timeout(3600);print('   modale:',(await q.inner_text('#rgc .rgrw')).replace('\n',' | '))
    await q.screenshot(path='sz_gift_open.png');await q.click('#rgc [data-rg=close]');await q.wait_for_timeout(500)
    print('   cadeau encore en attente ?',await q.evaluate("!!document.querySelector('.szgift')"),'| duel identique:',d0==await duel(q))
    await home(q);await q.click('[data-dj=open]');await q.wait_for_timeout(900)
    print('   bouton collection:',await q.evaluate("(n=>n&&n.innerText)(document.querySelector('.szcb'))"))
    await q.click('.szcb');await q.wait_for_timeout(500);await q.click('[data-sz=eq][data-i=a_or]');await q.wait_for_timeout(500)
    await q.screenshot(path='sz_coll.png')
    await q.click('#szc .rgx');await q.click('#dojo [data-dj=close]');await q.wait_for_timeout(300);await home(q);await q.wait_for_timeout(500)
    print('   halo:',await q.evaluate("[...document.querySelectorAll('.szhalo')].map(n=>{const r=n.getBoundingClientRect(),c=getComputedStyle(n);return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),c.opacity,c.zIndex,getComputedStyle(n.parentNode).position].join(' ')}).join(' / ')"));print('   aura sur la créature:',await q.evaluate("[...document.querySelectorAll('.szau')].map(n=>n.className+' '+n.style.getPropertyValue('--au')).join(',')"),'| err',e[:2])
    await q.screenshot(path='sz_aura.png')
    DB3=json.loads(await q.evaluate('JSON.stringify(__DB)'));await q.context.close()
    # D. Oli voit que Fré l'a ouvert
    q,e=await openq(b,'http://localhost:8765/oli.html',OLI,D,'accueil_oli',DB3)
    await home(q);await q.click('[data-rg=menu]');await q.wait_for_timeout(300);await q.click('#rgm [data-sz=send]');await q.wait_for_timeout(900)
    print('D statut chez Oli:',(await q.inner_text('#szs .szlist')).replace('\n',' | '));await q.context.close()
    # E. parchemin : +100 XP à la séance suivante, duel inchangé
    log=copy.deepcopy([r for r in BASE['logs'] if r['owner']==FRE][-1]);log['id']='zz';log['data']['id']='zz';log['data']['date']='2026-12-19';log['data']['doneAt']='2026-12-19T18:00:00Z'
    out=[]
    for with_p in (False,True):
      d=copy.deepcopy(BASE);d['logs'].append(log)
      d.setdefault('quests',[]).append({'owner':FRE,'date':'2026-12-18','data':{'chest':dict({'xp':15,'at':'2026-12-18T08:00:00.000Z'},**({'s':{'id':'b_parch'}} if with_p else {}))}})
      q,e=await openq(b,'http://localhost:8765/index.html',FRE,D,'accueil_fre',d);out.append((await xp(q),await duel(q)));await q.context.close()
    print('E XP sans/avec parchemin:',out[0][0],'/',out[1][0],'| duel identique:',out[0][1]==out[1][1])
    await b.close()
asyncio.run(main())
