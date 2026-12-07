// Önce internetten al (her seferinde güncelini kontrol et), olmazsa telefondaki kopyayı kullan.
const C="deepwork-2",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=r.url;
  if(r.method!=="GET")return;
  const own=u.startsWith(self.registration.scope),fb=u.startsWith("https://www.gstatic.com/firebasejs/");
  if(!own&&!fb)return;
  e.respondWith(fetch(r,own?{cache:"no-cache"}:undefined).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
});
