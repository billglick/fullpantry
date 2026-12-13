/* Covered Cart service worker — the app shell (HTML/JS/CSS) is network-first
   so fixes reach phones on the next open whenever there is signal; data
   packs and assets are stale-while-revalidate. Everything still works
   fully offline after the first visit, including in the store. */
const CACHE = "fullpantry-v0.1.26";
const PRECACHE = [
  "./",
  "index.html",
  "app.js",
  "styles.css",
  "manifest.webmanifest",
  "assets/brand/app-icon.svg",
  "assets/brand/app-icon-640.png",
  "assets/brand/icon-192.png",
  "assets/brand/icon-512.png",
  "assets/brand/icon-maskable-192.png",
  "assets/brand/icon-maskable-512.png",
  "assets/brand/apple-touch-icon.png",
  "assets/brand/lockup.svg",
  "assets/brand/lockup-dark.svg",
  "assets/brand/mark-color.svg",
  "assets/brand/mark-onecolor.svg",
  "data/il-apl.json",
  "data/states.json",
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
  const url = new URL(req.url);
  const isShell = url.origin === self.location.origin &&
    (url.pathname.endsWith("/") || url.pathname.endsWith("/index.html") ||
     url.pathname.endsWith("/app.js") || url.pathname.endsWith("/styles.css") ||
     url.pathname.endsWith("/manifest.webmanifest"));
  if (isShell) {
    /* Network-first for the app shell: whenever there is any signal, the
       fresh code wins; the cache is only the offline fallback. The old
       cache-first rule for these files is what kept delivering stale code
       to phones long after fixes were live (Bill, 2026-12-12). */
    event.respondWith(
      fetch(req, { cache: "no-cache" }).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }
  /* Everything else (data packs, brand assets, fonts): serve the cache
     instantly and refresh it in the background for next time. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const refresh = fetch(req).then((res) => {
        if (res.ok && (url.origin === self.location.origin ||
                       url.hostname.endsWith("fonts.googleapis.com") ||
                       url.hostname.endsWith("fonts.gstatic.com"))) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || refresh;
    })
  );
});
