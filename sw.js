const V='majd-v8';const F=['./','index.html','style.css','app.js','hisn-data.js','quran-data.js','AmiriQuran.ttf','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','splash.png','messages.json'];
const REQ=F.map(u=>new Request(u,{cache:'reload'}));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(REQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();
  const old=keys.filter(x=>x!==V);
  await Promise.all(old.map(x=>caches.delete(x)));
  await self.clients.claim();
  if(old.length){const cs=await self.clients.matchAll({type:'window'});await Promise.all(cs.map(c=>{try{return c.navigate(c.url).catch(()=>{})}catch(_){}}))}
})())});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))));return}
 if(e.request.url.endsWith('messages.json')){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
