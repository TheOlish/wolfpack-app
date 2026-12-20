/* ---------- barre du bas : cachée pendant la saisie, recalée après le clavier (bug iPhone) ---------- */
(()=>{const st=document.createElement('style');st.textContent='body.kbd>nav{display:none!important}';document.head.appendChild(st);
 const isField=el=>el&&el.matches&&el.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea');
 const vv=window.visualViewport;
 const kbOpen=()=>vv?(innerHeight-vv.height-vv.offsetTop)>80:false;
 /* force iOS à recalculer la position des éléments fixes une fois le clavier fermé */
 const fix=()=>{const n=document.querySelector('body>nav');if(n){n.style.display='none';void n.offsetHeight;n.style.display=''}window.scrollTo(window.scrollX,window.scrollY)};
 let t=0;
 const sync=()=>{clearTimeout(t);t=setTimeout(()=>{const on=isField(document.activeElement)||kbOpen();const was=document.body.classList.contains('kbd');document.body.classList.toggle('kbd',on);if(was&&!on)fix()},120)};
 document.addEventListener('focusin',e=>{if(isField(e.target))sync()});
 document.addEventListener('focusout',e=>{if(isField(e.target))sync()});
 if(vv){vv.addEventListener('resize',sync)}
 window.addEventListener('orientationchange',()=>setTimeout(fix,400));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(fix,200)});
})();
