// Ludoteca: funciona sin conexión. Sube VERSION cada vez que cambies index.html.
const VERSION='ludoteca-v8';
const FILES=['./','./index.html','./manifest.json','./icon.svg','./fichas/ninja.gif','./fichas/samurai.gif','./fichas/maga.gif','./fichas/arquero.gif','./fichas/elfa.gif','./fichas/enano.gif','./fichas/trol.gif','./fichas/orco.gif','./fichas/alquimista.gif','./fichas/heroe.gif','./fichas/pirata.gif','./fichas/vikingo.gif','./fichas/dragon.gif','./fichas/sirena.gif'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy));return res}).catch(()=>caches.match('./index.html'))))});
