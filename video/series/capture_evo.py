"""Capture la vraie animation d'évolution du jeu (src/evo_anime.js) image par image.
Crée la page src/site/_evocap/ (non versionnée) puis l'ouvre via le serveur local (/home/claude/srv.sh, port 8765)."""
import shutil
R_='/home/claude/wolfpack-app/'
os_=__import__('os');os_.makedirs(R_+'src/site/_evocap',exist_ok=True)
for i in range(5): shutil.copy(R_+f'creatures/loup{i}.png',R_+'src/site/_evocap/')
_js=open(R_+'src/evo_anime.js').read()
open(R_+'src/site/_evocap/index.html','w').write("""<!doctype html><html><head><meta charset=utf-8><style>html,body{margin:0;background:#000}</style></head><body>
<script>const SRC=['loup0.png','loup1.png','loup2.png','loup3.png','loup4.png'];const C={};
function sprSrc(i){if(!C[i])C[i]=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=SRC[i]});return C[i]}
function snd(){}</script><script>"""+_js+"""</script><script>window.evaPlay=evaPlay</script></body></html>""")
import asyncio,os,base64,json
from playwright.async_api import async_playwright
OUT='/home/claude/wolfpack-app/video/series/evo/';os.makedirs(OUT,exist_ok=True)
GRAB="""(async()=>{const fr=[];let stop=false;evaPlay(%d,%d);const t0=performance.now();
await new Promise(r=>setTimeout(r,30));
const loop=()=>{const cv=document.getElementById('eva');if(cv){fr.push([performance.now()-t0,cv.toDataURL('image/jpeg',.9)])}
if(performance.now()-t0<5600&&!stop)requestAnimationFrame(loop)};requestAnimationFrame(loop);
await new Promise(r=>setTimeout(r,5800));stop=true;return fr})()"""
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=await b.new_context(viewport={'width':540,'height':960},device_scale_factor=2,reduced_motion='no-preference')
    q=await ctx.new_page();err=[];q.on('pageerror',lambda e:err.append(str(e)))
    await q.goto('http://localhost:8765/_evocap/index.html');await q.wait_for_timeout(800)
    for a,c in [(0,1),(1,2),(2,3)]:
      fr=await q.evaluate(GRAB%(a,c))
      d=OUT+f'{a}{c}/';os.makedirs(d,exist_ok=True)
      for f in os.listdir(d):os.remove(d+f)
      meta=[]
      for i,(t,u) in enumerate(fr):
        open(d+f'{i:04d}.jpg','wb').write(base64.b64decode(u.split(',')[1]));meta.append(t)
      json.dump(meta,open(d+'t.json','w'));print(a,c,len(fr),round(meta[-1]) if meta else 0)
      await q.evaluate("document.getElementById('eva')?.remove()")
    print('ERR',err[:3])
asyncio.run(main())
