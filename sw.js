// Offline-Cache. Bei Änderungen an App-Dateien V hochzählen.
const V="kendo-v10";
const FILES=["./","index.html","app.js","anim3d.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Netz zuerst (damit Updates sofort ankommen), Cache als Rückfall ohne Netz. Schriften von Google landen auch im Cache.
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));
});
