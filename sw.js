const CACHE='dineloop-v5';
const CORE=['./','./index.html','./manifest.webmanifest','./css/app.css?v=13','./css/tokens.css','./css/fonts.css','./js/data.js?v=5','./js/ui.js?v=5','./js/owner.js?v=5','./js/guest.js?v=9','./js/app.js?v=10','./vendor/qrcode.js?v=5','./assets/dineloop-icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./index.html'))))});
