const CACHE='maison-preview-v12-20261221';
const scope=new URL(self.registration.scope);
const ASSETS=['./','./index.html','./manifest.webmanifest','./materials.css','./design3d.js','../icon-192.png','../icon-512.png'];
const URLS=ASSETS.map(path=>new URL(path,scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('maison-preview-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==scope.origin||(!url.pathname.startsWith(scope.pathname)&&!URLS.includes(url.href)))return;
  e.respondWith(fetch(e.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});}
    return response;
  }).catch(async()=>{
    const c=await caches.open(CACHE);
    return (await c.match(e.request))||(e.request.mode==='navigate'&&await c.match(new URL('./index.html',scope).href))||Response.error();
  }));
});
