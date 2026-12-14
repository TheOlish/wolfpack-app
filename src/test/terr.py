import asyncio,json,copy
# Journal d'erreurs : capture, nettoyage, filtrage du bruit, envoi dans la ligne state 'errlog'.
src=open('tsz.py').read();exec(src[:src.index('\nasync def main():\n  async with')])
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for url,uid,key in [('http://localhost:8765/index.html',FRE,'accueil_fre'),('http://localhost:8765/gym.html','u-ray','gym_x')]:
      q,e=await openq(b,url,uid,'2026-12-14T19:00:00',key,copy.deepcopy(BASE))
      d0=await q.evaluate("JSON.stringify((__DB.state.find(r=>r.owner===__SESS.user.id&&r.key==='duel')||{}).data||null)")
      await q.evaluate("""()=>{for(const c of ["null.x","null.x","throw new Error('lien https://exemple.fr/reset?token=abc#access_token=xyz pour jean.dupont@mail.com')","throw new TypeError('Failed to fetch')","Promise.reject(new Error('promesse cassée'))"]){const sc=document.createElement('script');sc.textContent=c;document.body.appendChild(sc)}}""")
      await q.wait_for_timeout(12500)
      row=await q.evaluate("JSON.stringify((__DB.state.find(r=>r.owner===__SESS.user.id&&r.key==='errlog')||{}).data||null)")
      d1=await q.evaluate("JSON.stringify((__DB.state.find(r=>r.owner===__SESS.user.id&&r.key==='duel')||{}).data||null)")
      L=(json.loads(row) or {}).get('list',[])
      print(url.split('/')[-1],'| erreurs enregistrées :',len(L))
      for x in L:print('   ',x['k'],'|',x['m'],'| n =',x.get('n',1),'|',x['s'][:40],'|',x['a'],x['v'],'|',x['ua'])
      print('   ligne duel inchangée :',d0==d1,'| erreurs de page hors test :',[m for m in e if 'null' not in m and 'abc' not in m and 'fetch' not in m][:2])
      await q.context.close()
    await b.close()
asyncio.run(main())
