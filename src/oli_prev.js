function vPrev(){
 const d=S.prevDay,day=P[d],c=ctx(),tmp=build(d);
 let h=`<div class="wrap"><div class="top"><span class="pill">${d}</span><span class="pill">~${day.min} min</span><span class="pill">Aperçu</span></div>
 <h1 style="font-size:34px;margin:6px 0 4px">${esc(day.n)}</h1><p class="sm mut" style="margin:0 0 12px">Voilà ce qui t’attend. Rien n’est lancé tant que tu n’appuies pas sur Start.</p>${day.duo?`<p class="sm" style="margin:-6px 0 12px">🤝 Séance en duo avec Fré (sa ${day.duo}).</p>`:''}
 <button class="btn full" data-act="go" style="min-height:58px;font-size:20px">START</button>`;
 day.ex.forEach(sl=>{const key=keyIn(tmp,sl);const ent=tmp.ex[key];if(!ent)return;const pr=presc(sl,c);const kg=x=>/poids de corps|poids du corps|0 kg|secondes/.test(ent.n)||(VAR[key]&&VAR[key].f===0&&VAR[key].inc===0)?'poids du corps':x!==''&&x!=null?fr(x)+' kg':'charge à trouver';
  let line;
  if(sl.t==='top'){const t=ent.sets[0],bo=ent.sets[1];line=`1 série lourde : ${pr.r} reps à ${kg(t&&t.tkg)}<br>puis ${pr.n} × ${pr.br} reps à ${kg(bo&&bo.tkg)}`}
  else line=`${pr.sets} × ${pr.rr[0]}-${pr.rr[1]} reps à ${kg(ent.sets[0]&&ent.sets[0].tkg)}`;
  h+=`<div class="card" style="padding:12px 14px;margin:8px 0"><b>${esc(ent.n)}</b>${sl.ss?` <span class="xs mut">· superset ${sl.ss}</span>`:''}<div class="sm mut" style="margin-top:2px">${line}</div></div>`});
 const f=FIN[day.fin];if(f){const fv=c.dl?f.dl:f.v[c.b-1];
 h+=`<div class="card" style="padding:12px 14px;margin:8px 0"><span class="badge go">XP × 2</span> <b>Cardio</b><div class="sm mut" style="margin-top:4px">${f.m}, ${fv} ${unitOf(f.m)}${day.fin==='duo'?' · avec Fré, sur le tapis d’à côté':''}</div></div>`}
 h+=`<button class="btn full" data-act="go" style="min-height:58px;font-size:20px;margin-top:6px">START</button><button class="btn ghost full" style="margin-top:10px" data-act="back">Retour</button></div>`;
 return h;
}
