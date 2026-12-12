// PEMF uygulamalari (CW-FT-50, CW-FT-180, Coil200) - cevrimdisi onbellek. Surum degisince CACHE adini artirin.
const CACHE = "pemf-uygulamalar-v1";
const FILES = [
  "./index.html",
  "./torus_kolye.html", "./manifest.webmanifest",
  "./cwft180.html", "./cwft180.webmanifest",
  "./spft180.html", "./spft180.webmanifest",
  "./superpozisyon_doz.html",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png",
  "./icons/cwft180/icon-192.png", "./icons/cwft180/icon-512.png", "./icons/cwft180/apple-touch-icon.png",
  "./icons/spft180/icon-192.png", "./icons/spft180/icon-512.png", "./icons/spft180/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// once ag (guncel surum), ag yoksa onbellek
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
