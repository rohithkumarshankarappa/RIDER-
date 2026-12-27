// Network first, so updates show; saved copy is used when offline.
const CACHE='ridevibe-v2';
const FILES=['./','index.html','privacy.html','manifest.webmanifest','icon-192.png','icon-512.png','css/styles.css','js/config.js','js/app.js','assets/photo-1.jpg','assets/photo-2.jpg','assets/photo-3.jpg','assets/photo-4.jpg','assets/photo-5.jpg','assets/photo-6.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
