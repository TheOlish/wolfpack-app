import sys
exec(open('t5.py').read().split('async def main')[0])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,u,n in [('index.html',FRE,'hf'),('oli.html',OLI,'ho')]:
      p,e=await page(b,'http://localhost:8765/'+url,u)
      await p.evaluate("document.querySelector('#evo').classList.remove('on')");await p.wait_for_timeout(4500)
      await p.screenshot(path=n+'.png',full_page=False);print(n,e)
    await b.close()
asyncio.run(main())
