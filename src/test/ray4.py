import asyncio,json,sys
exec(open('ray.py').read().split('async def main():\n  async with')[0])
db['state'].append({'owner':'u-ray','key':'gymcfg','data':CFG})
MODE=sys.argv[1]
if MODE=='new':db['state']=[r for r in db['state'] if r['key']!='gymcfg']
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':780})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={'r@x.fr':{id:'u-ray',p:'secret1'}};window.__SESS=null;window.__LOG=[];localStorage.setItem('accueil_gym','1');"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html');await p.wait_for_timeout(2500)
    print('quiz visible:',await p.evaluate("!!document.getElementById('qz')"), '| bouton compte:',await p.evaluate("!!document.querySelector('[data-gz=have]')"))
    if MODE=='have':
      await p.click('[data-gz=have]');await p.wait_for_timeout(800)
    else:
      # refait tout le quiz vite : on simule un cfg anonyme
      await p.evaluate("localStorage.setItem('gym_cfg',JSON.stringify({name:'Rayan',prog:'force',crea:'loup',lvl:2,lieu:'S',days:5,dur:75,start:'2026-12-15',at:999}));localStorage.setItem('gz_anon','1')")
      await p.reload();await p.wait_for_timeout(2500)
    print('login visible:',await p.evaluate("!!document.getElementById('lg_e')"))
    await p.fill('#lg_e','r@x.fr');await p.fill('#lg_p','secret1');await p.click('[data-act=lgin]')
    await p.wait_for_timeout(6000)
    cfg=await p.evaluate("JSON.parse(localStorage.getItem('gym_cfg')||'null')")
    print('cfg local:',cfg and (cfg['prog'],cfg['crea'],cfg['start']))
    print('cloud gymcfg:',await p.evaluate("(__DB.state.find(r=>r.owner==='u-ray'&&r.key==='gymcfg')||{}).data.crea"))
    print('ERR',errs);await b.close()
asyncio.run(main())
