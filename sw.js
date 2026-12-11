self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data?e.data.text():''}}
 const app=d.app||'fre';
 e.waitUntil(self.registration.showNotification(d.title||'Duel',{body:d.body||'',icon:''+app+'-192.png',badge:''+app+'-192.png',tag:d.tag||'duel',data:{url:d.url||(app==='oli'?'./oli.html':app==='dar'?'./darli.html':'./')}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data.url,self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.split('#')[0]===u&&'focus' in c)return c.focus()}return clients.openWindow(u)}))});
