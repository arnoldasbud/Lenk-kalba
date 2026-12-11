// Lenkų kalba – offline talpykla.
// Su internetu imam naujausią failą (ir atnaujinam talpyklą), be interneto arba kai tinklas neatsako per kelias sekundes – iš talpyklos.
const V='1.14.0'; // ta pati versija kaip index.html: data-*.js prašomi su ?v=, kad kodas ir turinys visada būtų tos pačios laidos
const CACHE='lenku-v17';
const FILES=['./','./index.html','./data-pl.js?v='+V,'./data-ar.js?v='+V,'./manifest.webmanifest','./icon.svg'];
const WAIT=4000; // kiek laukiam tinklo, kol rodom kopiją
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lenku-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.pathname.endsWith('version.json'))return;           // versiją visada tikrinam tinkle
  const sameOrigin=u.origin===location.origin, font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!sameOrigin&&!font)return;
  if(sameOrigin&&/[?&]v=/.test(u.search)){ // failas su versija nesikeičia: pirma talpykla, tada tinklas
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n&&n.ok){const cp=n.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,cp)))}return n})));return}
  const cached=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(sameOrigin&&e.request.mode==='navigate'?caches.match('./index.html'):undefined)); // puslapio kopija – tik naršymo užklausoms, ne scenarijams
  const net=fetch(e.request);
  e.waitUntil(net.then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();return caches.open(CACHE).then(c=>c.put(e.request,cp))}}).catch(()=>{}));
  // Lėtas ryšys: po WAIT ms rodom kopiją, jei ji yra; tinklo atsakymas vis tiek atnaujina talpyklą kitam kartui
  const slow=new Promise(res=>setTimeout(res,WAIT)).then(cached).then(r=>r||net);
  e.respondWith(Promise.race([net.catch(()=>cached().then(r=>r||Response.error())),slow]));
});
