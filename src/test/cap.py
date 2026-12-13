import asyncio,json
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
OUT='../../video/cap/'
CSS=open('../../video/fonts/gfonts.css').read()
import os,shutil;os.makedirs(OUT,exist_ok=True);os.makedirs('../site/_fonts',exist_ok=True);[shutil.copy('../../video/fonts/'+f,'../site/_fonts/') for f in os.listdir('../../video/fonts') if f.endswith('.woff2')]
db['links']=[{'a':'u-oli','b':'u-ray'}];db['invites']=[]
db['members'].append({'user_id':'u-ray','name':'Rayan','app':'gym'})
async def shot(p,name,full=False):
  await p.wait_for_timeout(500);await p.screenshot(path=OUT+name+'.jpg',type='jpeg',quality=92,full_page=full)
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2.77,is_mobile=True,has_touch=True)
    await ctx.add_init_script("window.__DB=%s;window.__USERS={};window.__SESS={user:{id:'u-ray'}};window.__LOG=[];"%json.dumps(db))
    await ctx.route("https://cdn.jsdelivr.net/**",lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    await ctx.route("https://fonts.googleapis.com/**",lambda r:r.fulfill(body=CSS,content_type='text/css'))
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/gym.html?meteo=clear&accueil=1');await p.wait_for_timeout(4500)
    await shot(p,'01_splash')
    if await p.query_selector('#acc .enter'): await p.click('#acc .enter')
    await p.wait_for_timeout(2000);await shot(p,'02_quiz')
    await p.fill('#gzname','Rayan');await p.click('[data-gz=next]');await p.wait_for_timeout(300);await shot(p,'03_quiz_q')
    seq=[('opt',0),('opt',1),('opt',0),('opt',4),('opt',3),('opt',0),('next',None),('opt',0),('opt',0),('opt',5),('next',None),('opt',0),('opt',2)]
    for a,j in seq:
      if a=='opt': await p.click(f'#qz [data-gz=opt][data-j="{j}"]')
      else: await p.click('#qz [data-gz=next]')
      await p.wait_for_timeout(150)
    await shot(p,'04_crea')
    ks=await p.evaluate("[...document.querySelectorAll('[data-gz=crea]')].map(b=>b.dataset.k)")
    k='gorille' if 'gorille' in ks else ks[0];print('creas',ks,'->',k)
    await p.click(f'#qz [data-gz=crea][data-k="{k}"]');await p.wait_for_timeout(400);await shot(p,'05_recap')
    await p.click('#qz [data-gz=go]');await p.wait_for_timeout(5000)
    await shot(p,'06_nezumi')
    await p.evaluate("const kill=()=>{document.querySelectorAll('#nz,#nzr,#obp,#acc').forEach(n=>n.remove());[...document.querySelectorAll('#app .card')].filter(c=>/Activer les notifications/.test(c.innerText)).forEach(c=>c.remove());const e=document.querySelector('#evo');e&&e.classList.remove('on')};kill();new MutationObserver(kill).observe(document.body,{childList:true,subtree:true})")
    await p.wait_for_timeout(800);await shot(p,'07_dojo')
    await p.click('#nav [data-v=plan]');await p.wait_for_timeout(900);await shot(p,'08_plan')
    await p.click('[data-act=start][data-d=J1]');await p.wait_for_timeout(700);await shot(p,'09_preview')
    await p.click('[data-act=go]');await p.wait_for_timeout(1000)
    await p.evaluate("""document.querySelectorAll('input[data-f=kg]').forEach((el,i)=>{if(i<2){el.value='60';el.dispatchEvent(new Event('input',{bubbles:true}))}});document.querySelectorAll('input[data-f=reps]').forEach((el,i)=>{if(i<2){el.value='8';el.dispatchEvent(new Event('input',{bubbles:true}))}})""")
    await p.evaluate("window.scrollTo(0,250)");await shot(p,'10_sess')
    b1=await p.query_selector('#app .fiq')
    if b1: await b1.click();await p.wait_for_timeout(700);await shot(p,'11_fiche')
    await p.evaluate("const m=document.getElementById('fim');m&&m.remove()")
    await p.click('#nav [data-v=duel]');await p.wait_for_timeout(2500);await shot(p,'12_duel')
    await p.evaluate("const c=document.querySelector('.d2card');c&&c.scrollIntoView({block:'start'});window.scrollBy(0,-80)");await shot(p,'13_duelami')
    await p.click('#nav [data-v=suivi]');await p.wait_for_timeout(1200);await shot(p,'14_progres')
    print('ERR',errs[:3])
    await b.close()
asyncio.run(main())
