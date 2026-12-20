/* ---------- fond habillé : halos de la couleur de l'appli, fixes derrière le contenu ---------- */
(()=>{const st=document.createElement('style');st.textContent=`
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
background:radial-gradient(110% 55% at 0% -5%,color-mix(in srgb,var(--acc) 26%,transparent),transparent 62%),
radial-gradient(90% 45% at 105% 40%,color-mix(in srgb,var(--acc2) 10%,transparent),transparent 70%),
radial-gradient(120% 50% at 50% 115%,color-mix(in srgb,var(--acc) 18%,transparent),transparent 65%)}`;document.head.appendChild(st)})();
