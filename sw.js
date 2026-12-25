const CACHE_NAME = "mufradati-pwa-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./audio/daily.json",
  "./audio/conversation.json",
  "./audio/home.json",
  "./audio/work.json",
  "./audio/travel.json",
  "./audio/health.json",
  "./audio/tech.json",
  "./audio/expressive.json",
  "./images/daily.webp",
  "./images/conversation.webp",
  "./images/home.webp",
  "./images/work.webp",
  "./images/travel.webp",
  "./images/health.webp",
  "./images/tech.webp",
  "./images/expressive.webp",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
