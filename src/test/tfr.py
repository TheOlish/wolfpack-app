import asyncio,json,copy
src=open('tdar.py').read();exec(src[:src.index('async def main():')])
RAY='u-ray'
db['members'].append({'user_id':RAY,'name':'Rayan','app':'gym'})
db['state'].append({'owner':RAY,'key':'duel','data':{'name':'Rayan','anim':'gorille','tgt':6,'lvl':1,'crea':'Poingo','status':'Apprenti','logs':[{'date':'2026-12-08','n':'Pecs','cardio':True},{'date':'2026-12-09','n':'Dos','cardio':False},{'date':'2026-12-10','n':'Jambes','cardio':True},{'date':'2026-12-11','n':'Épaules','cardio':False},{'date':'2026-12-12','n':'Bras','cardio':True}],'chk':[],'quests':{'2026-12-10':3,'2026-12-11':4},'ch':{}}})
db['invites']=[{'owner':OLI,'code':'OLI234'}];db['links']=[]
CFG=json.dumps({'name':'Rayan','prog':'masse','lvl':2,'lieu':'S','days':6,'dur':75,'crea':'gorille','quests':['sommeil','vert'],'start':'2026-12-12','at':1})
MAIN="(document.querySelector('#app .panel')||{}).innerText+' // '+[...document.querySelectorAll('#app .bar')].slice(0,7).map(x=>x.innerText).join(';')"
async def oli(b,url,shot):
  q,e=await page(b,url,OLI)
  await q.evaluate("localStorage.setItem('accueil_oli','1')");await q.reload();await q.wait_for_timeout(2500)
  await q.evaluate("document.querySelectorAll('#nz,#nzr,#acc').forEach(n=>n.remove());document.querySelector('#evo').classList.remove('on')")
  await q.click('#nav [data-v=duel]');await q.wait_for_timeout(1800)
  if shot: await q.screenshot(path=shot,full_page=True)
  return q,e
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    # 1. ton duel principal : ancien code contre nouveau code, mêmes données
    q0,e0=await oli(b,'http://localhost:8765/oli_old.html',None);old=await q0.evaluate(MAIN)
    q1,e1=await oli(b,'http://localhost:8765/oli.html','fr_oli_nolink.png');new=await q1.evaluate(MAIN)
    print('duel Fré/Oli identique :',old==new,old[:160])
    print('oli sans lien:',(await q1.inner_text('#app')).replace('\n',' | ')[-700:])
    print('ERR oli',e0,e1)
    # 2. Rayan entre ton code dans Gymonsters
    g,e2=await page(b,'http://localhost:8765/gym.html',RAY)
    await g.evaluate("localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1')"%json.dumps(CFG));await g.reload();await g.wait_for_timeout(3000)
    await g.evaluate("document.querySelectorAll('#nz,#nzr,#acc,#obp,#vr').forEach(n=>n.remove());const e=document.querySelector('#evo');e&&e.classList.remove('on')")
    await g.click('#nav [data-v=duel]');await g.wait_for_timeout(1800)
    await g.fill('#frin','oli 23');await g.click('[data-act=frjoin]');await g.wait_for_timeout(600)
    print('code trop court:',await g.evaluate("(document.querySelector('.frinv')||{}).innerText"))
    await g.fill('#frin','ZZZ999');await g.click('[data-act=frjoin]');await g.wait_for_timeout(600)
    print('code faux:',(await g.evaluate("document.querySelector('.frinv').innerText")).split('\n')[-1])
    await g.fill('#frin','oli234');await g.click('[data-act=frjoin]');await g.wait_for_timeout(1500)
    await g.screenshot(path='fr_gym.png',full_page=True)
    print('liens:',await g.evaluate("JSON.stringify(__DB.links)"))
    print('gym carte:',await g.evaluate("[...document.querySelectorAll('.d2card')].map(c=>c.innerText.replace(/\\n/g,' | ')).join(' ## ')"))
    print('mon tgt publié:',await g.evaluate("(window.__LOG.filter(x=>x[0]==='state'&&x[1].key==='duel').pop()||[0,{data:{}}])[1].data.tgt"))
    await g.click('[data-act=frquit]');await g.wait_for_timeout(300);print('quit 1:',await g.evaluate("document.querySelector('.frq').innerText"))
    await g.click('[data-act=frquit]');await g.wait_for_timeout(1200);print('après quitter:',await g.evaluate("JSON.stringify(__DB.links)"),await g.evaluate("document.querySelectorAll('.d2card').length"))
    print('ERR gym',e2)
    # 3. ton appli, une fois lié à Rayan
    db['links']=[{'a':OLI,'b':RAY}]
    q2,e3=await oli(b,'http://localhost:8765/oli.html','fr_oli_link.png');new2=await q2.evaluate(MAIN)
    print('duel Fré/Oli toujours identique :',old==new2)
    print('oli cartes:',await q2.evaluate("[...document.querySelectorAll('.d2card')].map(c=>c.innerText.replace(/\\n/g,' | ')).join(' ## ')"))
    print('img rayan:',await q2.evaluate("[...document.querySelectorAll('.d2card img')].map(i=>i.getAttribute('src')+':'+i.naturalWidth).join(',')"))
    print('ERR oli2',e3)
    await b.close()
asyncio.run(main())
