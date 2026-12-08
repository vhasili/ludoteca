// Ludoteca: funciona sin conexión. Sube VERSION cada vez que cambies index.html.
// La página se pide primero a internet (así siempre llega la última versión) y, sin conexión, sale de la caché.
const VERSION='ludoteca-v25';
const FILES=['./','./index.html','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))));self.clients.claim()});
const keep=(req,res)=>{if(res&&res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(req,copy))}return res};
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).then(res=>keep(req,res)).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));return}
 e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>keep(req,res))))});
