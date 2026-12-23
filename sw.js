const C='trip-v2',F=['./','index.html','app.js','config.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);if(r.method!=='GET')return;
if(u.hostname==='upload.wikimedia.org'||(u.hostname==='en.wikipedia.org'&&u.pathname.startsWith('/api/'))){e.respondWith(caches.open('trip-photos').then(async c=>(await c.match(r))||fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x})));return}
if(u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);
const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});net.catch(()=>{});
try{return await Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))])}catch(_){return (await c.match(r,{ignoreSearch:true}))||net}})())});
