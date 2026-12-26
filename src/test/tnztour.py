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
    bad=[]
    for vw,vh in [(390,844),(375,667),(430,932)]:
      await p.set_viewport_size({'width':vw,'height':vh})
      await p.evaluate("(()=>{const e=document.getElementById('evo');e.classList.remove('on');e.innerHTML='';document.querySelectorAll('#nz,#nzr,#dp').forEach(n=>n.remove());localStorage.setItem('gz_defi_proche','1')})()")
      await p.wait_for_timeout(500)
      await p.evaluate("window.nzStart('all')");await p.wait_for_timeout(900)
      k=0
      while k<20:
        await p.wait_for_timeout(700)
        r=await p.evaluate("""(()=>{const el=document.getElementById('nz');if(!el)return null;const sp=el.querySelector('.nzspot'),box=el.querySelector('.nzbox'),img=el.querySelector('.nzimg'),txt=el.querySelector('.nztxt');
          const R=x=>{const b=x.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]};
          const s=sp.classList.contains('none')?null:R(sp),b=R(box);const ov=s?Math.max(0,Math.min(s[2],b[2])-Math.max(s[0],b[0]))*Math.max(0,Math.min(s[3],b[3])-Math.max(s[1],b[1])):0;
          const sa=s?(s[2]-s[0])*(s[3]-s[1]):1;
          return {step:el.querySelector('.nzn')?el.querySelector('.nzn').textContent:[...el.querySelectorAll('.nzdots i.on')].length,spot:s,box:b,cover:Math.round(100*ov/sa),img:img.complete&&img.naturalWidth>0,offscreen:s?(s[1]<0||s[3]>innerHeight+2):false,txt:txt.textContent.slice(0,50)}})()""")
        if not r:break
        bad.append((vw,r["step"])) if (r["cover"]>0 or r["offscreen"] or not r["img"]) else None
        pass
        await p.click('#nz [data-nz=next]',force=True);await p.wait_for_timeout(150)
        await p.click('#nz [data-nz=next]',force=True) if await p.evaluate("!!document.querySelector('#nz')&&document.querySelector('#nz .nztxt').innerHTML!==document.querySelector('#nz .nztxt').dataset.full") else None
        k+=1
      bad+=[] if not await p.evaluate("!!document.getElementById('nz')") else [(vw,'reste ouvert')]
      print('FIN',vw,'nz restant',await p.evaluate("!!document.getElementById('nz')"),'vue',await p.evaluate("document.querySelector('#nav .on')?document.querySelector('#nav .on').dataset.v:'?'"))
    print('NZTOUR','OK' if not bad and not errs else 'ECHEC',bad,errs)
    await b.close()
asyncio.run(main())
