/* ---------- Maître Nezumi change de tenue avec les saisons (même personnage, seules les poses courantes changent) ---------- */
(()=>{const d=new Date(),m=d.getMonth()+1,j=d.getDate();
 const S=m<=2?'resolutions':m<=4?'printemps':m<=6?'summerbody':m<=8?'vacances':m===10&&j>=24?'halloween':m<=10?'rentree':'winterarc';
 window.NZ_SAISON=S;
 const re=/(^|\/)nz-(content|montre|pense|surpris|full)\.webp$/;
 const fix=im=>{const s=im.getAttribute('src')||'';if(re.test(s))im.setAttribute('src',s.replace(re,'$1nz-s-'+S+'.webp'))};
 const scan=r=>{if(r.tagName==='IMG')fix(r);if(r.querySelectorAll)r.querySelectorAll('img').forEach(fix)};
 new MutationObserver(ms=>{for(const x of ms){if(x.type==='attributes')fix(x.target);else x.addedNodes.forEach(n=>n.nodeType===1&&scan(n))}})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 document.addEventListener('DOMContentLoaded',()=>scan(document.body));})();
