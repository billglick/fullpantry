/* Covered Cart service worker — the app shell (HTML/JS/CSS) is network-first
   so fixes reach phones on the next open whenever there is signal; data
   packs and assets are stale-while-revalidate. Everything still works
   fully offline after the first visit, including in the store. */
/* Stage identity, mirroring app.js: this worker is served from /, /test/
   or /dev/ on one origin, and the stage comes from the script's own path,
   so each stage keeps its own offline cache and a promotion can never
   mislabel it. Production keeps the plain cache name. */
const STAGE = (() => {
  const seg = self.location.pathname.split("/").filter(Boolean)[0] || "";
  return seg === "dev" || seg === "test" ? seg : "";
})();
const CACHE = "coveredcart-v0.1.70" + (STAGE ? "-" + STAGE : "");
function ownCache(k) {
  if (!k.startsWith("coveredcart-") && !k.startsWith("fullpantry-")) return false; /* legacy prefix included so pre-rename caches still get cleaned up */
  return STAGE ? k.endsWith("-" + STAGE) : !/-(dev|test)$/.test(k);
}
const PRECACHE = [
  "./",
  "index.html",
  "gate.js",
  "version.json",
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
  "assets/brand/mark-dark.svg",
  "assets/brand/mark-onecolor.svg"
];
/* Data packs live in the CoveredCart/data repo, served from the same
   origin at /data/ (Bill, 2026-12-14). The small packs are precached from
   there so a first visit works offline in the store. These adds are
   best-effort: a data-site hiccup during install must never block the
   app shell from installing — the app also keeps an in-repo data/ copy
   as its fallback. */
const DATA_BASE = "https://coveredcart.com/data/";
const DATA_PRECACHE = [
  "manifest.json",
  "states.json",
  "stores.json",
  "apl-il.json",
  "browse-il.json",
  "browse-in.json",
  "browse-wi.json"
].map((f) => DATA_BASE + f);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE)
        .then(() => Promise.all(DATA_PRECACHE.map((u) => cache.add(u).catch(() => {})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && ownCache(k)).map((k) => caches.delete(k))))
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
     url.pathname.endsWith("/version.json") ||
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
  /* Data packs from the data site (coveredcart.com/data/*) get the same
     treatment as everything below: serve the cache instantly and refresh
     it in the background for next time. They are same-origin, so the
     generic rule already covers them; the branch is spelled out so the
     data path is never accidentally caught by the shell rule above. */
  const isData = url.origin === self.location.origin && url.pathname.startsWith("/data/");
  if (isData) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => {
        const refresh = fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || refresh;
      })
    );
    return;
  }
  /* Everything else (in-repo fallback packs, brand assets, fonts): serve
     the cache instantly and refresh it in the background for next time. */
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
