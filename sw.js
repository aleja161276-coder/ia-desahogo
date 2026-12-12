// Service worker mínimo: deja instalar la app y abrir la pantalla aunque haya mala señal. No guarda videos ni conversaciones.
const V='iad-v28', CORE=['./', 'ecologica.html', 'manifest-eco.webmanifest', 'icon-eco-192.png', 'icon-eco-512.png', 'apple-touch-icon-eco.png', 'eco-banner.jpg', 'ciencia.html', 'manifest-ci.webmanifest', 'icon-ci-192.png', 'icon-ci-512.png', 'apple-touch-icon-ci.png', 'ci-banner.jpg', 'derechos-humanos.html', 'jspdf.min.js', 'manifest-dh.webmanifest', 'icon-dh-192.png', 'icon-dh-512.png', 'apple-touch-icon-dh.png', 'dh-banner.jpg', 'a11y.js', 'app-clima.vtt', 'neuro-pa.vtt', 'neuro-alertas.vtt', 'index.html', 'clima.html', 'primeros-auxilios.html', 'pa-tools.js', 'manifest-pa.webmanifest', 'icon-pa-192.png', 'icon-pa-512.png', 'apple-touch-icon-pa.png', 'cuentos.html', 'juegos.html', 'clima-banner.jpg', 'manifest.webmanifest', 'manifest-clima.webmanifest', 'icon-clima-192.png', 'icon-clima-512.png', 'icon-192.png', 'icon-512.png', 'alertas.html', 'manifest-alertas.webmanifest', 'icon-al-192.png', 'icon-al-512.png', 'apple-touch-icon-al.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='iad-al').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||/\.mp4$/i.test(u.pathname)||r.headers.has('range'))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});

// ---- Alertas: guardar ubicación y avisos ya vistos, y revisión periódica en segundo plano (Chrome Android, si el sistema lo permite) ----
const AI='https://ia-desahogo-ia.onrender.com';
async function alGet(){try{const c=await caches.open('iad-al');const r=await c.match('/_al-state');return r?await r.json():null}catch(e){return null}}
async function alSet(o){try{const c=await caches.open('iad-al');await c.put('/_al-state',new Response(JSON.stringify(o)))}catch(e){}}
self.addEventListener('message',e=>{const d=e.data;if(d&&d.t==='al-state'&&d.loc)e.waitUntil(alSet({loc:d.loc,seen:d.seen||[]}))});
async function alCheck(){
  const st=await alGet();if(!st||!st.loc)return;
  const r=await fetch(AI+'/alerts?lat='+st.loc.lat.toFixed(4)+'&lon='+st.loc.lon.toFixed(4));if(!r.ok)return;
  const j=await r.json();const fresh=(j.near||[]).filter(a=>a.level!=='info'&&!(st.seen||[]).includes(a.id));
  if(!fresh.length)return;
  const a=fresh[0];
  await self.registration.showNotification('Neuro Cian · Alerta',{body:(a.level==='red'?'ALERTA ROJA: ':'ALERTA NARANJA: ')+a.title,tag:'al-'+a.id,icon:'icon-al-192.png',vibrate:[300,150,300],data:{url:'alertas.html'}});
  await alSet({loc:st.loc,seen:fresh.map(x=>x.id).concat(st.seen||[]).slice(0,60)});
}
self.addEventListener('periodicsync',e=>{if(e.tag==='alertas')e.waitUntil(alCheck())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'alertas.html';e.waitUntil(clients.matchAll({type:'window'}).then(cs=>{for(const c of cs){if(c.url.includes('alertas.html')&&'focus' in c)return c.focus()}return clients.openWindow(u)}))});
