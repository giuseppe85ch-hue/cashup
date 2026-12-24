const CACHE_NAME = "cashup-v9";
const OFFLINE_URL = "/";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([OFFLINE_URL, "/globalization.js", "/games/", "/games/arcade.js", "/games/extra-arcade.js", "/games/arcade-expansion.js", "/games/catalog-browser.js", "/games/favorites.js", "/games/merge-2048-engine.js", "/games/merge-2048.js", "/games/cloud-progress.js", "/engagement.js"]))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key.startsWith("cashup-") && key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((response) => response || caches.match(OFFLINE_URL))
    )
  );
});
