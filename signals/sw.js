const name='signals-v3'
const files=['./','index.html','style.css?v=3','app.js?v=3','drill.js','figures.js?v=3','cards.js?v=3','icon.svg']
self.addEventListener('install',e=>e.waitUntil(caches.open(name)
 .then(c=>c.addAll(files.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))
 .then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('signals-v1'),caches.delete('signals-v2')])))
self.addEventListener('fetch',e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!=='GET')return
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
})
