import asyncio,json
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'
async def mk(b,url,stand,sess):
    ctx=await b.new_context(viewport={'width':390,'height':780},user_agent=UA)
    init="window.__DB=%s;window.__USERS={};window.__SESS=%s;window.__LOG=[];"%(json.dumps(db),json.dumps({'user':{'id':sess}}) if sess else 'null')
    if stand: init+="Object.defineProperty(navigator,'standalone',{get:()=>true});"
    await ctx.add_init_script(init)
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));await p.goto(url);return p,errs
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await mk(b,'http://localhost:8765/darli.html',False,None);await p.wait_for_timeout(3000)
    print('safari: ob',await p.evaluate("!!document.getElementById('ob')"),'acc',await p.evaluate("!!document.getElementById('acc')"));await p.screenshot(path='ob_install.png');print(e)
    p,e=await mk(b,'http://localhost:8765/darli.html?ob=confirm',False,None);await p.wait_for_timeout(2500);await p.screenshot(path='ob_confirm.png');print('confirm',e)
    p,e=await mk(b,'http://localhost:8765/darli.html',True,None);await p.wait_for_timeout(3000)
    print('stand: ob',await p.evaluate("!!document.getElementById('ob')"),'acc',await p.evaluate("!!document.getElementById('acc')"))
    await p.click('#acc .enter');await p.wait_for_timeout(1500);await p.screenshot(path='ob_login.png');print(e)
    await b.close()
asyncio.run(main())
