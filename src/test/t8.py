import json,asyncio
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,sess,tag,k in [('http://localhost:8765/index.html',FRE,'f','lecture'),('http://localhost:8765/oli.html',OLI,'o','sommeil')]:
        p,e=await page(b,url,sess)
        await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(3200)
        await p.click('[data-act=tab][data-v=quetes]');await p.wait_for_timeout(400)
        print(tag,'tab:',await p.inner_text('[data-act=tab][data-v=quetes]'),'titles:',await p.evaluate("[...document.querySelectorAll('.qcard h3')].map(h=>h.textContent)"))
        await p.click(f'[data-act=qchk][data-k={k}]');await p.wait_for_timeout(800)
        print(tag,'after:',await p.inner_text('[data-act=tab][data-v=quetes]'),(await p.evaluate("(document.getElementById('arc')||{}).innerText||''")).replace('\n',' | '))
        print('errs',e)
    await b.close()
asyncio.run(main())
