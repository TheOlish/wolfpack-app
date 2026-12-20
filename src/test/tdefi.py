import asyncio,json
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
CFG={"name":"X","prog":"masse","lvl":2,"lieu":"S","days":3,"dur":60,"pains":[],"cardio":["Vélo"],"quests":["etire","fruit","lecture"],"suivi":"complet","crea":"gorille","start":"2026-12-14","at":1}
async def open_as(b,uid,name,dbj):
  ctx=await b.new_context(viewport={'width':390,'height':800})
  cfg=dict(CFG,name=name)
  await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};window.__LOG=[];localStorage.setItem('gym_cfg',%s);localStorage.setItem('gz_consent','{\"v\":1}');"%(dbj,uid,json.dumps(json.dumps(cfg))))
  await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
  p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  await p.goto('http://localhost:8765/gym.html?meteo=clear');await p.wait_for_timeout(2500)
  await p.evaluate("document.querySelectorAll('#nz,#nzr,#obp,#acc,#ui,#vr,#rgc').forEach(n=>n.remove());const e=document.querySelector('#evo');e&&e.classList.remove('on')")
  await p.click('#nav [data-v=duel]');await p.wait_for_timeout(1800)
  return p,errs
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    d=json.loads(json.dumps(db));d['members']=[m for m in d['members'] if m['app']=='gym']+[{'user_id':'u-kim','name':'Kim','app':'gym'}]
    d.setdefault('state',[]).append({'owner':'u-kim','key':'duel','data':{'name':'Kim','lvl':2,'crea':'Poingo','wk':{}}})
    p,e=await open_as(b,'u-ray','Rayan',json.dumps(d))
    print('A ligue:',(await p.evaluate("(document.querySelector('.lgcard')||{}).innerText||''")).replace('\n',' | ')[:200])
    await p.click('[data-act=dfsend]');await p.wait_for_timeout(1200)
    print('A après envoi:',await p.evaluate("[...document.querySelectorAll('.lgcard .dfb,.lgcard .dfst')].map(x=>x.innerText).join(',')"),'| toast:',await p.evaluate("(document.querySelector('.toast')||{}).innerText||''"))
    d2=await p.evaluate("JSON.stringify(__DB)");print('A err',e)
    q,e2=await open_as(b,'u-kim','Kim',d2)
    print('B carte:',(await q.evaluate("(document.querySelector('.dfin')||{}).innerText||'(aucune)'")).replace('\n',' | '))
    await q.click('[data-act=dfyes]');await q.wait_for_timeout(1800)
    print('B après acceptation:',(await q.evaluate("[...document.querySelectorAll('.d2card')].map(x=>x.innerText).join(' // ')")).replace('\n',' | ')[:220])
    print('liens:',await q.evaluate("JSON.stringify(__DB.links)"),'| err',e2)
    await q.screenshot(path='defi_b.png')
    await b.close()
asyncio.run(main())
