/* Covered Cart service worker — the app shell (HTML/JS/CSS) is network-first
   so fixes reach phones on the next open whenever there is signal; data
   packs and assets are stale-while-revalidate. Everything still works
   fully offline after the first visit, including in the store.
   Two caches with separate lifetimes (v0.1.73): the shell cache is
   version-keyed and replaced on every app update; the data cache is keyed
   by the data manifest's tag, so a shopper's cached packs survive app
   updates and are only replaced when the dataset itself changes. */
/* Stage identity, mirroring app.js: this worker is served from /, /test/
   or /dev/ on one origin, and the stage comes from the script's own path,
   so each stage keeps its own offline cache and a promotion can never
   mislabel it. Production keeps the plain cache name. */
const STAGE = (() => {
  const seg = self.location.pathname.split("/").filter(Boolean)[0] || "";
  return seg === "dev" || seg === "test" ? seg : "";
})();
/* App shell cache — version-keyed; the promotion rule keeps this string in
   step with APP_VERSION in app.js and version.json. */
const CACHE = "coveredcart-v0.1.79" + (STAGE ? "-" + STAGE : "");
/* Data cache — keyed by the data manifest's tag; falls back to the
   stable name when no tag cache exists yet. Survives app version bumps;
   replaced only when the dataset tag changes. The name is resolved
   lazily by dataCacheName() below, NOT only at install: a service
   worker restarts with a fresh global scope, so a name learned in the
   install handler is forgotten on restart while the packs warmed under
   it remain — the fetch path must be able to rediscover it (v0.1.78). */
const DATA_CACHE_STABLE = "coveredcart-data" + (STAGE ? "-" + STAGE : "");
let dataCachePromise = null;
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
   origin at /data/ (Bill, 2026-12-14). Only the bootstrap files are
   precached here; state packs are warmed up by the app when a state is
   selected (app.js warmStatePacks), with names validated against the data
   manifest — so a renamed pack can never strand a hardcoded list again
   (the v0.1.70 incident). These adds are best-effort: a data-site hiccup
   during install must never block the app shell from installing — the app
   also keeps an in-repo data/ copy as its fallback. */
const DATA_BASE = "https://coveredcart.com/data/";
const DATA_CORE = ["manifest.json", "states.json", "stores.json"].map((f) => DATA_BASE + f);

/* Is this cache key one of this stage's data caches (the stable name or
   a tag-keyed one)? */
function isDataCache(k) {
  if (!ownCache(k)) return false;
  const base = STAGE ? k.slice(0, k.length - STAGE.length - 1) : k;
  return base === "coveredcart-data" || base.startsWith("coveredcart-data-");
}

/* Resolve the data cache name, memoized for this worker's lifetime.
   Online, the manifest's current tag wins, so a new dataset gets a
   fresh cache and any other data cache is stale and removed. When the
   tag cannot be resolved (offline, or the data site stalls), fall back
   to a data cache that already exists on the device — after a worker
   restart that is where the packs warmed before the restart live
   (caches.keys() returns names in creation order, so the last match is
   the most recent install's cache) — and only then to the stable
   name. */
function dataCacheName() {
  if (!dataCachePromise) {
    dataCachePromise = (async () => {
      let tag = null;
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 4000);
        try {
          const res = await fetch(DATA_BASE + "manifest.json", { cache: "no-cache", signal: ctrl.signal });
          if (res.ok) {
            const m = await res.json();
            if (m && typeof m.tag === "string" && m.tag) tag = m.tag;
          }
        } finally {
          clearTimeout(timer);
        }
      } catch (e) { /* offline or data site down — discover instead */ }
      const keys = await caches.keys();
      if (tag) {
        const name = "coveredcart-data-" + tag + (STAGE ? "-" + STAGE : "");
        /* The dataset identity is known: any other data cache is stale. */
        await Promise.all(keys.filter((k) => isDataCache(k) && k !== name)
                              .map((k) => caches.delete(k)));
        return name;
      }
      const existing = keys.filter(isDataCache);
      return existing.length ? existing[existing.length - 1] : DATA_CACHE_STABLE;
    })().catch(() => DATA_CACHE_STABLE);
  }
  return dataCachePromise;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      /* Shell first — it is the critical path. */
      const cache = await caches.open(CACHE);
      await cache.addAll(PRECACHE);
      /* Then warm the data bootstrap files into the tag-keyed data
         cache (best-effort: a data-site hiccup must never block the
         shell install). dataCacheName() also memoizes the resolved
         name for this worker's lifetime; after a restart the fetch
         path re-resolves it instead of forgetting it. */
      const dc = await caches.open(await dataCacheName());
      await Promise.all(DATA_CORE.map((u) => dc.add(u).catch(() => {})));
      self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const dataName = await dataCacheName();
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => ownCache(k) && k !== CACHE && k !== dataName)
            .map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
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
        /* An origin error page must not masquerade as the app: throw so
           the offline cache answers instead (v0.1.75, adjudicated G7). */
        if (!res.ok) throw new Error("shell " + res.status);
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || Response.error()))
    );
    return;
  }
  /* Data packs get stale-while-revalidate from the tag-keyed data cache,
     so they survive app updates. This covers both the remote site
     (coveredcart.com/data/*) and the in-repo fallback — on a stage path the
     fallback resolves to /dev/data/... or /test/data/..., so the check is
     on the path segment, not a "/data/" prefix. */
  const isData = url.origin === self.location.origin && url.pathname.split("/").includes("data");
  if (isData) {
    event.respondWith(
      dataCacheName().then((name) => caches.open(name)).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((hit) => {
          const refresh = fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              cache.put(req, copy);
            }
            return res;
          }).catch(() => hit);
          return hit || refresh;
        })
      )
    );
    return;
  }
  /* Everything else (brand assets, fonts): serve the cache instantly and
     refresh it in the background for next time. */
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((hit) => {
        const refresh = fetch(req).then((res) => {
          if (res.ok && (url.origin === self.location.origin ||
                         url.hostname.endsWith("fonts.googleapis.com") ||
                         url.hostname.endsWith("fonts.gstatic.com"))) {
            const copy = res.clone();
            cache.put(req, copy);
          }
          return res;
        }).catch(() => hit);
        return hit || refresh;
      })
    )
  );
});
