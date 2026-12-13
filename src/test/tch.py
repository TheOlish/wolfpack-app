import asyncio,json
src=open('tact.py').read();exec(src[:src.index('\nasync def main():')])
FIND="""(()=>{const c=[...document.querySelectorAll('#app *')].find(n=>n.children.length<40&&/Course de la semaine/.test(n.innerText||'')&&n.querySelector&&n.className&&/ch/.test(n.className));return c?c.innerText.replace(/\\n/g,' | ').slice(0,260)+' || input:'+!!document.querySelector('[data-ch=runx]'):'introuvable'})()"""
async def look(q):
  for v in ['home','quetes','sess','duel','suivi']:
    b=await q.query_selector(f'#nav [data-v={v}]')
    if not b: continue
    await b.click();await q.wait_for_timeout(700)
    r=await q.evaluate(FIND)
    if r!='introuvable': return v+': '+r
  return 'introuvable'
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for day,add_run in [('2026-12-13T11:00:00',True),('2026-12-15T11:00:00',True)]:
      ctx=await b.new_context(viewport={'width':375,'height':760})
      await ctx.clock.set_fixed_time(day)
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};window.__LOG=[];localStorage.setItem('wpg_news','2');localStorage.setItem('wlf_news','1');"%(json.dumps(db),OLI))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      q=await ctx.new_page();err=[];q.on('pageerror',lambda e:err.append(str(e)))
      await q.goto('http://localhost:8765/oli.html');await q.wait_for_timeout(2500)
      await q.evaluate("localStorage.setItem('accueil_oli','1')");await q.reload();await q.wait_for_timeout(2500);await q.evaluate(CLEAN)
      if add_run: await add(q,'run',35,km=6)
      r=await q.evaluate("(()=>{try{const d=document.createElement('div');d.innerHTML=chHTML();const t=d.innerText;const i=t.indexOf('Course de la semaine');return t.slice(i,i+230).replace(/\\n/g,' | ')+' || input:'+!!d.querySelector('[data-ch=runx]')}catch(e){return 'ERR '+e}})()");print(day[:10],r,err)
      await ctx.close()
    await b.close()
asyncio.run(main())
