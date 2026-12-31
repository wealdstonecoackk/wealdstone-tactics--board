/* Fresh copy when there is signal, saved copy when there isn't (or it is crawling). */
const CACHE="wealdstone-coach-os-v52";
const ASSETS=["./","./index.html","./manifest.json","./icon.svg","./icon-180.png","./icon-192.png","./icon-512.png","./pro-upgrade.js","./ai-decision.js","./smart-upgrade.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||!e.request.url.startsWith("http"))return;
 const saved=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("./index.html"):undefined));
 const live=fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r});
 e.waitUntil(live.catch(()=>{}));
 e.respondWith(new Promise((done,fail)=>{
  const slow=setTimeout(()=>saved().then(r=>{if(r)done(r)}),3000);
  live.then(r=>{clearTimeout(slow);done(r)}).catch(()=>{clearTimeout(slow);saved().then(r=>r?done(r):fail(new Error("offline")))});
 }));
});
