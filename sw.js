const CACHE_NAME='ok-group-fuel-pro-v5-hidden-password';
const FILES_TO_CACHE=['./','./index.html','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES_TO_CACHE)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE_NAME?caches.delete(k):Promise.resolve()))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(resp=>{let copy=resp.clone();caches.open(CACHE_NAME).then(cache=>cache.put(e.request,copy));return resp;}).catch(()=>caches.match('./index.html'))));});