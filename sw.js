const C='trip-v1';
const PRE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
'img/ambrai.jpg','img/bagore.jpg','img/bluecity.jpg','img/city_palace.jpg','img/clocktower.jpg','img/fatehsagar.jpg','img/gangaur.jpg','img/jagmandir.jpg','img/jaswant.jpg','img/mehrangarh.jpg','img/pichola.jpg','img/saheliyon.jpg','img/sajjangarh.jpg','img/stay_raahi1.jpg','img/stay_raahi2.jpg','img/stay_zostel1.jpg','img/stay_zostel2.jpg','img/toorji.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(new Request(u,{mode:u.startsWith('http')?'cors':'same-origin'})).catch(()=>{}))))); self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))); self.clients.claim();});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
    // network first, so updates show up; cached copy when offline
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));
    return;
  }
  // everything else (images, Leaflet, fonts, map tiles): cache first, save what we fetch
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{ if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));} return res;})));
});
