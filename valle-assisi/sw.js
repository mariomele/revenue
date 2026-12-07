// versione dc3ec3b574: cambia a ogni pubblicazione, così l'app scarica la pagina nuova
const K='valle-assisi-dc3ec3b574',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 // pagina: prima la rete (aggiornamenti subito), senza rete la copia salvata; font e icone: prima la copia salvata
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(K).then(c=>c.put('./',y));return x}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(K).then(c=>c.put(r,y))}return x})))});
