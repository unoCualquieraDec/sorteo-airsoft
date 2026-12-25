// Guarda la web en el dispositivo para que funcione sin cobertura.
// Abre siempre la copia guardada y la actualiza por detras si hay conexion.
const C='sorteo-airsoft';
const F=['./','manifest.webmanifest','saira-400.woff2','saira-600.woff2','saira-700.woff2','stencil.woff2','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const key=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(key);
  const net=fetch(r).then(x=>{if(x.ok&&!x.redirected)return c.put(key,x.clone()).then(()=>x);return x});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net;
 }));
});
