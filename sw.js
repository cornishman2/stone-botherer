const CACHE='stone-botherer-v1';
const SHELL=['./','index.html','monuments.json','manifest.json','icon.svg','privacy.html',
 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js',
 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
   const copy=r.clone();
   if(e.request.url.includes('tiles.openfreemap.org')||e.request.url.includes('arcgis.com'))
     caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
   return r;
 }).catch(()=>caches.match('index.html'))));
});
