// Offline-Cache. Bei Änderungen an App-Dateien V hochzählen.
const V="kendo-v14";
const FILES=["./","index.html","app.js","anim3d.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/icon.svg",
 ...Array.from({length:10},(_,i)=>[`audio/count-${i+1}-kurz.mp3`,`audio/count-${i+1}-lang.mp3`]).flat()];
// GitHub Pages erlaubt Browsern 10 Minuten Zwischenspeicher (max-age=600). Deshalb eigene Dateien immer
// beim Server nachfragen ("reload" beim Installieren, "no-cache" beim Laden). Unverändert kommt nur eine kurze 304-Antwort.
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Netz zuerst (damit Updates sofort ankommen), Cache als Rückfall ohne Netz. Schriften von Google landen auch im Cache.
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith(fetch(own?new Request(e.request.url,{cache:"no-cache",credentials:"same-origin"}):e.request).then(r=>{
    if(r.ok||r.type==="opaque"){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));
});
