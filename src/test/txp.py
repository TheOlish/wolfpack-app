import asyncio,json
src=open('tact.py').read();exec(src[:src.index('\nasync def main():')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,who in [('http://localhost:8765/oli.html',OLI)]:
      q,e=await oli(b,url,None)
      await q.click('#nav [data-v=home]');await q.wait_for_timeout(800)
      t0=await q.evaluate("document.querySelector('#app').innerText.match(/[^\\n]*XP[^\\n]*/g)")
      await add(q,'run',45,km=8)
      await q.click('#nav [data-v=home]');await q.wait_for_timeout(800)
      t1=await q.evaluate("document.querySelector('#app').innerText.match(/[^\\n]*XP[^\\n]*/g)")
      print(t0[:4],'\n→',t1[:4],e)
    await b.close()
asyncio.run(main())
