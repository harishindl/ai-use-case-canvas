/* AI Use Case Canvas – offline support (service worker) · MIT License */
const CACHE='ai-use-case-canvas-v1.2.0';
const SHELL=["./", "index.html", "css/styles.css", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "js/scoring.js", "js/app.js", "js/library.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
