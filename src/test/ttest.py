import asyncio,json
exec(open('ray.py').read().split('async def main():\n  async with')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':780})
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS=null;window.__LOG=[];"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    bad=[];p.on('response',lambda r:bad.append(r.url) if r.status>=400 else None)
    await p.evaluate("1") if False else None
    await p.goto('http://localhost:8765/gym.html');await p.evaluate("localStorage.setItem('gym_cfg','PROD')");
    await p.goto('http://localhost:8765/test/gym.html');await p.wait_for_timeout(3500)
    print('badge:',await p.evaluate("!!document.getElementById('tstb')"),'| SB:',await p.evaluate("SB_URL") if False else '', '| écran:',(await p.evaluate("document.body.innerText.slice(0,120)")).replace('\n',' | '))
    await p.evaluate("localStorage.setItem('gym_cfg','TEST')")
    raw=await p.evaluate("(()=>{const o={};for(let i=0;i<window.localStorage.length;i++){const k=Storage.prototype.key.call(localStorage,i);o[k]=String(Storage.prototype.getItem.call(localStorage,k)).slice(0,10)}return o})()")
    print('stockage brut:',{k:v for k,v in raw.items() if 'gym_cfg' in k})
    print('404:',[u for u in bad][:8],'| err',errs)
    await p.screenshot(path='test_gym.png');await b.close()
asyncio.run(main())
