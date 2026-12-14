import asyncio,json,sys
exec(open('ray.py').read().split('async def main():\n  async with')[0])
BTN="""(()=>{const tops=[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return s.position==='fixed'&&s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05&&e.offsetWidth>150&&e.offsetHeight>150});return tops.map(t=>(t.id||t.className)+' :: '+(t.innerText||'').slice(0,160).replace(/\\n+/g,' / ')+' || BTN: '+[...t.querySelectorAll('button,[data-act],[data-nz]')].filter(b=>b.offsetWidth).map(b=>(b.innerText||b.getAttribute('aria-label')||'?').trim().slice(0,30)).join(' | ')).join('\\n')})()"""
N=[0]
async def snap(p,label):
  N[0]+=1;await p.screenshot(path=f'j_{N[0]:02d}.png')
  print(f'\n#{N[0]} [{label}]\n'+(await p.evaluate(BTN) or '(aucune fenêtre)'))
async def tap(p,sel,label=None):
  el=await p.query_selector(sel)
  if not el: print('  !! introuvable',sel);return False
  await el.click();await p.wait_for_timeout(900);await snap(p,label or sel);return True
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=False)
    await ctx.clock.install(time=DAY)
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];if(!localStorage.getItem('gym_cfg')){localStorage.setItem('gym_cfg',%s);localStorage.setItem('accueil_gym','1');}"%(json.dumps(db),json.dumps(json.dumps(CFG))))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');await p.clock.run_for(4000);await p.wait_for_timeout(500)
    await snap(p,'ouverture')
    globals()['P']=p
    import code
    for step in sys.stdin.read().split('\n'):
      step=step.strip()
      if not step:continue
      if step.startswith('wait'):await p.clock.run_for(int(step.split()[1]));await p.wait_for_timeout(300);await snap(p,step);continue
      if step.startswith('js '):print('  =>',await p.evaluate(step[3:]));continue
      if step.startswith('text '):
        el=p.get_by_text(step[5:],exact=False).first
        try:await el.click(timeout=2000);await p.wait_for_timeout(900);await snap(p,step)
        except Exception as e:print('  !! texte introuvable',step[5:])
        continue
      await tap(p,step)
    print('\nERR',errs)
    await b.close()
asyncio.run(main())
