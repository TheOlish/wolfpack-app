import asyncio,json
src=open('tdar.py').read();exec(src[:src.index('async def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p,e=await page(b,'http://localhost:8765/darli.html',DAR)
    await p.wait_for_timeout(2000)
    print(await p.evaluate("""(()=>{try{const w0=wkStart(today());const w=duelWeek(w0);return JSON.stringify({w0,t:(w.f||w.m).t, w1:iso(new Date(new Date(w0+'T12:00').getTime()-7*864e5))})}catch(e){return 'ERR '+e.message}})()"""))
    await p.click("#acc .enter") if await p.query_selector("#acc .enter") else None;await p.wait_for_timeout(2500);print(await p.evaluate("window.__wkErr||\"none\""))
    await b.close()
asyncio.run(main())
