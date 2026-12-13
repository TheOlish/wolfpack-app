exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u in [('index.html',FRE),('oli.html',OLI)]:
      p,e=await page(b,'http://localhost:8765/'+url,u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3000);await p.click("[data-act=tab][data-v=seances]");await p.wait_for_timeout(300)
      print(url, await p.evaluate("""()=>{const o=[];document.querySelectorAll('[data-act]').forEach(n=>o.push(n.tagName+' act='+n.dataset.act+' v='+(n.dataset.v||'')+' cls='+n.className+' :: '+n.textContent.trim().slice(0,30)));
       const top=[...document.querySelector('#app .wrap').children].map(n=>n.tagName+'.'+n.className);return o.join('\\n')+'\\nTOP: '+top.join(' | ')+'\\nNAV: '+(document.querySelector('nav')||{}).outerHTML?.slice(0,600)}"""))
    await b.close()
asyncio.run(main())
