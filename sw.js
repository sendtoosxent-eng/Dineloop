const CACHE = "dineloop-v17";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css?v=18",
  "./css/tokens.css",
  "./css/fonts.css",
  "./js/data.js?v=9",
  "./js/ui.js?v=6",
  "./js/owner.js?v=5",
  "./js/guest.js?v=15",
  "./js/app.js?v=16",
  "./vendor/qrcode.js?v=5",
  "./assets/dineloop-icon.svg",
  "./assets/menu/ember-chicken.jpg",
  "./assets/menu/lake-victoria-fish.jpg",
  "./assets/menu/market-vegetables.jpg",
  "./assets/menu/passion-fruit-cheesecake.jpg",
  "./assets/menu/hibiscus-cooler.jpg",
  "./assets/menu/ginger-spritz.jpg",
  "./assets/menu/short-rib.jpg",
  "./assets/menu/ember-chicken-user.jpg",
  "./assets/menu/lake-victoria-fish-user.jpg",
  "./assets/menu/market-vegetables-user.jpg",
  "./assets/menu/passion-fruit-cheesecake-user.jpg",
  "./assets/menu/hibiscus-cooler-user.jpg",
  "./assets/menu/ginger-spritz-user.jpg",
  "./assets/menu/short-rib-user.jpg",
  "./assets/carousel/restaurant.jpg",
  "./assets/carousel/dish.jpg",
  "./assets/carousel/offer.jpg",
  "./assets/carousel/welcome-banner.jpg",
  "./assets/carousel/welcome-promo-1.jpg",
  "./assets/carousel/welcome-promo-2.jpg",
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() =>
        caches
          .match(event.request)
          .then((cached) => cached || caches.match("./index.html")),
      ),
  );
});
