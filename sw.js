/* hors ligne : les pages passent d'abord par le réseau (mises à jour immédiates), avec une copie de secours en cache ;
   images, polices et script Supabase : cache d'abord, rafraîchi en arrière-plan. Les données (Supabase) ne sont jamais mises en cache ici. */
const CV='gz-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gz-')&&k!==CV).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const same=u.origin===self.location.origin,cdn=u.hostname==='cdn.jsdelivr.net'&&/supabase-js/.test(u.pathname);if(!same&&!cdn)return;
 if(r.mode==='navigate'||/\.html$/.test(u.pathname)){e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CV).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./gym.html'))));return}
 if(cdn||/\.(png|jpg|jpeg|webp|woff2|css|json|svg)$/.test(u.pathname)){e.respondWith(caches.open(CV).then(x=>x.match(r).then(m=>{const f=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))x.put(r,res.clone());return res}).catch(()=>m);return m||f})))}});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data?e.data.text():''}}
 const app=d.app||'fre';
 e.waitUntil(self.registration.showNotification(d.title||'Duel',{body:d.body||'',icon:''+app+'-192.png',badge:''+app+'-192.png',tag:d.tag||'duel',data:{url:d.url||({oli:'./oli.html',dar:'./darli.html',gym:'./gym.html'}[app]||'./')}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data.url,self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.split('#')[0]===u&&'focus' in c)return c.focus()}return clients.openWindow(u)}))});
