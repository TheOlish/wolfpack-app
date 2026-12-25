/* 25 déc. : le mot doux d'Oli pour Fré.
   Oli l'écrit dans SON appli (menu ☰ → Mot doux pour Fré). Il est rangé dans la table state (clé 'motdoux', ligne d'Oli),
   que seul le duo fre/oli peut lire (can_read). L'appli de Fré ne fait que l'afficher sur l'accueil pendant 48 h,
   puis la phrase du jour revient. Aucun changement de base nécessaire. */
const MOTK='motdoux',MOTH=48*3600e3,MOTLS='gm_motdoux';
let MOTD=null;try{MOTD=JSON.parse(localStorage.getItem(MOTLS)||'null')}catch(e){}
function motLive(){return !!(MOTD&&MOTD.txt&&MOTD.at&&Date.now()-MOTD.at<MOTH)}
function motOwner(){return APP==='fre'?(OTHER&&OTHER.user_id):ME}
async function motLoad(){if((APP!=='fre'&&APP!=='oli')||!SB||!ME)return;const o=motOwner();if(!o)return;
 try{const {data,error}=await SB.from('state').select('data').eq('owner',o).eq('key',MOTK).maybeSingle();if(error)return;
  const d=(data&&data.data)||null,was=JSON.stringify(MOTD);MOTD=d;try{localStorage.setItem(MOTLS,JSON.stringify(d))}catch(e){}
  if(APP==='fre'&&was!==JSON.stringify(d)&&S.view==='home')try{render()}catch(e){}
  if(APP==='oli'&&document.getElementById('motd'))motPaint()}catch(e){}}
if(typeof loadOpp==='function'){const _lo=loadOpp;loadOpp=async function(){const r=await _lo.apply(this,arguments);await motLoad();return r}}
function motWhen(){if(!motLive())return '';const end=new Date(MOTD.at+MOTH);return end.toLocaleDateString('fr-FR',{weekday:'long'})+' '+end.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}
function motPaint(){const s=document.getElementById('motst');if(!s)return;
 s.innerHTML=motLive()?`Sur son accueil en ce moment, jusqu’à ${esc(motWhen())} :<br><b>« ${esc(MOTD.txt)} »</b>`:'Aucun mot en ce moment : elle voit la phrase du jour.';
 const r=document.querySelector('#motd [data-motd=del]');if(r)r.style.display=motLive()?'':'none'}
function motOpen(){if(APP!=='oli')return;document.getElementById('motd')?.remove();const el=document.createElement('div');el.id='motd';el.setAttribute('role','dialog');el.setAttribute('aria-label','Mot doux pour Fré');
 el.innerHTML=`<div class="hwbox"><div style="font-size:38px;line-height:1;text-align:center">💌</div><h2 style="margin-top:6px;text-align:center">Mot doux pour Fré</h2>
 <p class="sm">Il s’affiche en haut de son accueil pendant 48 h, signé « — Oli ». Ensuite, sa phrase du jour revient toute seule.</p>
 <p class="sm mut" id="motst">…</p>
 <textarea id="motx" maxlength="160" rows="3" placeholder="Ex. Joyeux Noël mon cœur 🎄" style="width:100%"></textarea>
 <button class="btn gold full" style="margin-top:10px" data-motd="send">Envoyer sur son accueil</button>
 <button class="btn ghost full" style="margin-top:8px;display:none" data-motd="del">Retirer le mot actuel</button>
 <button class="btn ghost full" style="margin-top:8px" data-motd="close">Fermer</button></div>`;
 document.body.appendChild(el);motPaint();motLoad()}
async function motSave(txt){if(!SB||!ME){toast('Connecte-toi d’abord pour envoyer ton mot.');return false}
 const d=txt?{txt:txt.slice(0,160),at:Date.now()}:{txt:'',at:0};
 const {error}=await SB.from('state').upsert({owner:ME,key:MOTK,data:d},{onConflict:'owner,key'});if(error){toast('Pas envoyé, réessaie.');return false}
 MOTD=d;try{localStorage.setItem(MOTLS,JSON.stringify(d))}catch(e){}try{mtr('motdoux',{a:txt?'envoi':'retrait'})}catch(e){}return true}
document.addEventListener('click',async ev=>{const t=ev.target;if(!t.closest)return;
 if(t.closest('[data-act=motopen]')){ev.preventDefault();ev.stopPropagation();document.getElementById('rgm')?.remove();motOpen();return}
 const b=t.closest('[data-motd]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.motd;
 if(a==='close'){document.getElementById('motd')?.remove();return}
 if(a==='send'){const v=(document.getElementById('motx').value||'').trim();if(!v){toast('Écris ton mot d’abord.');return}b.disabled=true;
  if(await motSave(v)){document.getElementById('motx').value='';motPaint();toast('Envoyé 💌 Elle le verra à sa prochaine ouverture.')}b.disabled=false;return}
 if(a==='del'){if(await motSave('')){motPaint();toast('Mot retiré.')}}},true);
if(APP==='oli'&&typeof rgMenu==='function'){const _m=rgMenu;rgMenu=function(){_m.apply(this,arguments);try{const a=document.querySelector('#rgm [data-act=carteopen]')||document.querySelector('#rgm [data-rg=nz]');if(a&&!document.querySelector('#rgm [data-act=motopen]'))a.insertAdjacentHTML('beforebegin','<button class="rgmi" data-act="motopen"><span>💌</span><div>Mot doux pour Fré<small>S’affiche 48 h sur son accueil</small></div></button>')}catch(e){}}}
(()=>{const st=document.createElement('style');st.textContent=`#motd{position:fixed;inset:0;z-index:99300;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}#motd textarea{margin-top:6px}`;document.head.appendChild(st)})();
