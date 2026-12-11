// Service worker mínimo: deja instalar la app y abrir la pantalla aunque haya mala señal. No guarda videos ni conversaciones.
const V='iad-v12', CORE=['./','index.html','clima.html','primeros-auxilios.html','pa-tools.js','manifest-pa.webmanifest','icon-pa-192.png','icon-pa-512.png','apple-touch-icon-pa.png','pa-tools.js','manifest-pa.webmanifest','icon-pa-192.png','icon-pa-512.png','apple-touch-icon-pa.png','cuentos.html','juegos.html','clima-banner.jpg','manifest.webmanifest','manifest-clima.webmanifest','icon-clima-192.png','icon-clima-512.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||/\.mp4$/i.test(u.pathname)||r.headers.has('range'))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
