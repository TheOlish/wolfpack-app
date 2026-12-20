import asyncio,json
src=open('tfo.py').read();exec(src[:src.index('async def main():\n')])
db['state']=[r for r in db['state'] if not (r.get('owner')==FRE and r['key']=='status')]
db['state'].append({'owner':FRE,'key':'status','data':{'lvl':2,'asks':0,'lastAsk':5}})
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for seen in [None,'2']:
      ctx=await b.new_context(viewport={'width':375,'height':760},reduced_motion='reduce')
      await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'%s'}};window.__LOG=[];localStorage.setItem('wpg_news','2');localStorage.setItem('accueil_fre','1');%s"%(json.dumps(db),FRE,"" if seen is None else "localStorage.setItem('fre_evo_seen2','%s');"%seen))
      await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
      q=await ctx.new_page();err=[];q.on('pageerror',lambda e:err.append(str(e)))
      await q.goto('http://localhost:8765/index.html');await q.wait_for_timeout(3500)
      await q.evaluate("document.querySelectorAll('#nz,#nzspot,#vr').forEach(n=>n.remove());const e=document.getElementById('evo');if(e&&!/évolue|Quoi/.test(e.innerText))e.classList.remove('on')")
      await q.wait_for_timeout(4000)
      t=await q.evaluate("(()=>{const e=document.getElementById('evo');return e&&e.classList.contains('on')?e.innerText.slice(0,120):'pas d’animation'})()")
      print('seen=',seen,'->',t.replace('\n',' | '),'| mémo:',await q.evaluate("localStorage.getItem('fre_evo_seen2')"),'| err',err)
      if seen is None: await q.screenshot(path='evo_fre.png')
      await ctx.close()
    await b.close()
asyncio.run(main())
