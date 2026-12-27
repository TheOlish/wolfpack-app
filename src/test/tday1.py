# Audit du premier jour : un nouveau joueur fait le quiz, puis on note tout ce qui s'ouvre tout seul
import asyncio,json,sys,os
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
WHEN=sys.argv[1] if len(sys.argv)>1 else '2026-12-28T19:00:00'
OV="#nz,#story,#bilp,#egg,#eva,#evo.on,#vr,#hw,#obp,#dp,#motd,#rgc,#voy,#vbw,#vbs,#trs,#szm,#ntp,#notif,#pzm,.modal.on"
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':800})
    await ctx.clock.install(time=WHEN)
    await ctx.add_init_script("window.__DB=JSON.parse(sessionStorage.getItem('__db')||'null')||%s;addEventListener('beforeunload',()=>sessionStorage.setItem('__db',JSON.stringify(window.__DB)));window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html?meteo=clear');await p.clock.run_for(2500)
    if await p.query_selector('#acc .enter'): await p.click('#acc .enter')
    await p.clock.run_for(2000)
    await p.fill('#gzname','Rayan');await p.click('[data-gz=next]');await p.clock.run_for(200)
    seq=[('opt',1),('next',None),('opt',1),('next',None),('opt',0),('opt',1),('opt',0),('opt',4),('opt',3),('opt',0),('next',None),('opt',0),('next',None),('opt',0),('opt',5),('opt',6),('next',None),('opt',0),('opt',2)]
    for a,j in seq:
      if a=='opt': await p.click(f'#qz [data-gz=opt][data-j="{j}"]')
      else: await p.click('#qz [data-gz=next]')
      await p.clock.run_for(150)
    await p.click('#qz [data-gz=crea]')
    for i in range(20):
      await p.clock.run_for(500);print('egg',i,await p.evaluate(f"[...document.querySelectorAll('{OV},#qz')].map(e=>e.id||e.className).join(',')"))
      if await p.evaluate("!!document.querySelector('#egg [data-gz=eggok]')"):break
    await p.evaluate("document.querySelector('#egg [data-gz=eggok]').click()");await p.clock.run_for(300)
    print('recap',await p.evaluate(f"[...document.querySelectorAll('{OV},#qz')].map(e=>e.id||e.className).join(',')"))
    await p.screenshot(path='/tmp/d1/recap.png')
    await p.evaluate("document.querySelector('#qz [data-gz=go]').click()")
    async def watch(lbl,dur=60000):
      seen=[];t=0
      while t<dur:
        await p.clock.run_for(500);t+=500
        try: ov=await p.evaluate(f"[...document.querySelectorAll('{OV}')].map(e=>e.id||e.className).join(',')+(document.querySelector('#nz .nzday')?' ['+document.querySelector('#nz .nzday').textContent+'|'+(document.querySelector('#nz .nztxt')?.dataset.full||'').slice(0,30)+']':'')+(document.querySelector('#story')?' ['+document.getElementById('story').getAttribute('aria-label')+']':'')")
        except Exception: continue
        if ov and (not seen or seen[-1][1]!=ov):
          seen.append((t,ov));await p.screenshot(path=f'/tmp/d1/{lbl}_{len(seen):02d}.png')
        try: await p.evaluate("""(()=>{const n=document.querySelector('#nz .nznext');if(n){n.click();return}
          const s=document.getElementById('story');if(s){const c=s.querySelector('[data-sty=c]');if(c&&s.querySelector('.sty-q.on')){c.click();return}s.querySelector('.sty-box')?.click();return}
          const x=document.querySelector('#bilp [data-bil=later],#bilp .x,#vbw [data-x],#eva,#evo.on [data-act=evoclose],#evo.on [data-act=duelok],#dp [data-act=dpclose]');if(x){x.click();return}})()""")
        except Exception: pass
      print('==',lbl);[print(f'  {x[0]/1000:5.1f}s',x[1]) for x in seen]
      if not seen: print('  (rien ne s’ouvre)')
    await watch('j1')
    if os.environ.get('DUMP'):
      print(await p.evaluate("""[...document.querySelectorAll('#app .wrap > *')].map(e=>e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+Math.round(e.getBoundingClientRect().height)+'px : '+(e.innerText||'').replace(/\\n/g,' | ').slice(0,70)).join('\\n')"""));await p.set_viewport_size({'width':390,'height':844});await p.clock.run_for(600);await p.screenshot(path='/tmp/h_gym1.png');await p.evaluate('scrollTo(0,560)');await p.clock.run_for(300);await p.screenshot(path='/tmp/h_gym2.png');return
    print('CARTE',(await p.evaluate("document.querySelector('.voyc')?.innerText||''")).replace('\n',' | '))
    # la première séance
    await p.evaluate("document.querySelector('#nav [data-v=plan]').click()");await p.clock.run_for(400)
    await p.evaluate("document.querySelector('[data-act=start][data-d=J1]').click()");await p.clock.run_for(600);await p.evaluate("document.querySelector('[data-act=go]').click()");await p.clock.run_for(900)
    await p.evaluate("""document.querySelectorAll('input[data-f=kg]').forEach(el=>{el.value='40';el.dispatchEvent(new Event('input',{bubbles:true}))});document.querySelectorAll('input[data-f=reps]').forEach(el=>{el.value='8';el.dispatchEvent(new Event('input',{bubbles:true}))})""")
    await p.clock.run_for(45*60000)
    for _ in range(2):
      try: await p.evaluate("document.querySelector('[data-act=finish]')?.click()")
      except Exception: pass
      await p.clock.run_for(1500)
    for _ in range(6):
      await p.evaluate("document.querySelectorAll('#vr,#szm').forEach(n=>n.remove());const e=document.querySelector('#evo.on [data-act=evoclose]');e&&e.click();document.querySelector('#nav [data-v=home]')?.click()");await p.clock.run_for(800)
    print('SEANCES',await p.evaluate("JSON.stringify((__DB.logs||[]).filter(l=>l.owner==='u-ray').map(l=>l.date||l.data&&l.data.date))"))
    await watch('j1_apres',30000)
    for d in ['2026-12-29T18:05:00','2026-12-30T12:00:00','2026-12-30T20:00:00','2026-12-31T09:00:00']:
      await p.clock.set_system_time(d);await p.reload();await p.clock.run_for(1500);await watch(d,40000)
    print('ERR',errs[:3])
asyncio.run(main())
