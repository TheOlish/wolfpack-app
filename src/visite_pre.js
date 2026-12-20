/* ---------- visite guidée : bac à sable sans serveur, tout reste dans ce téléphone ---------- */
(function(){var L=localStorage;function J(k,d){try{var v=L.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
 window.__DB=J('vis_db',{members:[{user_id:'u-kenji',name:'Kenji',app:'gym'}],logs:[],checkins:[],quests:[],
  state:[{owner:'u-kenji',key:'duel',data:{name:'Kenji',lvl:6,crea:{k:'loup'},wk:{}}}],invites:[{owner:'u-kenji',code:'KENJI1'}],links:[]});
 window.__USERS=J('vis_users',{});window.__SESS=J('vis_sess',null);window.__LOG=[];
 setInterval(function(){try{L.setItem('vis_db',JSON.stringify(window.__DB));L.setItem('vis_users',JSON.stringify(window.__USERS));L.setItem('vis_sess',JSON.stringify(window.__SESS))}catch(e){}},700);
})();
