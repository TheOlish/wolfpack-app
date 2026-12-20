/* ---------- fond habillé : le dojo de ta créature, flouté et assombri, fixe derrière le contenu ---------- */
(()=>{let k='lapin';try{const p=location.pathname;if(/oli(\.html)?$/.test(p))k='loup';else if(/darli/.test(p))k='paresseux';else if(/gym|visite/.test(p)){const c=JSON.parse(localStorage.getItem('gym_cfg')||'null');if(c&&c.crea)k=c.crea}else k='taureau'}catch(e){}
 const st=document.createElement('style');st.textContent=`
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
background:radial-gradient(110% 55% at 0% -5%,color-mix(in srgb,var(--acc) 30%,transparent),transparent 62%),
linear-gradient(180deg,rgba(8,8,12,.50) 0%,rgba(8,8,12,.72) 45%,rgba(8,8,12,.86) 100%),
url(bg-${k}.jpg) center top/cover no-repeat,#0a0a0b}`;document.head.appendChild(st)})();
