/* Full Pantry service worker — cache-first so the whole app works offline
   after the first visit, including in the store with no signal. */
const CACHE = "fullpantry-v10";
const PRECACHE = [
  "./",
  "index.html",
  "app.js",
  "styles.css",
  "manifest.webmanifest",
  "assets/brand/app-icon.svg",
  "assets/brand/app-icon-640.png",
  "assets/brand/lockup.svg",
  "assets/brand/lockup-dark.svg",
  "assets/brand/mark-color.svg",
  "assets/brand/mark-onecolor.svg",
  "data/il-apl.json",
  "data/browse-il.json",
  "data/browse-in.json",
  "data/browse-wi.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        // Runtime-cache fonts and anything else same-origin we fetched.
        const url = new URL(req.url);
        if (res.ok && (url.origin === self.location.origin ||
                       url.hostname.endsWith("fonts.googleapis.com") ||
                       url.hostname.endsWith("fonts.gstatic.com"))) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
