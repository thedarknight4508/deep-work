// Önce internetten al (her seferinde güncelini kontrol et), olmazsa telefondaki kopyayı kullan.
const C="deepwork-3",F=["./","index.html","program.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=r.url;
  if(r.method!=="GET")return;
  const own=u.startsWith(self.registration.scope),fb=u.startsWith("https://www.gstatic.com/firebasejs/");
  if(!own&&!fb)return;
  e.respondWith(fetch(r,own?{cache:"no-cache"}:undefined).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
});

/* bildirim düğmeleri: Duraklat / Devam. Komut IndexedDB'ye yazılır, uygulama açılınca (ya da açıksa hemen) uygulanır. */
function put(v){return new Promise(res=>{const q=indexedDB.open("dw-n",1);q.onupgradeneeded=()=>q.result.createObjectStore("c",{autoIncrement:true});q.onerror=()=>res();
  q.onsuccess=()=>{const db=q.result,t=db.transaction("c","readwrite");t.objectStore("c").add(v);t.oncomplete=()=>{db.close();res()};t.onerror=()=>res()}})}
const hm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
self.addEventListener("notificationclick",e=>{
  const n=e.notification,d=n.data||{},a=e.action,at=Date.now();
  e.waitUntil((async()=>{
    const base={tag:"dw-timer",renotify:false,silent:true,requireInteraction:true,icon:"icon-192.png",badge:"icon-192.png",data:{s:d.s}};
    if(a==="pause"){
      await put({a:"pause",at});
      await self.registration.showNotification(d.s,{...base,timestamp:at,body:"Duraklatıldı · "+hm(at),actions:[{action:"resume",title:"▶ Devam"}]});
    }else if(a==="resume"){
      await put({a:"resume",s:d.s,at});
      await self.registration.showNotification(d.s,{...base,timestamp:at,body:"Çalışıyor · "+hm(at)+"'den beri",actions:[{action:"pause",title:"⏸ Duraklat"}]});
    }else{
      n.close();
      const cl=await clients.matchAll({type:"window",includeUncontrolled:true});
      if(cl[0])await cl[0].focus();else await clients.openWindow("./");
      return;
    }
    const cl=await clients.matchAll({type:"window",includeUncontrolled:true});
    cl.forEach(c=>c.postMessage({dw:"cmd"}));
  })());
});
