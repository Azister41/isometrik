/* Service worker sederhana: cache three.js (CDN) dan file GLB agar kunjungan kedua cepat/offline.
   Naikkan V setiap kali kamu mengganti file GLB atau index.html agar cache lama dibuang. */
const V='iso3d-v1',CDN=/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)$/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
const put=(c,n)=>{if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n};
if(CDN.test(u.host))e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>h||fetch(r).then(n=>put(c,n)))));
else if(u.origin===location.origin&&/\.glb$/.test(u.pathname))e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{const f=fetch(r).then(n=>put(c,n)).catch(()=>h);return h||f})));
else if(u.origin===location.origin)e.respondWith(fetch(r).then(n=>{caches.open(V).then(c=>put(c,n));return n}).catch(()=>caches.match(r)))});
