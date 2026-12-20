import asyncio
src=open('tfo.py').read().replace("viewport={'width':375,'height':760}","viewport={'width':390,'height':844},device_scale_factor=2");exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for who,uid,url in [('fre',FRE,'index.html'),('oli',OLI,'oli.html')]:
      ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1)
      await ctx.clock.set_fixed_time('2026-12-20T09:00:00')
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};window.__LOG=[];localStorage.setItem('accueil_%s','1');"%(json.dumps(db),uid,who))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      q=await ctx.new_page();e=[];q.on('pageerror',lambda x:e.append(str(x)))
      await q.goto('http://localhost:8765/'+url);await q.wait_for_timeout(300);await q.screenshot(path=f'br_{who}_ld.png')
      await q.wait_for_timeout(4500)
      print('dbg:',await q.evaluate("(()=>{try{render();return [S.mode,typeof CREA,localStorage.getItem('ld_'+APP+'_fname')]}catch(e){return 'ERR '+e}})()"));print('render patched:',await q.evaluate("render.toString().includes('ld_')"),await q.evaluate('Object.keys(localStorage).join(",")'));print(who,await q.title(),'| splash parti:',await q.evaluate("!document.querySelector('#ld')"),'| keys:',await q.evaluate(f"[localStorage.getItem('ld_{who}_fname'),localStorage.getItem('ld_{who}_last')]"),'| err',e[:2])
      await q.goto('http://localhost:8765/'+url);await q.wait_for_timeout(500);print('  2e ouverture phrase:',await q.evaluate("(document.querySelector('#ldtx')||{}).textContent"))
      await ctx.close()
    await b.close()
asyncio.run(main())
