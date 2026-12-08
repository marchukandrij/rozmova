// Offline cache: everything is stored on first visit, then served from cache.
// Bump VERSION after changing any file so phones pick up the update.
const VERSION = "v2";
const IDS = ["c01","c02","c03","c04","c05","c06","c07","c08","c09","c10","c12","c13","c14","c15","c16",
  "c17","c18","c19","c20","c21","c22","h03","h06","h07","h11","h14","door","end"];
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png",
  "icons/icon-512.png", ...IDS.map(id => `img/${id}.jpg`)];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
