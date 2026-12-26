import asyncio,json,sys
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
ANS=json.loads(sys.argv[1]) if len(sys.argv)>1 else None
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':800})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html?meteo=clear');await p.wait_for_timeout(2500)
    if await p.query_selector('#acc .enter'): await p.click('#acc .enter')
    await p.wait_for_timeout(2000)
    print('qz',await p.evaluate("!!document.getElementById('qz')"))
    await p.fill('#gzname','Rayan');await p.click('[data-gz=next]');await p.wait_for_timeout(200)
    seq=[('opt',1),('next',None),('opt',1),('next',None),('opt',0),('opt',1),('opt',0),('opt',4),('opt',3),('opt',0),('next',None),('opt',0),('next',None),('opt',0),('opt',5),('opt',6),('next',None),('opt',0),('opt',2)]
    for a,j in seq:
      if a=='opt': await p.click(f'#qz [data-gz=opt][data-j="{j}"]')
      else: await p.click('#qz [data-gz=next]')
      await p.wait_for_timeout(150)
    await p.screenshot(path='g_crea.png')
    print('creas',await p.evaluate("[...document.querySelectorAll('[data-gz=crea]')].map(b=>b.dataset.k).join(',')"))
    await p.click('#qz [data-gz=crea]');await p.click('#egg [data-gz=eggok]',timeout=9000);await p.wait_for_timeout(300);await p.screenshot(path='g_recap.png')
    await p.click('#qz [data-gz=go]');await p.wait_for_timeout(4500)
    await p.evaluate("document.querySelectorAll('#nz,#nzr').forEach(n=>n.remove());const e=document.querySelector('#evo');e&&e.classList.remove('on')")
    await p.wait_for_timeout(1500)
    res=[]
    for d in range(1,8):
      n=await p.evaluate(f"nzLessons()[{d}].s.length")
      for j in range(n):
        await p.evaluate(f"nzLessons()[{d}].s[{j}].go()");await p.wait_for_timeout(900)
        r=await p.evaluate(f"""(()=>{{const s=nzLessons()[{d}].s[{j}];const t=s.sel?document.querySelector(s.sel):null;let vis=null;if(t){{t.scrollIntoView({{block:'center'}});const b=t.getBoundingClientRect();vis=b.width>0&&b.height>0}};const tmp=document.createElement('div');tmp.innerHTML=s.x;return [s.sel,s.sel?!!t:'-',vis,s.i,tmp.textContent.slice(0,110)]}})()""")
        res.append((d,j,r))
        await p.screenshot(path=f'/tmp/nz_{d}_{j}.png')
    KW={(1,0):'Rayan',(1,1):'Séance',(2,0):'quêtes',(2,1):'eau',(2,2):'coffre',(3,0):'Duel',(4,0):'DOJO',(4,1):'DOJO',(5,0):'Progrès',(6,0):'FOR',(6,1):'stats',(7,0):'Recrue',(7,1):'Recrue'}
    bad=0
    for d,j,r in res:
      kw=KW.get((d,j))
      if kw and r[1] is True:
        t=await p.evaluate(f"(nzLessons()[{d}].s[{j}].go(),new Promise(r=>setTimeout(()=>r((document.querySelector(nzLessons()[{d}].s[{j}].sel)||{{}}).innerText||''),700)))")
        if kw.lower() not in t.lower(): print('DECALAGE',d,j,'attendu',kw,'trouvé',t[:80].replace('\n',' '));bad+=1
      if r[1] is False or r[2] is False: bad+=1
    print('NEZUMI', 'OK' if not bad else f'{bad} PROBLEME(S)')
    for d,j,r in res: print(d,j,('OK ' if r[1] in ('-',True) and r[2] in (None,True) else 'MANQUE ')+str(r))
    print('ERR',errs)
    await b.close()
asyncio.run(main())
