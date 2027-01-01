const name='signals-v4'
const files=['./','index.html','style.css?v=4','app.js?v=4','drill.js','figures.js?v=4','cards.js?v=4','icon.svg']
self.addEventListener('install',e=>e.waitUntil(caches.open(name)
 .then(c=>c.addAll(files.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))
 .then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('signals-v1'),caches.delete('signals-v2'),caches.delete('signals-v3')])))
self.addEventListener('fetch',e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!=='GET')return
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
})
