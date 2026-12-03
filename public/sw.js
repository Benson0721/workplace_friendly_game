const CACHE_PREFIX = "friendly-workplace-quiz-";
const CACHE_NAME = `${CACHE_PREFIX}__BUILD_ID__`;
const APP_SHELL = [
  "./", "./index.html", "./manifest.webmanifest", "./app-icon.svg",
  "./app-icon-192.png", "./app-icon-512.png", "./assets/app.js", "./assets/app.css",
  "./sounds/countdown.mp3", "./sounds/correct.mp3", "./sounds/wrong.mp3", "./sounds/game_win.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(CACHE_NAME).then(async (cache) => {
    // These bundled files are identical for every origin header; module requests
    // can otherwise miss entries pre-cached without an Origin header.
    const cached = await cache.match(event.request, { ignoreVary: true });
    if (cached) return cached;
    return fetch(event.request);
  }));
});
