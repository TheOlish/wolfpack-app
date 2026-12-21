import asyncio,json,copy
src=open('tfo.py').read();exec(src[:src.index('\nasync def main():')])
# salle des trophées dans les applis de Fré et d'Oli (mode démo : niveaux fictifs)
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for who,uid,key,url in [('FRE',FRE,'accueil_fre','index.html'),('OLI',OLI,'accueil_oli','oli.html')]:
      q,err=await op(b,'http://localhost:8765/'+url,uid,'2026-12-21T11:00:00',key)
      await q.set_viewport_size({'width':390,'height':844})
      await q.evaluate("window.__trDemo=1;document.querySelector('#nav [data-v=suivi]').click()");await q.wait_for_timeout(1500)
      go=await q.evaluate("!!document.querySelector('.trgo')")
      await q.evaluate("document.querySelector('.trgo').click()");await q.wait_for_timeout(2000)
      r=await q.evaluate("""(()=>{const s=[...document.querySelectorAll('#trs .slot')];return {slots:s.length,emoji:s.filter(x=>!x.querySelector('img')).length,broken:[...document.querySelectorAll('#trs img')].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src.split('/').pop()),busts:[...document.querySelectorAll('#trs [data-tr=b] img')].map(i=>i.src.split('/').pop()),book:!!document.querySelector('#trs img[src*=livre]')}})()""")
      await q.screenshot(path=f'/tmp/s2_{who}.png')
      print('SALLE2',who,'bouton',go,r,'err',err[:2])
    await b.close()
asyncio.run(main())
