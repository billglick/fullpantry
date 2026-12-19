#!/usr/bin/env node
/* Covered Cart — CI static gates.
   Zero dependencies; runs anywhere Node 20+ runs:  node tests/gates.mjs
   These gates mirror the standing rules in the promotion process
   (project/process/covered-cart-promotion-process.md): version consistency,
   ES coverage, and the structural checks that must hold before anything is
   promoted. Run them before committing (Meta Muse) and in CI (.github/workflows/ci.yml).
   Exit code: 0 if every gate is green, 1 if any gate is red. */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(ROOT);

const results = [];
function gate(name, fn) {
  try {
    const detail = fn();
    results.push([name, true, detail || ""]);
  } catch (e) {
    results.push([name, false, e && e.message ? e.message : String(e)]);
  }
}
function assert(ok, msg) { if (!ok) throw new Error(msg); }
function readJson(rel) { return JSON.parse(readFileSync(rel, "utf8")); }
function exists(rel) { return existsSync(path.join(ROOT, rel)); }

/* PNG dimensions from the IHDR header (no image library needed). */
function pngSize(file) {
  const fd = readFileSync(file);
  if (fd.length < 24 || fd.readUInt32BE(0) !== 0x89504e47) return null;
  return { w: fd.readUInt32BE(16), h: fd.readUInt32BE(20) };
}

const appJs = readFileSync("app.js", "utf8");
const swJs = readFileSync("sw.js", "utf8");
const version = readJson("version.json").version;

/* 1. JS syntax — the browser scripts must parse (app.js, sw.js, gate.js
      and the vendored qrcode.js the desktop share strip loads). */
gate("js-syntax", () => {
  const files = ["app.js", "sw.js", "gate.js", "qrcode.js"];
  for (const f of files) execFileSync("node", ["--check", f], { stdio: "pipe" });
  return `${files.length} files parse`;
});

/* 1b. Old-browser parse safety — no regex lookbehind or named-group
       literals in the shipped JS. Lookbehind requires Safari 16.4+; an
       unsupported literal is an early SyntaxError that stops the whole
       file from parsing (the v0.1.74-era G1 incident class). */
gate("no-lookbehind-regex", () => {
  for (const f of ["app.js", "sw.js", "gate.js", "qrcode.js"]) {
    assert(!readFileSync(f, "utf8").includes("(?<"), `${f}: lookbehind/named-group regex literal — Safari < 16.4 won't parse it`);
  }
  return "clean";
});

/* 1c. UI string parity — the EN and ES tables in STR must carry exactly
       the same keys (the standing "ES COVERAGE complete" promotion rule,
       applied to interface strings; data-pack coverage is es-coverage). */
gate("str-parity", () => {
  const enStart = appJs.indexOf("  en: {");
  const esStart = appJs.indexOf("  es: {");
  assert(enStart > -1 && esStart > enStart, "STR language blocks not found");
  const esEnd = appJs.indexOf("\n};", esStart);
  const enBlock = appJs.slice(enStart, esStart);
  const esBlock = appJs.slice(esStart, esEnd > -1 ? esEnd : appJs.length);
  const keys = (block) => new Set([...block.matchAll(/^\s{4}([A-Za-z][A-Za-z0-9]*):/gm)].map((m) => m[1]));
  const en = keys(enBlock);
  const es = keys(esBlock);
  const enOnly = [...en].filter((k) => !es.has(k));
  const esOnly = [...es].filter((k) => !en.has(k));
  assert(enOnly.length === 0 && esOnly.length === 0,
    `STR parity broken — EN-only: [${enOnly.join(", ")}], ES-only: [${esOnly.join(", ")}]`);
  return `${en.size} keys, identical in both tables`;
});

/* 2. JSON validity — every data pack plus the manifest and version file. */
gate("json-validity", () => {
  let n = 0;
  for (const f of readdirSync("data")) {
    if (f.endsWith(".json")) { readJson(path.join("data", f)); n++; }
  }
  readJson("manifest.webmanifest"); n++;
  readJson("version.json"); n++;
  return `${n} JSON files parse`;
});

/* 3. sitemap.xml structure — the file is tiny and fixed-shape; validate
      structure without an XML library (no dependencies). */
gate("sitemap-structure", () => {
  const xml = readFileSync("sitemap.xml", "utf8");
  assert(xml.includes("<urlset"), "missing <urlset>");
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  assert(locs.length > 0, "no <loc> entries");
  for (const u of locs) assert(u.startsWith("https://coveredcart.com"), `non-canonical loc: ${u}`);
  const mods = [...xml.matchAll(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/g)].map((m) => m[1]);
  for (const d of mods) assert(/^\d{4}-\d{2}-\d{2}$/.test(d), `bad lastmod date: ${d}`);
  return `${locs.length} locs, ${mods.length} lastmods`;
});

/* 4. robots.txt — present and meaningful. */
gate("robots-txt", () => {
  const t = readFileSync("robots.txt", "utf8");
  assert(t.trim().length > 0, "empty");
  assert(/User-agent/i.test(t), "no User-agent line");
  assert(/Sitemap/i.test(t) || /Allow/i.test(t), "no Sitemap/Allow directive");
  return "ok";
});

/* 5. Service worker precache integrity — every relative precache entry must
      exist on disk (a missing entry fails the whole install), and data
      precache entries must be .json files under the data base. */
gate("sw-precache", () => {
  const m = swJs.match(/const PRECACHE = \[([\s\S]*?)\];/);
  assert(m, "PRECACHE array not found");
  const entries = [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  assert(entries.length > 0, "empty PRECACHE");
  const missing = entries.filter((p) => p !== "./" && !exists(p));
  assert(missing.length === 0, `precache entries missing on disk: ${missing.join(", ")}`);
  const dm = swJs.match(/const DATA_CORE = \[([\s\S]*?)\]\.map/);
  assert(dm, "DATA_CORE not found");
  const dataEntries = [...dm[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  const badData = dataEntries.filter((f) => !f.endsWith(".json"));
  assert(badData.length === 0, `DATA_CORE entries not .json: ${badData.join(", ")}`);
  return `${entries.length} shell entries exist; ${dataEntries.length} core data entries`;
});

/* 5b. SW data-cache resolution — the data cache name must be resolvable
       in the FETCH path, not only in the install handler. A service
       worker restarts with a fresh global scope, so a name learned only
       at install reverts to the stable name on every restart and the
       packs warmed under the tag name become invisible offline (the
       v0.1.78 fix). Require a caches.keys()-based discovery function
       that the fetch handler actually awaits. */
gate("sw-data-cache-resolution", () => {
  assert(!swJs.includes("let DATA_CACHE"), "sw.js keeps the data cache name in an install-time-only mutable (let DATA_CACHE) — it is forgotten on worker restart");
  const resolverIdx = swJs.indexOf("function dataCacheName(");
  assert(resolverIdx > -1, "no dataCacheName() resolver in sw.js");
  const fetchIdx = swJs.indexOf('addEventListener("fetch"');
  assert(fetchIdx > -1, "fetch handler not found in sw.js");
  assert(resolverIdx < fetchIdx, "dataCacheName() must be defined ahead of the fetch handler");
  assert(swJs.slice(resolverIdx, fetchIdx).includes("caches.keys()"),
    "dataCacheName() does not discover existing caches via caches.keys()");
  assert(swJs.slice(fetchIdx).includes("dataCacheName()"),
    "fetch handler never resolves the data cache name");
  return "fetch path resolves the data cache via caches.keys() discovery";
});

/* 5c. SW mid-refresh safety (v0.1.79) — a dataset refresh must never
       strand a shopper who loses signal halfway:
       (a) NO EARLY DELETE: resolving the new tag's cache name must not
           delete the previous edition. Deletion lives only in
           cleanupStaleDataCaches, gated on the new edition's core
           (DATA_CORE) demonstrably being cached, and the activate
           sweep must leave data caches alone.
       (b) PREVIOUS-EDITION FALLBACK: on a miss in the current cache
           with the network failing, the data fetch branch must serve
           the previous edition's copy, marked x-cc-prev-edition —
           and app.js warmStatePacks must refuse to count a marked
           response toward the offline-ready notice. */
gate("sw-mid-refresh-safety", () => {
  const resolverIdx = swJs.indexOf("function dataCacheName(");
  const installIdx = swJs.indexOf('addEventListener("install"');
  assert(resolverIdx > -1 && installIdx > resolverIdx, "resolver/install not found in sw.js");
  assert(!swJs.slice(resolverIdx, installIdx).includes("caches.delete"),
    "dataCacheName() deletes caches at resolution time — the previous edition must survive until the new core lands");
  const cleanupIdx = swJs.indexOf("function cleanupStaleDataCaches(");
  assert(cleanupIdx > -1, "no cleanupStaleDataCaches() in sw.js — stale editions would accumulate forever");
  const cleanupBody = swJs.slice(cleanupIdx, resolverIdx);
  assert(cleanupBody.indexOf("dataCorePresent") > -1 &&
         cleanupBody.indexOf("dataCorePresent") < cleanupBody.indexOf("caches.delete"),
    "cleanupStaleDataCaches() must check dataCorePresent() before any caches.delete");
  assert(swJs.includes("function dataCorePresent("), "no dataCorePresent() core check in sw.js");
  const activateIdx = swJs.indexOf('addEventListener("activate"');
  const fetchIdx = swJs.indexOf('addEventListener("fetch"');
  assert(activateIdx > -1 && fetchIdx > activateIdx, "activate/fetch handlers not found in sw.js");
  assert(swJs.slice(activateIdx, fetchIdx).includes("!isDataCache"),
    "activate sweep does not spare data caches — it would delete the previous edition mid-refresh");
  assert(swJs.includes("function prevEditionMatch("), "no prevEditionMatch() previous-edition fallback in sw.js");
  assert(swJs.includes('"x-cc-prev-edition"'), "previous-edition responses are not marked with the x-cc-prev-edition header");
  assert(swJs.slice(fetchIdx).includes("prevEditionMatch"),
    "data fetch branch never falls back to the previous edition");
  const warmIdx = appJs.indexOf("function warmStatePacks(");
  assert(warmIdx > -1, "warmStatePacks() not found in app.js");
  assert(appJs.slice(warmIdx, warmIdx + 2200).includes("x-cc-prev-edition"),
    "warmStatePacks() does not refuse previous-edition responses — the offline-ready notice could claim the new edition before it lands");
  return "no early delete; previous edition serves (marked) until the new core lands";
});

/* 6. Version consistency — the promotion rule: APP_VERSION and the SW cache
      name carry the same version string, and version.json matches both.
      The tests package carries the same version too (Bill, 2026-12-15:
      the repo must not carry a competing number — the scaffold's 1.0.0
      in tests/package.json and its lockfile drifted from the app), so
      every bump updates package.json and both lockfile spots, or CI
      fails here. npm versions carry no leading "v". The README's
      "**App version:**" line is asserted too — the repo's front door
      shows the app version, not a tooling version (Bill, 2026-12-15;
      Node's version is pinned in .nvmrc instead). */
gate("version-consistency", () => {
  const av = appJs.match(/const APP_VERSION = "([^"]+)"/);
  assert(av, "APP_VERSION not found in app.js");
  const cache = swJs.match(/const CACHE = "([^"]+)"/);
  assert(cache, "CACHE not found in sw.js");
  assert(av[1] === version, `APP_VERSION ${av[1]} != version.json ${version}`);
  assert(cache[1] === "coveredcart-" + version, `sw.js CACHE "${cache[1]}" != coveredcart-${version}`);
  const bare = version.replace(/^v/, "");
  const pkg = readJson("tests/package.json");
  assert(pkg.version === bare, `tests/package.json version ${pkg.version} != app version ${bare}`);
  const lock = readJson("tests/package-lock.json");
  assert(lock.version === bare, `tests/package-lock.json version ${lock.version} != app version ${bare}`);
  assert(lock.packages && lock.packages[""] && lock.packages[""].version === bare,
    `tests/package-lock.json packages."" version ${lock.packages && lock.packages[""] && lock.packages[""].version} != app version ${bare}`);
  const readme = readFileSync("README.md", "utf8");
  assert(readme.includes(`**App version:** ${bare}`),
    `README.md does not carry the line "**App version:** ${bare}" — the repo's front door must show the app version`);
  return `${version} everywhere (tests package + README ${bare})`;
});

/* 7. State index integrity — states.json refs, tiers, APL pack coverage,
      no orphan packs, and the app's hardcoded fallback subset. */
gate("states-integrity", () => {
  const states = readJson("data/states.json");
  assert(Array.isArray(states) && states.length > 0, "states.json is not a non-empty array");
  const codes = new Set();
  for (const s of states) {
    assert(/^[A-Z]{2}$/.test(s.code), `bad state code: ${s.code}`);
    assert(!codes.has(s.code), `duplicate state code: ${s.code}`);
    codes.add(s.code);
    assert(s.tier === 1 || s.tier === 2, `${s.code}: tier must be 1 or 2, got ${s.tier}`);
    assert(typeof s.browseFile === "string" && s.browseFile.startsWith("data/browse-"), `${s.code}: bad browseFile ${s.browseFile}`);
    assert(exists(s.browseFile), `${s.code}: browseFile missing: ${s.browseFile}`);
    assert(s.browseFile === `data/browse-${s.code.toLowerCase()}.json`, `${s.code}: browseFile does not match code`);
  }
  /* Tier 1 (UPC-level) states must have an APL pack, and no APL pack may exist
     for a non-tier-1 state. */
  const aplOnDisk = new Set(readdirSync("data").filter((f) => f.startsWith("apl-")).map((f) => f.slice(4, 6).toUpperCase()));
  for (const s of states) {
    if (s.tier === 1) assert(aplOnDisk.has(s.code), `${s.code}: tier 1 but no apl-${s.code.toLowerCase()}.json`);
  }
  for (const code of aplOnDisk) {
    const st = states.find((s) => s.code === code);
    assert(st && st.tier === 1, `apl pack for ${code} but no tier-1 state entry`);
  }
  /* No orphan browse packs. */
  const referenced = new Set(states.map((s) => path.basename(s.browseFile)));
  const orphans = readdirSync("data").filter((f) => f.startsWith("browse-") && !referenced.has(f));
  assert(orphans.length === 0, `orphan browse packs: ${orphans.join(", ")}`);
  /* The app's hardcoded fallback states (used before states.json loads) must
     be a subset of the index. */
  const fb = [...appJs.matchAll(/^\s{2}([A-Z]{2}): \{ name:/gm)].map((m) => m[1]);
  assert(fb.length > 0, "no fallback states found in app.js");
  for (const c of fb) assert(codes.has(c), `app.js fallback state ${c} not in states.json`);
  return `${states.length} states (${[...codes].length} unique), ${aplOnDisk.size} APL packs, fallback {${fb.join(",")}}`;
});

/* 7b. State-detection coverage — every jurisdiction in states.json has at
       least one detection box in app.js (and no box for a state that
       doesn't exist), and every box is well-formed. Big-border metros
       (NYC, Philadelphia, St. Louis, El Paso) legitimately carry two boxes. */
gate("state-boxes-coverage", () => {
  const m = appJs.match(/const STATE_BOXES = (\[[\s\S]*?\]);/);
  assert(m, "STATE_BOXES not found in app.js");
  const boxes = eval(m[1]); /* our own source file — an array literal */
  const codes = new Set(readJson("data/states.json").map((s) => s.code));
  const seen = new Set();
  for (const b of boxes) {
    assert(/^[A-Z]{2}$/.test(b.code), `bad box code: ${b.code}`);
    assert(b.minLat < b.maxLat && b.minLng < b.maxLng, `${b.code}: inverted box`);
    assert(codes.has(b.code), `detection box for unknown state: ${b.code}`);
    seen.add(b.code);
  }
  const missing = [...codes].filter((c) => !seen.has(c));
  assert(missing.length === 0, `no detection box for: ${missing.join(", ")}`);
  return `${boxes.length} boxes cover all ${codes.size} jurisdictions`;
});

/* Automatic location (Bill, 2026-12-18, v0.1.109): there are no
   "Use my location" buttons anymore — when the state step or the
   store step renders and no choice is set yet, the app simply tries
   the location on its own. Success produces the suggestion (state
   picked, with the home banner offering Change; the two closest
   stores above the store picker); EVERY failure — denied,
   unavailable, timeout, imprecise fix, pack not loading, nothing
   applicable — is silent: no popover, no toast, no inline message,
   the pickers simply there. This replaces the whole button era and
   its machinery: the v0.1.94 known-denied button hiding
   (probeGeoPermission / geoButtonOk / geoDeniedKnown), the
   v0.1.105 toast routing and the v0.1.106 button popover
   (showGeoPopover), and the minimal outcome strings Bill settled
   on 2026-12-16 — all retired, because an outcome that renders
   nothing needs no presenter and no strings. The store suggestion
   header is a QUESTION, never an assertion of presence (the old
   "Looks like you are at:" claimed the shopper was at a store
   that could be miles away): two stores get storeSuggestTwo, one
   store gets storeSuggestOne, EN + ES. Two closest stores (same
   day): no distance cap on the on-device match — the suggestions
   are the two nearest applicable stores wherever the shopper is
   (v0.1.103–v0.1.108 capped matches at 1500 m and showed up to
   three). Suggestions stay a confirm-only shortcut layered over
   the unchanged picker — no "none of these" control; ignoring
   them leaves every ordinary choice, "Any store" included. */
gate("automatic-location", () => {
  const strStart = appJs.indexOf("const STR = {");
  const strEnd = appJs.indexOf("\n};", strStart);
  assert(strStart > -1 && strEnd > strStart, "STR not found in app.js");
  const STR = eval(appJs.slice(strStart, strEnd + 3) + "\n;STR;");
  /* The retired outcome/button strings are gone from both tables. */
  for (const key of ["findingState", "geoUnavailable", "geoDenied", "useLocation",
    "storeGeoWorking", "storeGeoNone", "storeGeoFailed", "storeGeoDenied",
    "storeGeoImprecise", "storeGeoSuggest"]) {
    assert(!(key in STR.en) && !(key in STR.es), `retired string still present: ${key}`);
  }
  /* The suggestion header is the question form in both languages. */
  for (const key of ["storeSuggestTwo", "storeSuggestOne"]) {
    assert(STR.en[key] && STR.es[key], `${key} missing in EN or ES`);
    assert(STR.en[key].endsWith("?"), `${key} EN is not a question: ${STR.en[key]}`);
    assert(STR.es[key].startsWith("¿") && STR.es[key].endsWith("?"),
      `${key} ES is not a question: ${STR.es[key]}`);
  }
  assert(!JSON.stringify(STR).includes("Looks like you are at") &&
    !JSON.stringify(STR).includes("Parece que está en:"),
    "a string still asserts the shopper is at a store");
  /* The location disclosure paragraph was removed entirely (v0.1.114,
     Bill 2026-12-18: it took too much screen space) — the string key is
     gone from BOTH tables and nothing renders it. The location behavior
     itself is unchanged and asserted elsewhere in this gate. */
  assert(!("storeGeoDisclosure" in STR.en) && !("storeGeoDisclosure" in STR.es),
    "storeGeoDisclosure key still present in a string table");
  assert(!appJs.includes("storeGeoDisclosure"),
    "app.js still references the removed storeGeoDisclosure");
  /* The retired machinery is gone from the code. */
  for (const dead of ["showGeoPopover", "hideGeoPopover", "probeGeoPermission",
    "geoButtonOk", "geoDeniedKnown", "refreshGeoButtons",
    'id="geo-btn"', 'id="store-geo-btn"', "geo-popover", "geo-anchor"]) {
    assert(!appJs.includes(dead), `retired location machinery still present: ${dead}`);
  }
  const rsStart = appJs.indexOf("function renderState(");
  const rsEnd = appJs.indexOf("function pickState(", rsStart);
  assert(rsStart > -1 && rsEnd > rsStart, "renderState not found");
  const rsBody = appJs.slice(rsStart, rsEnd);
  assert(rsBody.includes("if (!stateChooserOpen) { stateChooserOpen = true; detectState(); }"),
    "state step does not attempt a fresh detection on entry (v0.1.111 entry guard)");
  assert(rsBody.includes('id="state-suggest"'),
    "state step has no suggestion box for the saved-state case");
  assert(!rsBody.includes("storeGeoDisclosure"),
    "state step still carries the removed location disclosure");
  const rtStart = appJs.indexOf("function renderStore(");
  const rtEnd = appJs.indexOf("STORE_NAME_PATTERNS_BUILTIN", rtStart);
  assert(rtStart > -1 && rtEnd > rtStart, "renderStore not found");
  const rtBody = appJs.slice(rtStart, rtEnd);
  assert(!rtBody.includes('id="store-geo-disclosure"'),
    "store step still carries the removed location disclosure");
  assert(rtBody.includes("if (!storeChooserOpen) { storeChooserOpen = true; suggestStoreFromLocation(); }"),
    "store step does not attempt a fresh suggestion on entry (v0.1.111 entry guard)");
  assert(!rtBody.includes("prefs.store === undefined"),
    "store step still gates the suggestion on no saved store choice");
  const sugStart = appJs.indexOf("async function suggestStoreFromLocation(");
  const sugEnd = appJs.indexOf("function renderState(", sugStart);
  assert(sugStart > -1 && sugEnd > sugStart, "suggestStoreFromLocation not found");
  const sugBody = appJs.slice(sugStart, sugEnd);
  assert(!sugBody.includes("<= 1500") && !sugBody.includes("dist <= "),
    "store suggestion still caps matches by distance");
  assert(sugBody.includes(".slice(0, 2)"),
    "store suggestion does not take the two nearest stores");
  assert(sugBody.includes('matches.length === 1 ? "storeSuggestOne" : "storeSuggestTwo"'),
    "suggestion header does not pick the one/two-store question form");
  assert(sugBody.includes('data-suggest="'),
    "suggestions are no longer confirm buttons");
  /* v0.1.112 (Bill, 2026-12-18): the 8 s best-fix window felt slow
     (6–10 s in testing) — collect two or three fixes within a two
     to three second window and use the most accurate. Precedence:
     a fix good to 50 m finishes IMMEDIATELY on arrival, ahead of
     the 3-fix count and ahead of the window; then 3 fixes; then
     the 3 s window closing. The 1000 m gate stays. */
  assert(sugBody.includes("setTimeout(finish, 3000)"),
    "store suggestion collection window is not the 3 s window (v0.1.112)");
  assert(sugBody.includes("timeout: 3000"),
    "store suggestion watch timeout is not 3000 ms (v0.1.112)");
  assert(!sugBody.includes("8000"),
    "store suggestion still carries the old 8 s window (v0.1.112)");
  assert(sugBody.includes("fixCount >= 3"),
    "store suggestion does not stop once 3 fixes have arrived (v0.1.112)");
  assert(sugBody.includes("p.coords.accuracy <= 50) || fixCount >= 3"),
    "the ≤50 m immediate finish no longer takes precedence in the fix callback (v0.1.112)");
  assert(sugBody.includes("accuracy > 1000"),
    "store suggestion lost the 1000 m accuracy gate");
  /* v0.1.113 (Bill, 2026-12-18): a geo point may carry a sparse 4th
     element — the store's street address from OpenStreetMap's own
     addr:* tags, captured at pack-build time (never geocoded, never
     guessed). The match carries it off the point, so the address
     shown is the NEAREST location's; the card renders it as its
     own line under the store name when present and exactly as
     before when absent; the pack validator accepts the 4-element
     form (string only). Display only — matching, distances and
     selection never read it. */
  assert(sugBody.includes("addr: pt[3] || null"),
    "store suggestion does not carry the point's address (v0.1.113)");
  assert(sugBody.includes("m.addr ?") && sugBody.includes("esc(m.addr)"),
    "suggestion card does not render the address line when present (v0.1.113)");
  assert(appJs.includes('pt.length === 4 && typeof pt[3] === "string"'),
    "geo pack validator does not accept the optional address element (v0.1.113)");
  assert(!sugBody.includes("showToast(") && !sugBody.includes("textContent = t("),
    "store suggestion still renders an outcome or progress message");
  const detStart = appJs.indexOf("function detectState(");
  const detEnd = appJs.indexOf("function stopScan(", detStart);
  assert(detStart > -1 && detEnd > detStart, "detectState not found");
  const detBody = appJs.slice(detStart, detEnd);
  assert(detBody.includes("if (!stateCode) { pickState(sbox.code, true); return; }"),
    "state detection no longer auto-picks the detected state when no state is saved");
  assert(detBody.includes("if (sbox.code === stateCode) return;"),
    "state detection does not suppress the suggestion when the fix is the saved state");
  assert(detBody.includes('data-suggest-state="') && detBody.includes('t("fromLocation")') &&
    detBody.includes('pickState(b.getAttribute("data-suggest-state"), true)'),
    "saved-state detection does not render a from-location suggestion whose tap picks with detected=true");
  assert(!detBody.includes("textContent") && !detBody.includes("showToast("),
    "state detection still renders an outcome or progress message");
  /* v0.1.111 entry semantics live in route(): leaving a chooser
     clears its entry flag, so coming back fires a fresh attempt. */
  const routeStart = appJs.indexOf("function route(");
  const routeEnd = appJs.indexOf("window.addEventListener(\"hashchange\"", routeStart);
  assert(routeStart > -1 && routeEnd > routeStart, "route not found");
  const routeBody = appJs.slice(routeStart, routeEnd);
  assert(routeBody.includes('if (parts[0] !== "state") stateChooserOpen = false;') &&
    routeBody.includes('if (parts[0] !== "store") storeChooserOpen = false;'),
    "route() does not clear the chooser entry flags on leaving — re-entry would not retry");
  /* No-expiry confirmation: the localStorage mirror that loadPrefs
     restores from carries no TTL, and no prefs key is ever written
     with an expiry — the only max-age in the prefs path is the
     cookie's own, and loadPrefs falls back to the mirror. */
  assert(!/localStorage\.setItem\([^)]*(expir|max-age|ttl)/i.test(appJs),
    "a prefs write carries an expiry/TTL");
  /* v0.1.110 (Bill, 2026-12-18): the silent automatic flows left no
     visible trace that location had been used — Bill, looking at dev
     with a saved state and store, could not tell it was on at all.
     The fix is attribution, not noise: a small muted "from your
     location" beside the state name on home while the state on show
     is the detected one, and the same line under the store
     suggestion question. Nothing else changed — failures stay
     silent, and a state picked by hand never carries the note
     (pickState sets detected from wasDetected alone). */
  assert(STR.en.fromLocation === "from your location",
    `EN fromLocation drifted: ${STR.en.fromLocation}`);
  assert(STR.es.fromLocation === "según su ubicación",
    `ES fromLocation drifted: ${STR.es.fromLocation}`);
  const homeStart = appJs.indexOf("function renderHome(");
  const homeEnd = appJs.indexOf("function renderStore(", homeStart);
  assert(homeStart > -1 && homeEnd > homeStart, "renderHome not found");
  const homeBody = appJs.slice(homeStart, homeEnd);
  assert(homeBody.includes('detectedOnce ? `<span class="small muted">${esc(t("fromLocation"))}</span>`'),
    "home state line does not carry the from-your-location note when the state was detected");
  assert(sugBody.includes('`<p class="small muted">${esc(t("fromLocation"))}</p>`'),
    "store suggestion box does not carry the from-your-location note under its heading");
  const pickStart = appJs.indexOf("function pickState(");
  const pickEnd = appJs.indexOf("function detectState(", pickStart);
  assert(pickStart > -1 && pickEnd > pickStart, "pickState not found");
  const pickBody = appJs.slice(pickStart, pickEnd);
  assert(pickBody.includes("detectedOnce = !!wasDetected;") &&
    pickBody.includes("prefs.detected = detectedOnce;"),
    "pickState no longer derives the detected flag from wasDetected alone — a manual pick could keep the note");
  assert(rsBody.includes('pickState(r.getAttribute("data-code"), false)'),
    "state rows no longer pick manually (wasDetected=false) — the note could survive a manual change");
  return "no location buttons, popover, probe or outcome strings remain; since v0.1.111 both choosers make a fresh location attempt on every entry regardless of saved choices (entry flags cleared on leaving), a saved state is never switched by an attempt — the detected state appears only as a from-location suggestion above the picker, suppressed when it equals the saved state — and the store suggestion box renders even with a store saved, every failure silent; the store header is the one/two-store question in EN + ES, the disclosure describes chooser-entry automatic use in both languages, and the match takes the two nearest applicable stores with no distance cap; a detected state and the store suggestions carry a small muted from-your-location note (EN + ES), and a manual state pick clears the detected flag so the note cannot survive it";
});

/* 8. Web manifest — required fields, icons exist at their declared sizes,
      screenshots exist. */
gate("manifest-integrity", () => {
  const man = readJson("manifest.webmanifest");
  for (const k of ["name", "short_name", "start_url", "display", "scope"]) {
    assert(man[k], `manifest missing ${k}`);
  }
  const icons = man.icons || [];
  assert(icons.length > 0, "no icons");
  for (const i of icons) {
    assert(exists(i.src), `icon missing: ${i.src}`);
    if (i.sizes && i.sizes !== "any") {
      const m = i.sizes.match(/^(\d+)x(\d+)$/);
      assert(m, `icon ${i.src}: unparsable sizes "${i.sizes}"`);
      const dims = pngSize(path.join(ROOT, i.src));
      assert(dims, `icon ${i.src}: not a readable PNG`);
      assert(dims.w === +m[1] && dims.h === +m[2], `icon ${i.src}: declared ${i.sizes}, actual ${dims.w}x${dims.h}`);
    }
  }
  for (const s of man.screenshots || []) {
    assert(exists(s.src), `screenshot missing: ${s.src}`);
  }
  return `${icons.length} icons, ${(man.screenshots || []).length} screenshots`;
});

/* 9. HTML shell — every local href/src in index.html resolves, and tags balance. */
gate("html-shell", () => {
  const html = readFileSync("index.html", "utf8");
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const local = refs.filter((r) => !/^(https?:|\/\/|#|data:|mailto:)/.test(r));
  const missing = local.filter((r) => !exists(r));
  assert(missing.length === 0, `local refs missing: ${missing.join(", ")}`);
  const VOID = new Set(["meta", "link", "img", "br", "hr", "input", "source"]);
  const stack = [];
  let err = "";
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g)) {
    const [, close, tag, selfClose] = m;
    const t = tag.toLowerCase();
    if (VOID.has(t) || selfClose) continue;
    if (!close) stack.push(t);
    else {
      if (stack.length && stack[stack.length - 1] === t) stack.pop();
      else { err = `mismatch </${t}>`; break; }
    }
  }
  assert(!err, `unbalanced: ${err}`);
  assert(stack.length === 0, `unclosed tags: ${stack.join(", ")}`);
  return `${local.length} local refs resolve, tags balanced`;
});

/* 10. Brand images — the OG image matches its declared dimensions (the meta
       tags claim 1200x630), the apple-touch-icon is at least 180px, and every
       PNG under assets/ is a real PNG. */
gate("brand-images", () => {
  const html = readFileSync("index.html", "utf8");
  const w = html.match(/og:image:width" content="(\d+)"/);
  const h = html.match(/og:image:height" content="(\d+)"/);
  const og = pngSize("assets/brand/og-image.png");
  assert(og, "og-image.png is not a readable PNG");
  if (w && h) {
    assert(og.w === +w[1] && og.h === +h[1], `og-image declared ${w[1]}x${h[1]}, actual ${og.w}x${og.h}`);
  }
  const at = pngSize("assets/brand/apple-touch-icon.png");
  assert(at && at.w >= 180 && at.h >= 180, `apple-touch-icon too small: ${at ? at.w + "x" + at.h : "unreadable"}`);
  for (const f of readdirSync("assets/brand")) {
    if (f.endsWith(".png")) assert(pngSize(path.join("assets/brand", f)), `assets/brand/${f}: not a readable PNG`);
  }
  return `og ${og.w}x${og.h}, touch-icon ${at.w}x${at.h}`;
});

/* 11. EN/ES coverage — the standing promotion rule: no untranslated strings
       ride a build. Browse packs: every group and item carries Spanish, and
       parallel arrays (allowed/allowedEs, notAllowed/notAllowedEs) stay the
       same length; sizes have a Spanish rendering whenever English does.
       APL packs: catsEs mirrors cats one-for-one. */
gate("es-coverage", () => {
  let items = 0;
  const nonEmpty = (v) => (typeof v === "string" ? v.trim().length > 0 : Array.isArray(v) ? v.length > 0 : false);
  for (const f of readdirSync("data").filter((x) => x.startsWith("browse-")).sort()) {
    const pack = readJson(path.join("data", f));
    for (const g of pack.groups || []) {
      assert(nonEmpty(g.nameEs), `${f}: group "${g.name}" has no nameEs`);
      for (const it of g.items || []) {
        items++;
        const where = `${f}: "${it.name}"`;
        assert(nonEmpty(it.nameEs), `${where}: missing nameEs`);
        if (nonEmpty(it.plainGuidance)) assert(nonEmpty(it.guidanceEs), `${where}: plainGuidance without guidanceEs`);
        if (Array.isArray(it.allowed) && it.allowed.length > 0) {
          assert(Array.isArray(it.allowedEs) && it.allowedEs.length === it.allowed.length,
            `${where}: allowedEs length ${it.allowedEs ? it.allowedEs.length : "n/a"} != allowed ${it.allowed.length}`);
        }
        if (Array.isArray(it.notAllowed) && it.notAllowed.length > 0) {
          assert(Array.isArray(it.notAllowedEs) && it.notAllowedEs.length === it.notAllowed.length,
            `${where}: notAllowedEs length != notAllowed ${it.notAllowed.length}`);
        }
        if (nonEmpty(it.sizes)) assert(nonEmpty(it.sizesEs), `${where}: sizes without sizesEs`);
      }
    }
  }
  let apls = 0;
  for (const f of readdirSync("data").filter((x) => x.startsWith("apl-")).sort()) {
    const pack = readJson(path.join("data", f));
    apls++;
    const cats = pack.cats || [];
    const catsEs = pack.catsEs || [];
    assert(catsEs.length === cats.length, `${f}: catsEs ${catsEs.length} != cats ${cats.length}`);
    for (const c of catsEs) assert(typeof c === "string" && c.trim().length > 0, `${f}: empty catsEs entry`);
  }
  return `${items} browse items + ${apls} APL packs fully covered`;
});

/* 12. No references to the legacy state-first APL names (<st>-apl.json), which
       were removed from the data repo by import-2026-12-14-apl-cleanup. */
gate("stale-legacy-apl-names", () => {
  const files = ["app.js", "sw.js", "gate.js", "index.html", "manifest.webmanifest", "robots.txt", "sitemap.xml", "version.json", "data/states.json"];
  const re = /[a-z]{2}-apl\.json/;
  for (const f of files) {
    assert(!re.test(readFileSync(f, "utf8")), `${f}: references removed legacy name (${readFileSync(f, "utf8").match(re)})`);
  }
  return "clean";
});

/* 13. Search word matching (v0.1.81) — a multi-word query must match
       when EVERY word appears somewhere in the item's searchable text,
       across fields (Bill's report, 2026-12-15: "Kroger yogurt" found
       nothing because the old code required the whole phrase inside one
       field — the brand in the brand list, the food in the name).
       The gate extracts the app's own matching helpers and runs them
       against the real bundled Illinois packs, so it fails if the app
       stops calling them or their semantics regress. */
gate("search-word-match", () => {
  const extractFn = (name) => {
    const start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  const names = ["normSearchText", "searchTokens", "tokensAllIn", "aplRankCore", "browseScoreCore", "aplSearchRank", "browseSearchScore"];
  const F = eval(names.map(extractFn).join("\n") +
    "\n;({ normSearchText, searchTokens, tokensAllIn, aplSearchRank, browseSearchScore });");
  /* runSearch must actually use the matching machinery (no dead-code
     pass). Since v0.1.87 (live search) the scan runs over per-pack
     precomputed indexes through the rank CORES; the field-based
     helpers above delegate to those same cores, so the indexed scan
     and the reference semantics pinned below are one implementation,
     not two that could drift. */
  const rsStart = appJs.indexOf("async function runSearch");
  const rsEnd = appJs.indexOf("function goCheckWithCode", rsStart);
  assert(rsStart > -1 && rsEnd > rsStart, "runSearch not found in app.js");
  const rsBody = appJs.slice(rsStart, rsEnd);
  assert(rsBody.includes("aplSearchIndex(") && rsBody.includes("aplRankCore("),
    "runSearch does not scan the APL index through aplRankCore — barcode search is not word-matched");
  assert(rsBody.includes("browseSearchIndex(") && rsBody.includes("browseScoreCore("),
    "runSearch does not scan the browse index through browseScoreCore — food-list search is not word-matched");
  assert(extractFn("aplSearchRank").includes("aplRankCore("),
    "aplSearchRank no longer delegates to aplRankCore — two divergent APL matchers");
  assert(extractFn("browseSearchScore").includes("browseScoreCore("),
    "browseSearchScore no longer delegates to browseScoreCore — two divergent browse matchers");
  /* Tokenizing + normalization. */
  assert(JSON.stringify(F.searchTokens("  Kroger   Yogurt ")) === '["kroger","yogurt"]',
    `searchTokens wrong: ${JSON.stringify(F.searchTokens("  Kroger   Yogurt "))}`);
  assert(F.normSearchText("Yógur") === "yogur", `accent strip failed: ${F.normSearchText("Yógur")}`);
  /* Browse pack (Illinois): the reported case and its neighbours. */
  const browse = readJson("data/browse-il.json");
  const findItem = (name) => {
    for (const g of browse.groups) for (const it of g.items) if (it.name === name) return { it, g };
    throw new Error(`browse-il.json: no item named ${name}`);
  };
  const phraseOf = (toks) => (toks.length > 1 ? toks.join(" ") : "");
  const yogurt = findItem("Yogurt");
  const score = (q, rec) => { const t = F.searchTokens(q); return F.browseSearchScore(rec.it, rec.g, t, phraseOf(t)); };
  assert(score("Kroger yogurt", yogurt) >= 2, `"Kroger yogurt" must find the Yogurt item (brand + food across fields), got ${score("Kroger yogurt", yogurt)}`);
  assert(score("yogurt Kroger", yogurt) === score("Kroger yogurt", yogurt), "word order must not matter");
  assert(score("kroger yogur", yogurt) >= 2, `Spanish "kroger yogur" must find the Yogurt item, got ${score("kroger yogur", yogurt)}`);
  assert(score("yogurt", yogurt) === 3, `single-word name match changed: got ${score("yogurt", yogurt)}, want 3`);
  assert(score("yógur", yogurt) === 3, `accented "yógur" must name-match like "yogur": got ${score("yógur", yogurt)}`);
  assert(score("yoplait", yogurt) === 2, `single-word brand match changed: got ${score("yoplait", yogurt)}, want 2`);
  assert(score("certain", yogurt) === 1, `single-word guidance match changed: got ${score("certain", yogurt)}, want 1`);
  const pb = findItem("Peanut Butter");
  assert(score("peanut butter", pb) === 4, `two-word name phrase must top-rank: got ${score("peanut butter", pb)}, want 4`);
  /* AND semantics: one non-matching word kills the match, everywhere. */
  const bad = F.searchTokens("kroger zzzqqq");
  for (const g of browse.groups) for (const it of g.items) {
    assert(F.browseSearchScore(it, g, bad, phraseOf(bad)) === 0,
      `"kroger zzzqqq" matched "${it.name}" — search is OR, not AND`);
  }
  /* APL pack (Illinois): words split inside one description, category
     words, and a same-brand non-match. */
  const apl = readJson("data/apl-il.json");
  const toks = F.searchTokens("kroger yogurt");
  const rank = (code) => {
    const v = apl.codes[code];
    assert(v, `apl-il.json: code ${code} missing`);
    return F.aplSearchRank(v[0], apl.cats[v[1]], apl.catsEs ? apl.catsEs[v[1]] : null, toks, phraseOf(toks));
  };
  assert(rank("1111045747") === 1, `"KROGER PLAIN NONFAT YOGURT 32OZ" must word-match "kroger yogurt" (phrase is interrupted), got ${rank("1111045747")}`);
  assert(rank("11110587268") === 0, `a Kroger cheese must not match "kroger yogurt", got ${rank("11110587268")}`);
  assert(F.aplSearchRank("KROGER YOGURT 32OZ", "Yogurt", "Yogur", toks, phraseOf(toks)) === 2,
    "an exact-phrase description must rank 2");
  let aplHits = 0;
  for (const v of Object.values(apl.codes)) {
    if (F.aplSearchRank(v[0], apl.cats[v[1]], apl.catsEs ? apl.catsEs[v[1]] : null, toks, phraseOf(toks)) > 0) aplHits++;
  }
  assert(aplHits >= 8, `only ${aplHits} IL barcode hits for "kroger yogurt" — word matching is not reaching the pack`);
  return `"Kroger yogurt" → browse Yogurt + ${aplHits} IL barcode hits; order/accents/AND verified`;
});

/* 14. List barcode display (v0.1.82, pointer model v0.1.84) — a My
       Shopping List entry that points at one specific barcoded product
       (a Check an Item hit; its pointer is the matched number,
       ref.code) must show that number in the list summary (Bill,
       2026-12-16). Entries without a specific barcode — browse foods,
       and entries saved before ref.code existed — must show no barcode
       line and must still load/render. The gate extracts the app's own
       listEntryBarcode helper and checks renderList actually calls it
       with the barcodeWord label (which carries both languages:
       "Barcode" / "Código de barras"). */
gate("list-barcode-display", () => {
  const extractFn = (name) => {
    const start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  const F = eval(extractFn("listEntryBarcode") + "\n;({ listEntryBarcode });");
  /* A barcode-hit entry's pointer IS its number. */
  assert(F.listEntryBarcode({ verdict: "yes", ref: { kind: "apl", code: "36632002020" } }) === "36632002020",
    "an APL-hit entry must yield its barcode");
  /* A browse entry names a generic food — no barcode. */
  assert(F.listEntryBarcode({ verdict: "check", ref: { kind: "browse", gi: 1, ii: 2 } }) === "",
    "a browse entry must yield no barcode");
  /* A pre-v0.1.82 saved entry has no ref at all — it must still load
     (helper returns "") and render without a barcode line. */
  assert(F.listEntryBarcode({ name: "Milk", detail: "Dairy", verdict: "check", qty: 1 }) === "",
    "a legacy entry with no ref must yield no barcode, not throw");
  /* An APL ref that lost its code shows nothing rather than a blank label. */
  assert(F.listEntryBarcode({ verdict: "yes", ref: { kind: "apl", cat: 3 } }) === "",
    "an APL entry without a code must yield no barcode");
  assert(F.listEntryBarcode(null) === "" && F.listEntryBarcode({}) === "",
    "missing entries must yield no barcode, not throw");
  /* Wiring: renderList must call the helper and print the labelled line. */
  const rlStart = appJs.indexOf("async function renderList");
  const rlEnd = appJs.indexOf("function showClearAsk", rlStart);
  assert(rlStart > -1 && rlEnd > rlStart, "renderList not found in app.js");
  const rlBody = appJs.slice(rlStart, rlEnd);
  assert(rlBody.includes("listEntryBarcode("), "renderList does not call listEntryBarcode — the list summary shows no barcode");
  assert(rlBody.includes('t("barcodeWord")'), "renderList does not label the barcode line with t(\"barcodeWord\")");
  /* The label itself, both languages (str-parity covers key parity;
     this pins the words Bill asked for). */
  assert(appJs.includes('barcodeWord: "Barcode"'), "EN barcode label missing from STR");
  assert(appJs.includes('barcodeWord: "Código de barras"'), "ES barcode label missing from STR");
  return "APL-hit entries show their barcode in the list; browse/legacy entries show none";
});

/* Async gates (the resolver below is async — it loads packs). They are
   collected here and awaited just before the report. */
const asyncResults = [];
function gateAsync(name, fn) {
  asyncResults.push((async () => {
    try {
      const detail = await fn();
      results.push([name, true, detail || ""]);
    } catch (e) {
      results.push([name, false, e && e.message ? e.message : String(e)]);
    }
  })());
}

/* 7b. Chooser location refresh (v0.1.111, Bill, 2026-12-18) — the
       DOM-stub harness pattern from v0.1.110's gates, extended to the
       fresh-attempt-on-entry rules: entering the state or store
       chooser ALWAYS tries location fresh, saved choices are never
       changed by an attempt alone, and failures stay silent. */
gateAsync("chooser-location-refresh", async () => {
  const extractFn = (name) => {
    let start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    if (appJs.slice(start - 6, start) === "async ") start -= 6;
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  const strStart = appJs.indexOf("const STR = {");
  const strEnd = appJs.indexOf("\n};", strStart);
  const STR = eval(appJs.slice(strStart, strEnd + 3) + "\n;STR;");
  const boxesStart = appJs.indexOf("const STATE_BOXES =");
  const boxesEnd = appJs.indexOf("\n];", boxesStart);
  const boxesSrc = appJs.slice(boxesStart, boxesEnd + 3);
  /* Stub DOM: per-id elements; suggestion boxes parse their own
     innerHTML for the buttons the app wired, so a tap is a real
     listener call. */
  const makeEl = (id) => ({
    id, innerHTML: "", textContent: "", value: "", hidden: false, listeners: {},
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    setAttribute() {}, focus() {},
    classList: { add() {}, remove() {}, toggle() {} },
    querySelector() { return makeEl("q"); },
    querySelectorAll(sel) {
      const attr = sel.includes("data-suggest-state") ? "data-suggest-state"
        : sel.includes("data-suggest") ? "data-suggest"
        : sel.includes("data-code") ? "data-code"
        : sel.includes("data-store") ? "data-store" : null;
      if (!attr) return [];
      /* Cache per innerHTML so the objects the app wired are the
         same objects the harness later taps. */
      if (this._btnCache && this._btnCache.html === this.innerHTML && this._btnCache.attr === attr) return this._btnCache.btns;
      const btns = [...this.innerHTML.matchAll(new RegExp(attr + '="([^"]*)"', "g"))].map((m) => ({
        _v: m[1], listeners: {},
        getAttribute() { return this._v; },
        addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
        querySelector() { return { textContent: "" }; },
      }));
      this._btnCache = { html: this.innerHTML, attr, btns };
      return btns;
    },
  });
  const makeDocument = () => {
    const els = new Map();
    return { getElementById(id) { if (!els.has(id)) els.set(id, makeEl(id)); return els.get(id); } };
  };
  let document = makeDocument();
  let view = document.getElementById("view");
  const window = { scrollTo() {} };
  let lang = "en";
  let stateCode = "IL";
  let storeId = "";
  let prefs = { state: "IL", store: "walmart" };
  let detectedOnce = false;
  let stateChooserOpen = false, storeChooserOpen = false;
  let detectStateInFlight = false, suggestInFlight = false;
  const STATES = { IL: { tier: 1, name: "Illinois" }, IN: { tier: 1, name: "Indiana" } };
  const STORES = [
    { id: "walmart", name: "Walmart", brands: ["Great Value"], states: ["all"] },
    { id: "kroger", name: "Kroger", brands: ["Kroger"], states: ["all"] },
  ];
  let STORE_NAME_PATTERNS = [];
  /* Geo control: IL center, IN center, or denial. */
  const FIX = { IL: { latitude: 39.8, longitude: -89.35, accuracy: 10 }, IN: { latitude: 39.8, longitude: -86.15, accuracy: 10 } };
  let geoMode = "IN";
  let geoCalls = 0, watchCalls = 0;
  const navigator = { geolocation: {
    getCurrentPosition(ok, err) { geoCalls++; if (geoMode === "deny") err(new Error("denied")); else ok({ coords: FIX[geoMode] }); },
    watchPosition(ok, err) { watchCalls++; if (geoMode === "deny") { err(new Error("denied")); return 1; } ok({ coords: FIX[stateCode === "IN" ? "IN" : "IL"] }); return 1; },
    clearWatch() {},
  } };
  const location = { hash: "#/state" };
  const savePrefs = () => {};
  const warmStatePacks = () => {};
  const setChrome = () => {};
  const focusTitle = () => {};
  const route = () => {};
  const currentStore = () => STORES.find((s) => s.id === storeId) || null;
  let geoPoints = [["walmart", 39.801, -89.351], ["kroger", 39.81, -89.36]];
  const loadGeoPack = async () => ({ points: geoPoints });
  const names = ["t", "esc", "storeAppliesTo", "distMeters", "distLabel", "renderState", "pickState", "detectState", "renderStore", "suggestStoreFromLocation"];
  const F = eval(boxesSrc + "\n" + names.map(extractFn).join("\n") +
    "\n;({ renderState, renderStore, pickState, detectState });");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const resetFlags = () => { stateChooserOpen = false; storeChooserOpen = false; detectStateInFlight = false; suggestInFlight = false; };

  /* (1) State saved (IL) + enter chooser + fix in IN: suggestion
     appears, saved state unchanged until tap; tap switches with
     detected=true. */
  resetFlags(); geoMode = "IN"; stateCode = "IL"; prefs = { state: "IL", store: "walmart" }; detectedOnce = false;
  document = makeDocument(); view = document.getElementById("view");
  F.renderState(false);
  const sug = document.getElementById("state-suggest");
  assert(sug.innerHTML.includes('data-suggest-state="IN"'), `saved-state suggestion did not appear: ${sug.innerHTML.slice(0, 200)}`);
  assert(sug.innerHTML.includes(STR.en.fromLocation), "state suggestion lacks the from-your-location note");
  assert(stateCode === "IL" && prefs.state === "IL", "the attempt alone switched the saved state");
  assert(detectedOnce === false, "the attempt alone set the detected flag");
  const btns = sug.querySelectorAll("[data-suggest-state]");
  assert(btns.length === 1 && btns[0].listeners.click, "suggestion button was not wired");
  btns[0].listeners.click.forEach((fn) => fn());
  assert(stateCode === "IN" && prefs.state === "IN", "tapping the suggestion did not switch the state");
  assert(detectedOnce === true && prefs.detected === true, "tapping the suggestion did not set detected=true");

  /* (2) State saved + fix in the SAME state: no suggestion. */
  resetFlags(); geoMode = "IL"; stateCode = "IL"; prefs = { state: "IL" };
  document = makeDocument(); view = document.getElementById("view");
  F.renderState(false);
  assert(document.getElementById("state-suggest").innerHTML === "", "a same-state fix rendered a suggestion");
  assert(stateCode === "IL", "same-state fix changed the state");

  /* (3) No state saved + fix: auto-pick as before. */
  resetFlags(); geoMode = "IN"; stateCode = null; prefs = {};
  document = makeDocument(); view = document.getElementById("view");
  F.renderState(true);
  assert(stateCode === "IN" && prefs.state === "IN" && detectedOnce === true,
    "the no-saved-state fix did not auto-pick the detected state");

  /* (4) Store saved + enter store step + fix: suggestion box
     appears, saved store unchanged. */
  resetFlags(); geoMode = "IL"; stateCode = "IL"; storeId = "kroger"; prefs = { state: "IL", store: "kroger" };
  document = makeDocument(); view = document.getElementById("view");
  F.renderStore();
  await sleep(50);
  const sbox = document.getElementById("store-suggest");
  assert(sbox.innerHTML.includes('data-suggest="'), `store suggestion box did not render with a store saved: ${sbox.innerHTML.slice(0, 200)}`);
  assert(sbox.innerHTML.includes(STR.en.fromLocation), "store suggestion lacks the from-your-location note");
  assert(storeId === "kroger" && prefs.store === "kroger", "the store attempt changed the saved store");

  /* (5) Denial: nothing appears on either step. */
  resetFlags(); geoMode = "deny"; stateCode = "IL"; storeId = "kroger"; prefs = { state: "IL", store: "kroger" };
  document = makeDocument(); view = document.getElementById("view");
  F.renderState(false);
  assert(document.getElementById("state-suggest").innerHTML === "", "denial rendered a state suggestion");
  assert(stateCode === "IL", "denial changed the saved state");
  resetFlags();
  document = makeDocument(); view = document.getElementById("view");
  F.renderStore();
  await sleep(50);
  assert(document.getElementById("store-suggest").innerHTML === "", "denial rendered a store suggestion");
  assert(storeId === "kroger", "denial changed the saved store");

  /* (6) v0.1.113: a point carrying a street address (sparse 4th
     element) shows it as its own line on that store's card; a point
     without one renders exactly as before — no address line. */
  resetFlags(); geoMode = "IL"; stateCode = "IL"; storeId = ""; prefs = { state: "IL" };
  geoPoints = [["walmart", 39.801, -89.351, "123 Main St"], ["kroger", 39.81, -89.36]];
  document = makeDocument(); view = document.getElementById("view");
  F.renderStore();
  await sleep(50);
  const abox = document.getElementById("store-suggest");
  assert(abox.innerHTML.includes("123 Main St"),
    `addressed point did not render its address: ${abox.innerHTML.slice(0, 300)}`);
  const chunks = abox.innerHTML.split('data-suggest="');
  const wmChunk = chunks.find((c) => c.startsWith('walmart"')) || "";
  const kgChunk = chunks.find((c) => c.startsWith('kroger"')) || "";
  assert(wmChunk.includes('<span class="sub">123 Main St</span>'),
    "address is not its own line under the store name");
  assert(!kgChunk.includes("Main St") && (kgChunk.match(/class="sub"/g) || []).length === 1,
    "address-less point grew an address line");
  geoPoints = [["walmart", 39.801, -89.351], ["kroger", 39.81, -89.36]];
  return "state saved + different-state fix → suggestion only, tap switches with detected=true; same-state fix → no suggestion; no state saved → auto-pick; store saved → suggestion box renders, saved store unchanged; denial → nothing on either step; addressed point → address line on its card, address-less point → unchanged";
});

/* 15. List pointer model (v0.1.84) — Bill, 2026-12-16: "The list
       items should just point to data, and if that data happens to
       have barcode data it displays it. The list should not duplicate
       data like barcodes within the list itself." So a barcode-hit
       entry stores ONLY its pointer {kind:"apl", code} (the number is
       the pack's key — the address, not a copied fact) plus the
       shopper's own data; its name, category line, and barcode line
       are resolved from the pack at render. This gate pins the add
       path's constructed shape, resolves Bill's three real products
       (Kroger bagels / Kroger lowfat yogurt / Great Value milk)
       against the real Illinois packs, and covers the migration of
       saved lists: v0.1.83 snapshot entries convert to pointers and
       render identically, entries the pre-v0.1.83 resolver clobbered
       heal-then-convert on a unique name match only, and a pointer
       whose number has left the pack renders as a dangling row —
       the number, a plain not-in-the-current-list note, and no
       remembered name or buy-this badge. */
gateAsync("list-pointer-model", async () => {
  const extractFn = (name) => {
    let start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    if (appJs.slice(start - 6, start) === "async ") start -= 6; // keep the async keyword
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  /* The globals the extracted functions read in app.js, stubbed here. */
  let lang = "en";
  let stateCode = "IL";
  let shopList = [];
  const apl = readJson("data/apl-il.json");
  const browse = readJson("data/browse-il.json");
  const browseWi = readJson("data/browse-wi.json");
  const STATES = { IL: { tier: 1, name: "Illinois" }, WI: { tier: 2, name: "Wisconsin" } };
  const loadApl = async () => apl;
  const loadBrowse = async (code) => code === "WI" ? browseWi : browse;
  const saveList = () => {};
  const t = (k) => k;
  /* APL_BROWSE_LINKS is a single data line in app.js — take it whole. */
  const linksStart = appJs.indexOf("const APL_BROWSE_LINKS =");
  assert(linksStart > -1, "APL_BROWSE_LINKS not found in app.js");
  const linksLine = appJs.slice(linksStart, appJs.indexOf("\n", linksStart));
  const names = ["normalizeCode", "catLine", "lookupIL", "listEntryForItem", "listEntryBarcode",
    "normName", "nameMatches", "splitSentences", "shortGuidance", "neutralizeListGuidance",
    "resolveAplCatIdx", "findAplBrowseItem", "findBrowseItem", "resolveListExtras",
    "toPointerForm", "migrateListPointers", "sameListEntry",
    "gname", "iname", "esField"];
  const F = eval(linksLine + "\n" + names.map(extractFn).join("\n") +
    "\n;({ normalizeCode, catLine, lookupIL, listEntryForItem, listEntryBarcode, resolveListExtras, migrateListPointers, sameListEntry });");
  /* (1) The Check an Item add path constructs a POINTER entry: the
     number and nothing copied from the hit — no stored name, no
     stored category line, no stored category index. */
  const rcStart = appJs.indexOf("async function runILCheck");
  const rcEnd = appJs.indexOf("function similarByCode", rcStart);
  assert(rcStart > -1 && rcEnd > rcStart, "runILCheck not found in app.js");
  const rcBody = appJs.slice(rcStart, rcEnd);
  assert(rcBody.includes('addToList({ verdict: "yes", qty: 1, st: stateCode, ref: { kind: "apl", code: normalizeCode(digits) } })'),
    "the Check an Item add button does not construct the pointer entry {ref:{kind:\"apl\", code}}");
  assert(!rcBody.includes("name: hit.description"),
    "the Check an Item add button still copies the product name into the entry");
  assert(!rcBody.includes("cat: hit.cat"),
    "the Check an Item add button still copies the category index into the entry");
  /* Build an entry exactly the way that add button builds it. */
  const entryFromCheck = (digits) => {
    const hit = F.lookupIL(apl, digits);
    assert(hit, `apl-il.json: ${digits} must be a barcode hit`);
    return { id: "gate-" + digits, verdict: "yes", qty: 1, st: "IL",
      ref: { kind: "apl", code: F.normalizeCode(digits) } };
  };
  const pointerShape = (e, code, label) => {
    assert(e.name === undefined && e.detail === undefined,
      `${label}: entry stores copied display data (name=${JSON.stringify(e.name)}, detail=${JSON.stringify(e.detail)})`);
    assert(e.ref && e.ref.kind === "apl" && e.ref.code === code && e.ref.cat === undefined,
      `${label}: ref is not the pure pointer {kind:"apl", code:"${code}"} — got ${JSON.stringify(e.ref)}`);
  };
  /* (2) Rendering resolves name + barcode from the real IL pack for
     Bill's three cases — two whose categories have browse links
     (bagels, yogurt) and his working control (milk, no link). */
  const bagels = entryFromCheck("1111000923");
  const yogurt = entryFromCheck("1111004446");
  const milk = entryFromCheck("78742159034");
  for (const [e, code] of [[bagels, "1111000923"], [yogurt, "1111004446"], [milk, "78742159034"]]) {
    pointerShape(e, code, `entryFromCheck(${code})`);
  }
  shopList = [bagels, yogurt, milk];
  let extras = await F.resolveListExtras();
  for (const [e, code] of [[bagels, "1111000923"], [yogurt, "1111004446"], [milk, "78742159034"]]) {
    const ex = extras.get(e.id);
    assert(ex && ex.name === apl.codes[code][0],
      `${code}: list name did not resolve from the pack (got ${ex && JSON.stringify(ex.name)}, want ${JSON.stringify(apl.codes[code][0])})`);
    assert(F.listEntryBarcode(e) === code, `${code}: the list shows no barcode after resolution`);
    pointerShape(e, code, `${code} after resolve`);
  }
  /* The pointer resolution must not cost the linked entries their
     browse tap-through or guidance line. */
  assert(extras.get(bagels.id) && extras.get(bagels.id).href, "bagels lost their list tap-through");
  assert(extras.get(yogurt.id) && extras.get(yogurt.id).guidance, "yogurt lost its list guidance");
  /* Per-language resolution: the category line follows the pack's
     Spanish category list; the product name is pack data (English). */
  lang = "es";
  extras = await F.resolveListExtras();
  const milkCatEs = apl.catsEs[apl.codes["78742159034"][1]].split("||").join(" • ");
  assert(extras.get(milk.id).detail === milkCatEs,
    `ES category line did not resolve from catsEs (got ${JSON.stringify(extras.get(milk.id).detail)})`);
  assert(extras.get(milk.id).name === apl.codes["78742159034"][0], "ES render lost the pack product name");
  lang = "en";
  /* (3a) Migration: a v0.1.83-shape entry (pointer + copied name,
     detail, and category index) converts to the pure pointer and
     renders identically. */
  const legacy = { id: "gate-legacy", name: "KROGER LOWFAT PLAIN YOGURT 32OZ",
    detail: F.catLine("Yogurt", "Yogurt - Non/Low Fat"), verdict: "yes", qty: 2, st: "IL",
    ref: { kind: "apl", code: "1111004446", cat: 50 } };
  shopList = [legacy];
  assert(F.migrateListPointers() === true, "migration did not convert the v0.1.83-shape entry");
  pointerShape(legacy, "1111004446", "migrated yogurt");
  assert(legacy.qty === 2 && legacy.verdict === "yes", "migration lost shopper data (qty/verdict)");
  extras = await F.resolveListExtras();
  assert(extras.get(legacy.id).name === "KROGER LOWFAT PLAIN YOGURT 32OZ",
    "migrated entry does not render the same name as before migration");
  assert(F.listEntryBarcode(legacy) === "1111004446", "migrated entry shows no barcode");
  /* (3b) Migration: an entry the pre-v0.1.83 resolver clobbered (ref
     rewritten to browse indices, number gone) heals from the unique
     exact-name match, then converts to the pointer. */
  const hurt = { id: "gate-hurt", name: "Kroger 100% Whole Wheat Bagels 20oz",
    detail: F.catLine("Bread/Whole Grains", "Whole Wheat Bagel"), verdict: "yes", qty: 1, st: "IL",
    ref: { kind: "browse", gi: 0, ii: 0 } };
  shopList = [hurt];
  await F.resolveListExtras();
  pointerShape(hurt, "1111000923", "healed bagels");
  assert(F.listEntryBarcode(hurt) === "1111000923", "healed bagels entry shows no barcode");
  /* (3c) A name shared by more than one product is NOT converted to a
     guessed pointer. */
  const byDesc = new Map();
  for (const [code, v] of Object.entries(apl.codes)) {
    if (!byDesc.has(v[0])) byDesc.set(v[0], []);
    byDesc.get(v[0]).push(code);
  }
  const dup = [...byDesc.entries()].find(([, cs]) => cs.length > 1);
  assert(dup, "apl-il.json: expected at least one description shared by two codes");
  const dupParts = apl.cats[apl.codes[dup[1][0]][1]].split("||");
  const ambiguous = { id: "gate-dup", name: dup[0], detail: F.catLine(dupParts[0], dupParts[1]),
    verdict: "yes", qty: 1, st: "IL", ref: { kind: "browse", gi: 0, ii: 0 } };
  shopList = [ambiguous];
  await F.resolveListExtras();
  assert(!(ambiguous.ref && ambiguous.ref.kind === "apl"),
    `ambiguous name "${dup[0]}" was converted to a guessed pointer`);
  assert(F.listEntryBarcode(ambiguous) === "", "ambiguous entry shows a guessed barcode");
  /* (4) Dangling pointer: the number has left the state's pack. The
     row keeps the number, is flagged dangling (renderList swaps the
     buy-this badge for the neutral check badge), shows the
     not-in-the-current-list note, and no remembered product name. */
  const goneCode = "555555555555";
  assert(!apl.codes[goneCode], "test premise broken: the dangling-test code is in the IL pack");
  const gone = { id: "gate-gone", verdict: "yes", qty: 1, st: "IL", ref: { kind: "apl", code: goneCode } };
  shopList = [gone];
  extras = await F.resolveListExtras();
  const gx = extras.get(gone.id);
  assert(gx && gx.dangling === true, "dangling pointer was not flagged dangling");
  assert(gx.name === "barcodeWord " + goneCode,
    `dangling row must label itself with the number alone (got ${JSON.stringify(gx.name)})`);
  assert(gx.detail === "listGoneNote",
    `dangling row must carry the not-in-current-list note (got ${JSON.stringify(gx.detail)})`);
  assert(!gx.href && !gx.guidance, "dangling row kept a tap-through or guidance from a stale record");
  const rlStart = appJs.indexOf("async function renderList");
  const rlEnd = appJs.indexOf("function showClearAsk", rlStart);
  assert(rlStart > -1 && rlEnd > rlStart, "renderList not found in app.js");
  assert(appJs.slice(rlStart, rlEnd).includes('ex.dangling ? "check" : c.verdict'),
    "renderList does not swap a dangling row's badge to the neutral check badge");
  /* The note itself, both languages (str-parity covers key parity;
     this pins that both tables carry real text, not the key). */
  assert(appJs.includes("listGoneNote: \"This item is not in the {state} barcode list anymore."),
    "EN dangling note missing from STR");
  assert(appJs.includes("listGoneNote: \"Este artículo ya no está en la lista de códigos de barras de {state}."),
    "ES dangling note missing from STR");
  /* (5) A browse entry is a pure pointer too, stays barcode-free, and
     resolves its display from the browse pack. */
  const browseEntry = F.listEntryForItem(browse.groups[4], browse.groups[4].items[2], 4, 2);
  assert(browseEntry.name === undefined && browseEntry.detail === undefined,
    "listEntryForItem still copies the browse item's name/detail into the entry");
  assert(browseEntry.ref && browseEntry.ref.kind === "browse", "browse entry lost its pointer ref");
  browseEntry.id = "gate-browse";
  shopList = [browseEntry];
  extras = await F.resolveListExtras();
  assert(extras.get(browseEntry.id) && extras.get(browseEntry.id).name === browse.groups[4].items[2].name,
    "browse pointer did not resolve its name from the browse pack");
  assert(F.listEntryBarcode(browseEntry) === "", "a browse entry must show no barcode");
  /* Browse indices are positions in the entry's OWN state pack: the
     same indices in Wisconsin's pack name a different food ("Hot
     Cereals (named brands)" vs Illinois' "Yogurt"), so a pointer
     entry viewed under another state must still resolve to its home
     food, never to whatever sits at those indices elsewhere. */
  const awayEntry = F.listEntryForItem(browse.groups[4], browse.groups[4].items[2], 4, 2);
  awayEntry.id = "gate-away";
  stateCode = "WI";
  shopList = [awayEntry];
  extras = await F.resolveListExtras();
  assert(extras.get(awayEntry.id) && extras.get(awayEntry.id).name === "Yogurt",
    `browse pointer resolved against the wrong state's pack (got ${extras.get(awayEntry.id) && JSON.stringify(extras.get(awayEntry.id).name)})`);
  stateCode = "IL";
  /* A legacy browse snapshot (name/detail + ref) converts too. */
  const legacyBrowse = { id: "gate-lb", name: browse.groups[4].items[2].name,
    detail: "Dairy", verdict: "check", qty: 1, st: "IL", ref: { kind: "browse", gi: 4, ii: 2 } };
  shopList = [legacyBrowse];
  assert(F.migrateListPointers() === true, "migration did not convert the legacy browse snapshot");
  assert(legacyBrowse.name === undefined && legacyBrowse.detail === undefined,
    "legacy browse entry kept its copied name/detail after migration");
  /* Add-merge identity: the same pointer added twice merges; two
     different pointers never merge just because neither stores a
     name. */
  assert(F.sameListEntry(entryFromCheck("1111000923"), entryFromCheck("1111000923")),
    "the same barcode hit added twice would not merge");
  assert(!F.sameListEntry(entryFromCheck("1111000923"), entryFromCheck("1111004446")),
    "two different barcode hits would merge");
  assert(!F.sameListEntry(entryFromCheck("1111000923"), browseEntry),
    "an APL pointer and a browse pointer would merge (both nameless)");
  return "entries are pure pointers; display resolves from the packs; migration heals/converts without guessing; dangling pointers degrade honestly";
});

/* 16. Help page (v0.1.85, Bill 2026-12-16) — help is its own view,
       About's sibling: how to use each tool, what the verdicts mean,
       common questions, the not-part-of-WIC line, and ONE small
       problem-report section. The report is a mailto composed at tap
       time (buildReportMailto): fill-in prompts plus an auto-filled
       details block (app version, state, language, friendly device
       line, screen size, home-screen installed, online/offline). The
       app itself collects nothing — no form, no inputs, and card
       numbers/PINs are never asked for. This gate extracts the app's
       own STR table and mailto builders and runs them, so it fails if
       the view, the wiring, or the draft regress. The device line is
       pinned to the v0.1.86 correction: family + browser only, never
       a UA-parsed OS version (Safari caps the token — it read "iOS
       18" on a phone running iOS 26.3); an Android version may come
       only from Client Hints, and the raw UA rides along labeled as
       browser-reported. */
gateAsync("help-page", async () => {
  const extractFn = (name) => {
    let start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    if (appJs.slice(start - 6, start) === "async ") start -= 6; // keep the async keyword (androidVersionFromHints)
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  /* The real STR table, sliced whole (its closing "};" sits at column
     0, the same anchor the str-parity gate relies on). */
  const strStart = appJs.indexOf("const STR = {");
  assert(strStart > -1, "STR not found in app.js");
  const strEnd = appJs.indexOf("\n};", strStart);
  assert(strEnd > strStart, "STR end not found in app.js");
  const STR = eval(appJs.slice(strStart, strEnd + 3) + "\n;STR;");
  /* The globals the extracted builders read, stubbed the way the
     list-pointer-model gate stubs its own. */
  let lang = "en";
  let stateCode = "IL";
  const STATES = { IL: { tier: 1, name: "Illinois" } };
  const APP_VERSION = version;
  const dataTag = "import-2026-12-16-test";
  let standalone = true;
  const isStandalone = () => standalone;
  const navigator = {
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1",
    onLine: true
  };
  const window = { innerWidth: 390, innerHeight: 844, screen: { width: 390, height: 844 } };
  const t = (key, vars) => {
    let s = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
    if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
    return s;
  };
  const F = eval(extractFn("reportDeviceLine") + "\n" + extractFn("androidVersionFromHints") + "\n" + extractFn("buildReportMailto") +
    "\n;({ reportDeviceLine, androidVersionFromHints, buildReportMailto });");
  /* Routing + footer wiring. */
  assert(appJs.includes('if (parts[0] === "help") return renderHelp();'),
    "route() does not dispatch #/help to renderHelp");
  assert(appJs.includes('parts[0] !== "help"'),
    "route() does not exempt Help from the pick-a-state-first bounce");
  const html = readFileSync("index.html", "utf8");
  assert(html.includes('href="#/about" id="foot-about"'), "footer About link missing from index.html");
  assert(html.includes('href="#/help" id="foot-help"'), "footer Help link missing from index.html");
  assert(appJs.includes('getElementById("foot-help")') && appJs.includes('t("helpLink")'),
    "setChrome does not label the footer Help link");
  /* Footer on EVERY view (Bill, 2026-12-16): one shared footer, no
     per-view minimal variant. The footer is static HTML in index.html
     outside #view, so the only way a view could lack it was the old
     switch that hid its lines on non-home views — that switch must be
     gone from both the JS and the CSS, leaving every view's render
     path ending at the same full footer with both links. */
  /* Footer shape (Bill, 2026-12-16): ONE tight row of columns — the
     simple disclaimer on the left, the About/Help pill buttons on
     the right, nothing else. Versions live on the About page
     (aboutVersionsLine) and in the report email, never in the
     footer: no foot-data element, no version writing in setChrome. */
  const footOrder = ['id="foot-disclaimer"', 'id="foot-about"']
    .map((s) => html.indexOf(s));
  assert(footOrder.every((i) => i > -1) && footOrder[1] > footOrder[0],
    "footer row is not disclaimer-then-buttons");
  assert(html.includes('class="foot-row"') && !html.includes('id="foot-data"') && !html.includes('id="foot-ver"'),
    "footer still carries a details/version element");
  assert(!appJs.includes('getElementById("foot-data")') && appJs.includes("function aboutVersionsLine()") &&
    appJs.includes('t("reportDetailData")'),
    "versions are not living on the About page and in the report email");
  assert(STR.en.disclaimer === "Covered Cart is a free helper, not part of WIC. The store register is the final word." &&
    STR.en.dataTier1 === "{state} barcode list ({date})" && STR.en.dataTier2 === "{state} food list ({date})",
    "footer strings are not the concise forms");
  /* Footer presentation (Bill, 2026-12-16): About/Help are pill
     buttons in the header My List pill's family (foot-btn class on
     both links), and the footer floats sticky at the bottom of the
     screen like the header floats at the top. (The sticky CSS
     assertion sits below, after styles.css is read.) */
  assert(html.includes('class="foot-btn" href="#/about"') && html.includes('class="foot-btn" href="#/help"'),
    "footer About/Help links are not foot-btn buttons");
  assert(!appJs.includes("setFooter"), "app.js still switches the footer per view (setFooter)");
  assert(!appJs.includes('toggle("minimal"'), "app.js still toggles a minimal footer class");
  const css = readFileSync("styles.css", "utf8");
  assert(!css.includes(".foot.minimal"), "styles.css still hides footer parts on non-home views (.foot.minimal)");
  assert(css.includes(".foot-btn") && /\.foot\s*\{[^}]*position:\s*fixed;[^}]*bottom:\s*0/.test(css),
    "footer is not fixed tight at the bottom, or the foot-btn style is missing");
  assert(appJs.includes("function syncFootSpace()") && appJs.includes('document.body.style.paddingBottom'),
    "app.js does not reserve the fixed footer's measured height at the page end (syncFootSpace)");
  /* Link labels (Bill, 2026-12-16): the About LINK label is just
     "About" / "Acerca de". The About page's own heading keeps the
     long title — a separate string (aboutTitle), deliberately
     untouched. The Help label stays "Help" / "Ayuda". */
  assert(STR.en.aboutLink === "About" && STR.es.aboutLink === "Acerca de",
    `footer About link label is not the short form (EN "${STR.en.aboutLink}", ES "${STR.es.aboutLink}")`);
  assert(STR.en.aboutTitle === "About Covered Cart" && STR.es.aboutTitle === "Acerca de Covered Cart",
    "the About page heading changed — only the link label was to shorten");
  assert(STR.en.helpLink === "Help" && STR.es.helpLink === "Ayuda",
    "footer Help link label is not Help/Ayuda");
  /* The view itself: every section present, verdict badges reused (not
     retyped), the report button wired to the tap-time builder, and no
     form or input anywhere in it — nothing is collected in-app. */
  const rhStart = appJs.indexOf("function renderHelp(");
  const rhEnd = appJs.indexOf("function reportDeviceLine(", rhStart);
  assert(rhStart > -1 && rhEnd > rhStart, "renderHelp not found in app.js");
  const rhBody = appJs.slice(rhStart, rhEnd);
  for (const frag of ['t("helpWhat")', 't("helpCheckHow")', 't("helpSearchHow")', 't("helpBrowseHow")',
      't("helpListHow")', 'verdictBadge("yes")', 'verdictBadge("check")', 'verdictBadge("no")',
      't("registerFinal")', 't("helpWic")', 't("reportIntro")', 't("reportTransparency")',
      't("reportWarn")', 't("reportBtn")', 't("reportOrWrite")', "help@coveredcart.com",
      'id="help-report-btn"', "buildReportMailto(", "androidVersionFromHints()"]) {
    assert(rhBody.includes(frag), `renderHelp does not use ${frag}`);
  }
  for (let i = 1; i <= 6; i++) {
    assert(rhBody.includes(`t("helpQ${i}")`) && rhBody.includes(`t("helpA${i}")`),
      `renderHelp is missing FAQ pair ${i}`);
  }
  assert(!rhBody.includes("<form") && !rhBody.includes("<input"),
    "renderHelp contains a form or input — the report must be a mailto, never an in-app collection");
  /* About carries the cross-link to Help, and nothing else changed
     there: the five disclosure cards still render. */
  const raStart = appJs.indexOf("function renderAbout(");
  const raEnd = appJs.indexOf("function renderHelp(", raStart);
  assert(raStart > -1 && raEnd > raStart, "renderAbout not found in app.js");
  const raBody = appJs.slice(raStart, raEnd);
  assert(raBody.includes('href="#/help"') && raBody.includes('t("aboutHelpQ")') && raBody.includes('t("aboutHelpLink")'),
    "renderAbout does not cross-link to the Help page");
  for (const k of ["aboutMade", "aboutRegister", "aboutData", "aboutAnalytics", "aboutPrivacy"]) {
    assert(raBody.includes(`t("${k}")`), `renderAbout lost its ${k} card`);
  }
  /* The report-section wording, both languages: real sentences, and
     the two safety lines pinned (str-parity covers key parity only). */
  const helpKeys = ["helpLink", "helpTitle", "aboutHelpQ", "aboutHelpLink", "helpWhatTitle", "helpWhat",
    "helpToolsTitle", "helpCheckHow", "helpSearchHow", "helpBrowseHow", "helpListHow",
    "helpAnswersTitle", "helpYesMeans", "helpCheckMeans", "helpNoMeans", "helpFaqTitle",
    "helpWicTitle", "helpWic", "helpReportTitle", "reportIntro", "reportTransparency", "reportBtn",
    "reportOrWrite", "reportWarn", "reportSubject", "reportPrompt1", "reportPrompt2", "reportPrompt3",
    "reportPrompt4", "reportDetailsHead", "reportDetailVersion", "reportDetailData", "reportDetailState", "reportDetailLang",
    "reportDetailDevice", "reportDetailScreen", "reportDetailInstalled", "reportDetailOnline",
    "reportYes", "reportNo", "reportOnline", "reportOffline", "reportNoState", "reportLangEn", "reportLangEs",
    "reportDetailUa"];
  for (let i = 1; i <= 6; i++) helpKeys.push("helpQ" + i, "helpA" + i);
  for (const L of ["en", "es"]) {
    for (const k of helpKeys) {
      assert(typeof STR[L][k] === "string" && STR[L][k].trim().length > 0 && STR[L][k] !== k,
        `STR.${L}.${k} is missing or empty`);
    }
    assert(STR[L].reportTransparency.length > 60, `STR.${L}.reportTransparency is too thin to be the transparency line`);
    assert(STR[L].reportWarn.includes("PIN"), `STR.${L}.reportWarn does not carry the card/PIN warning`);
  }
  assert(STR.en.reportWarn === "Please do not send your WIC card number or PIN. We never need it.",
    "EN card/PIN warning wording changed");
  assert(STR.en.reportTransparency.includes("Nothing is sent until you send"),
    "EN transparency line lost the nothing-is-sent promise");
  /* The friendly device line (v0.1.86 correction, Bill 2026-12-16):
     family + browser ONLY — never an OS version from the UA string.
     Safari caps the iOS token: the sample below is an iOS 26 Safari
     agent carrying a capped "OS 18_6" token (the phone it came from
     runs iOS 26.3), and desktop OS tokens are frozen too. The line
     must come out as "iPhone · Safari" with no number anywhere. */
  navigator.userAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
  assert(F.reportDeviceLine("") === "iPhone · Safari",
    `iPhone line must be family + browser only: ${F.reportDeviceLine("")}`);
  assert(!/\d/.test(F.reportDeviceLine("")),
    "the iPhone device line carries a number — an OS version leaked from the UA");
  navigator.userAgent = "Mozilla/5.0 (iPad; CPU OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
  assert(F.reportDeviceLine("") === "iPad · Safari" && !/\d/.test(F.reportDeviceLine("")),
    `iPad line must be family + browser only: ${F.reportDeviceLine("")}`);
  navigator.userAgent = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";
  assert(F.reportDeviceLine("") === "Mac · Safari" && !/\d/.test(F.reportDeviceLine("")),
    `Mac line must be family + browser only: ${F.reportDeviceLine("")}`);
  /* Android: no version without Client Hints; a hints value — and
     only that value — may add it. (The Android UA string carries a
     version too; it must NOT be used.) */
  navigator.userAgent = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
  assert(F.reportDeviceLine("") === "Android · Chrome",
    `Android line without hints must carry no version: ${F.reportDeviceLine("")}`);
  assert(F.reportDeviceLine("14") === "Android 14 · Chrome",
    `Android line with a hints version parsed wrong: ${F.reportDeviceLine("14")}`);
  navigator.userAgent = "Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/23.0 Chrome/115.0.0.0 Mobile Safari/537.36";
  assert(F.reportDeviceLine("").includes("Samsung Internet") && !/\d/.test(F.reportDeviceLine("")),
    `Samsung line parsed wrong: ${F.reportDeviceLine("")}`);
  navigator.userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0";
  assert(F.reportDeviceLine("") === "Windows · Edge" && !/\d/.test(F.reportDeviceLine("")),
    `Windows line must be family + browser only: ${F.reportDeviceLine("")}`);
  navigator.userAgent = "SomeOddAgent/1.0";
  assert(F.reportDeviceLine("") === "SomeOddAgent/1.0",
    "an unrecognized agent must fall back to the raw user-agent string");
  /* The hints lookup itself: only Android + a real platformVersion
     value yields a version; everything else yields "". */
  navigator.userAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
  assert((await F.androidVersionFromHints()) === "", "an iPhone must never yield a hints version");
  navigator.userAgent = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
  assert((await F.androidVersionFromHints()) === "", "Android without userAgentData must yield no version");
  navigator.userAgentData = { getHighEntropyValues: async () => ({ platformVersion: "14.0.0" }) };
  assert((await F.androidVersionFromHints()) === "14", "a hints platformVersion of 14.0.0 must yield Android 14");
  navigator.userAgentData = { getHighEntropyValues: async () => ({}) };
  assert((await F.androidVersionFromHints()) === "", "an empty hints result must yield no version");
  navigator.userAgentData = { getHighEntropyValues: async () => { throw new Error("nope"); } };
  assert((await F.androidVersionFromHints()) === "", "a failing hints call must yield no version, not throw");
  delete navigator.userAgentData;
  /* The composed draft, EN: prompts + the full details block,
     including the raw user-agent line, honestly labeled. */
  navigator.userAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
  const href = F.buildReportMailto("");
  assert(href.startsWith("mailto:help@coveredcart.com?subject="),
    `report draft does not address help@coveredcart.com: ${href.slice(0, 60)}`);
  const [subjectPart, bodyPart] = href.slice("mailto:help@coveredcart.com?subject=".length).split("&body=");
  assert(decodeURIComponent(subjectPart) === STR.en.reportSubject, "EN subject is not the localized report subject");
  const body = decodeURIComponent(bodyPart);
  for (let i = 1; i <= 4; i++) {
    assert(body.includes(STR.en["reportPrompt" + i]), `EN draft is missing prompt ${i}`);
  }
  for (const frag of [APP_VERSION, "Illinois", "English", "iPhone · Safari", "390 × 844",
      STR.en.reportDetailsHead, STR.en.reportYes, STR.en.reportOnline,
      STR.en.reportDetailData + ": import-2026-12-16-test",
      STR.en.reportDetailUa + ": " + navigator.userAgent]) {
    assert(body.includes(frag), `EN draft details block is missing "${frag}"`);
  }
  assert(!body.includes("iOS 18") && !body.includes("iOS 26"),
    "the draft states an iOS version — the capped UA token must never be presented as the device line");
  /* An Android draft built with a hints version carries it; the raw
     UA line is present there too. */
  navigator.userAgent = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36";
  const androidBody = decodeURIComponent(F.buildReportMailto("14").split("&body=")[1]);
  assert(androidBody.includes(STR.en.reportDetailDevice + ": Android 14 · Chrome"),
    "the Android draft does not carry the hints-reported version");
  assert(androidBody.includes(STR.en.reportDetailUa + ": " + navigator.userAgent),
    "the Android draft is missing the raw user-agent line");
  navigator.userAgent = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
  /* Offline + not installed flip their detail lines honestly. */
  navigator.onLine = false; standalone = false;
  const offBody = decodeURIComponent(F.buildReportMailto("").split("&body=")[1]);
  assert(offBody.includes(STR.en.reportOffline) && offBody.includes(STR.en.reportDetailInstalled + ": " + STR.en.reportNo),
    "offline/not-installed state did not reach the draft");
  navigator.onLine = true; standalone = true;
  /* No state picked yet: the draft says so instead of naming one. */
  stateCode = null;
  const noStateBody = decodeURIComponent(F.buildReportMailto("").split("&body=")[1]);
  assert(noStateBody.includes(STR.en.reportNoState), "draft with no state picked does not say so");
  stateCode = "IL";
  /* The same draft in Spanish: localized subject, prompts, and detail
     labels — and none of the English prompts leak through. */
  lang = "es";
  const hrefEs = F.buildReportMailto("");
  const [subjectEs, bodyEsEnc] = hrefEs.slice("mailto:help@coveredcart.com?subject=".length).split("&body=");
  assert(decodeURIComponent(subjectEs) === STR.es.reportSubject, "ES subject is not the localized report subject");
  const bodyEs = decodeURIComponent(bodyEsEnc);
  for (let i = 1; i <= 4; i++) {
    assert(bodyEs.includes(STR.es["reportPrompt" + i]), `ES draft is missing prompt ${i}`);
    assert(!bodyEs.includes(STR.en["reportPrompt" + i]), `ES draft leaked English prompt ${i}`);
  }
  for (const frag of ["Illinois", "español", STR.es.reportDetailsHead, STR.es.reportDetailVersion + ": " + APP_VERSION]) {
    assert(bodyEs.includes(frag), `ES draft details block is missing "${frag}"`);
  }
  lang = "en";
  return "Help view renders EN+ES with all sections; one shared footer carries About + Help on every view (no per-view minimal variant); link labels are About/Acerca de + Help/Ayuda with the About heading untouched; the tap-time mailto draft carries prompts + version/state/language/device/screen/installed/online + the raw browser-reported UA line in both languages, and the friendly device line never states a UA-parsed OS version (Android version only from Client Hints); no form collects anything";
});

/* 18. Save placement (v0.1.88, Bill 2026-12-16) — the corrected
       model, in Bill's words: "The add to home page would live on the
       main page where it currently is until done or dismissed. The
       long term details about it live in the about and help pages."
       So the HOME CARD IS UNTOUCHED (shows until installed or
       dismissed, ✕ and all), the footer's Save link is gone, the
       standalone #/save view is retired (its route redirects to
       About), and About + Help each carry a permanent save DETAILS
       section: explainer + platform steps, the real install button
       while the browser offers a prompt, the already-saved note once
       installed — and no ✕ anywhere in it, because dismissal belongs
       to the home card only and never hides these details. In Help
       the section sits before the report section, which stays last;
       in About it sits after the privacy card, before the Help
       cross-link. This gate drives the app's own render functions
       through a stub DOM across the states that matter. */
gateAsync("save-placement", async () => {
  const extractFn = (name) => {
    let start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    if (appJs.slice(start - 6, start) === "async ") start -= 6; // keep the async keyword (promptInstall)
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  /* The real STR table, sliced whole (same anchor as str-parity). */
  const strStart = appJs.indexOf("const STR = {");
  assert(strStart > -1, "STR not found in app.js");
  const strEnd = appJs.indexOf("\n};", strStart);
  assert(strEnd > strStart, "STR end not found in app.js");
  const STR = eval(appJs.slice(strStart, strEnd + 3) + "\n;STR;");
  /* Source-level placement: footer link gone everywhere, the view
     retired, the route a redirect, the home card intact. */
  const html = readFileSync("index.html", "utf8");
  assert(!html.includes('id="foot-save"'), "index.html still carries the footer Save link");
  assert(!appJs.includes("foot-save"), "app.js still references the footer Save link");
  assert(!appJs.includes("function renderSave("), "renderSave still exists — the standalone save view should be retired");
  assert(!appJs.includes("save-view-btn"), "app.js still references the retired view's install button");
  assert(appJs.includes('if (parts[0] === "save") { location.hash = "#/about"; return renderAbout(); }'),
    "route() does not redirect #/save to About");
  const css = readFileSync("styles.css", "utf8");
  assert(!css.includes(".foot-save"), "styles.css still styles the removed footer Save link");
  const homeStart = appJs.indexOf("function renderHome(");
  const homeEnd = appJs.indexOf("function renderStore(", homeStart);
  assert(homeStart > -1 && homeEnd > homeStart, "renderHome not found in app.js");
  const homeBody = appJs.slice(homeStart, homeEnd);
  assert(homeBody.includes('id="save-slot"') && homeBody.includes("saveCardHtml()") && homeBody.includes("wireSaveCard()"),
    "renderHome lost the save card slot or its wiring — the home card must stay exactly as it was");
  /* Stub DOM + globals, the way the other async gates stub theirs. */
  const makeDocument = () => {
    const els = new Map();
    const mk = (id) => ({
      id, innerHTML: "", textContent: "", hidden: false, value: "", listeners: {},
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      querySelector() { return null; },
      classList: { add() {}, remove() {}, toggle() {} },
      setAttribute() {}, focus() {},
    });
    return { getElementById(id) { if (!els.has(id)) els.set(id, mk(id)); return els.get(id); } };
  };
  let document = makeDocument();
  let view = document.getElementById("view");
  let lang = "en";
  let stateCode = "IL";
  const STATES = { IL: { tier: 1, name: "Illinois", sourceDate: "October 2026" } };
  const WIC_CLINICS = {};
  let prefs = { installed: false, saveDismissed: false };
  const savePrefs = () => {};
  let standalone = false;
  const window = { matchMedia: () => ({ matches: standalone }), navigator: {}, scrollTo() {} };
  const navigator = { userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" };
  let deferredInstallPrompt = null;
  let deferredInstallPromptUsed = false;
  const SHARE_GLYPH = "";
  const focusTitle = () => {};
  const t = (key, vars) => {
    let s = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
    if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
    return s;
  };
  const APP_VERSION = "v0.0.0-test";
  const STAGE = "";
  let dataTag = "import-2026-12-16-test";
  let dataManifestLabel = null;
  const monthsSrc = appJs.slice(appJs.indexOf("const MONTHS_EN"), appJs.indexOf("function dataLabelFor"));
  const names = ["esc", "isStandalone", "isIOSDevice", "isAndroidDevice", "saveCardShouldShow",
    "saveStepsHtml", "saveCardHtml", "saveSectionHtml", "wireSaveSection", "promptInstall",
    "verdictBadge", "aboutVersionsLine", "dataLabelFor", "renderAbout", "renderHelp"];
  const F = eval(monthsSrc + "\n" + names.map(extractFn).join("\n") +
    "\n;({ saveCardShouldShow, saveCardHtml, renderAbout, renderHelp });");
  const reset = () => {
    prefs = { installed: false, saveDismissed: false };
    standalone = false;
    deferredInstallPrompt = null;
    lang = "en";
  };
  const renderBoth = () => {
    F.renderAbout();
    const about = view.innerHTML;
    F.renderHelp();
    const help = view.innerHTML;
    return { about, help };
  };
  /* Default state: not installed, not dismissed, no prompt offered
     yet — both pages show the full details (explainer + steps), no
     install button, and NO ✕. */
  reset();
  let pair = renderBoth();
  for (const [name, body] of [["About", pair.about], ["Help", pair.help]]) {
    assert(body.includes(STR.en.saveTitle), `${name}: save section title missing`);
    assert(body.includes(STR.en.saveBenefit), `${name}: save section explainer missing`);
    assert(body.includes(STR.en.saveDesktopNote), `${name}: save section steps missing`);
    assert(!body.includes('id="save-close"'), `${name}: save section carries a dismiss ✕ — dismissal belongs to the home card only`);
    assert(!body.includes('id="save-action"'), `${name}: install button shown before the browser offered a prompt`);
  }
  /* Placement: About — after the privacy card, before the Help
     cross-link (which stays). Help — before the report section,
     whose heading remains the page's last h2. */
  assert(pair.about.indexOf(STR.en.aboutPrivacy) < pair.about.indexOf(STR.en.saveTitle) &&
         pair.about.indexOf(STR.en.saveTitle) < pair.about.indexOf(STR.en.aboutHelpQ),
    "About: save section is not between the privacy card and the Help cross-link");
  assert(pair.about.includes('href="#/help"'), "About lost its Help cross-link");
  /* Versions live on About (Bill, 2026-12-16), in their own titled
     "Current version" card (Bill, 2026-12-17): the rendered page
     carries the app version line and our food data version line
     (the date WE last published our files), under the section
     heading, with the plain-language note separating our date from
     the state's own list date. */
  assert(pair.about.includes("Covered Cart v0.0.0-test") && pair.about.includes("Food data version: December 16, 2026"),
    "About does not carry the versions lines (app version + food data version)");
  assert(pair.about.includes(STR.en.currentVersion) && pair.about.includes(STR.en.versionsDatesNote),
    "About versions are not presented as the titled Current version card with its dates note");
  assert(pair.help.indexOf(STR.en.saveTitle) < pair.help.indexOf(STR.en.helpReportTitle),
    "Help: save section does not precede the report section");
  const lastH2 = pair.help.slice(pair.help.lastIndexOf("<h2>"));
  assert(lastH2.includes(STR.en.helpReportTitle), "Help: the report section is no longer the last section");
  /* The home card in the same state: untouched, ✕ and all. */
  assert(F.saveCardShouldShow() === true, "saveCardShouldShow is false in the default state");
  const card = F.saveCardHtml();
  assert(card.includes('id="save-card"') && card.includes('id="save-close"') && card.includes('id="save-action"'),
    "the home save card lost its card, close button, or action button");
  /* Dismissed: the home card hides — and the About/Help details
     REMAIN (dismissal belongs to the home card only). */
  prefs.saveDismissed = true;
  assert(F.saveCardShouldShow() === false, "a dismissed home card should not show");
  assert(F.saveCardHtml() === "", "a dismissed home card still renders");
  pair = renderBoth();
  assert(pair.about.includes(STR.en.saveDesktopNote) && pair.help.includes(STR.en.saveDesktopNote),
    "dismissing the home card hid the About/Help save details — they must stay reachable");
  /* A live install prompt: both sections gain the real button. */
  reset();
  deferredInstallPrompt = { prompt() {}, userChoice: Promise.resolve({ outcome: "dismissed" }) };
  pair = renderBoth();
  assert(pair.about.includes('id="save-action"') && pair.about.includes(STR.en.saveBtn),
    "About: no real install button while the browser offers a prompt");
  assert(pair.help.includes('id="save-action"') && pair.help.includes(STR.en.saveBtn),
    "Help: no real install button while the browser offers a prompt");
  /* Installed: both sections shrink to the already-saved note — real
     text, no button, no steps pitch — and the home card is gone. */
  reset();
  prefs.installed = true;
  pair = renderBoth();
  for (const [name, body] of [["About", pair.about], ["Help", pair.help]]) {
    assert(body.includes(STR.en.saveAlready), `${name}: installed state does not show the already-saved note`);
    assert(!body.includes('id="save-action"'), `${name}: installed state still shows an install button`);
    assert(!body.includes(STR.en.saveDesktopNote), `${name}: installed state still shows the steps pitch`);
  }
  assert(F.saveCardHtml() === "", "the home card renders when the app is installed");
  /* Running standalone counts as installed for the section. */
  reset();
  standalone = true;
  pair = renderBoth();
  assert(pair.about.includes(STR.en.saveAlready) && pair.help.includes(STR.en.saveAlready),
    "a standalone run does not show the already-saved note in About/Help");
  /* Spanish: the section renders from the ES table on both pages. */
  reset();
  lang = "es";
  pair = renderBoth();
  assert(pair.about.includes(STR.es.saveTitle) && pair.about.includes(STR.es.saveDesktopNote),
    "About: the ES save section is missing or untranslated");
  assert(pair.help.includes(STR.es.saveBenefit) && pair.help.includes(STR.es.saveTitle),
    "Help: the ES save section is missing or untranslated");
  lang = "en";
  return "home card untouched (shows until installed/dismissed, ✕ intact); footer Save link and the #/save view are gone, #/save redirects to About; About + Help carry the permanent save details (explainer + steps, real install button while a prompt is offered, already-saved note once installed or standalone, no ✕), still present after the home card is dismissed; About places it after privacy before the Help cross-link, Help keeps the report section last; EN + ES";
});

/* 17. Live search (v0.1.87, Bill 2026-12-16) — Search Foods answers
       as the shopper types and Check an Item answers as digits are
       typed, under Bill's hard rule: NEVER a verdict for a partial
       number. This gate extracts the app's own render/run functions
       and drives them through a stub DOM with simulated typing
       (keystroke bursts, pauses, edits) against the real Illinois
       packs:
       (1) the bagels barcode 1111000923 shows NO verdict at any
           partial length — including a PAUSE at 1111/11110, which are
           PLU-length but begin 681 listed barcodes, so they are
           partial numbers, not sticker numbers — and the hit at full
           length;
       (2) a complete unlisted code (036632002021) shows the miss WITH
           its close-numbers suggestions; a pause at 6 digits is
           neutral;
       (3) a sticker number (4011) shows the produce answer only once
           complete — its 1–3 digit prefixes show nothing — because no
           listed barcode begins with it;
       (4) live Search results are byte-identical to the Search
           button's results for the standing regression queries,
           because both paths call the same runSearch — and clearing
           the box restores the empty pre-search state;
       (5) editing the digits after a verdict clears it back to
           neutral on the keystroke itself, before any timer fires. */
gateAsync("live-search", async () => {
  const extractFn = (name) => {
    let start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    if (appJs.slice(start - 6, start) === "async ") start -= 6; // keep the async keyword
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  const constLine = (name) => {
    const start = appJs.indexOf(`const ${name} =`);
    assert(start > -1, `${name} not found in app.js`);
    return appJs.slice(start, appJs.indexOf("\n", start));
  };
  /* The real STR table (same whole-table slice the help gate uses). */
  const strStart = appJs.indexOf("const STR = {");
  const strEnd = appJs.indexOf("\n};", strStart);
  assert(strStart > -1 && strEnd > strStart, "STR not found in app.js");
  const STR = eval(appJs.slice(strStart, strEnd + 3) + "\n;STR;");
  const conceptsStart = appJs.indexOf("const CONCEPTS =");
  const conceptsEnd = appJs.indexOf("\n];", conceptsStart);
  assert(conceptsStart > -1 && conceptsEnd > conceptsStart, "CONCEPTS not found in app.js");
  const conceptsSrc = appJs.slice(conceptsStart, conceptsEnd + 3);
  /* A minimal stub DOM: persistent per-id elements that record their
     listeners, so the gate can fire real input events at the app's
     own wiring. */
  function makeDocument() {
    const els = new Map();
    const mk = (id) => ({
      id, value: "", innerHTML: "", textContent: "", listeners: {},
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      querySelectorAll() { return []; },
      querySelector() { return null; },
      classList: { add() {}, remove() {}, toggle() {} },
      setAttribute() {}, focus() {},
    });
    return { getElementById(id) { if (!els.has(id)) els.set(id, mk(id)); return els.get(id); } };
  }
  /* The globals the extracted functions read, stubbed the way the
     other async gates stub theirs. Sequence counters are NOT reset
     between scenarios — they are monotonic in the app too. */
  let lang = "en";
  let stateCode = "IL";
  const STATES = { IL: { tier: 1, name: "Illinois" } };
  let document = makeDocument();
  let view = document.getElementById("view");
  const window = { scrollTo() {} };
  let pendingCode = null;
  let searchSeq = 0;
  let searchDebounce = null;
  let checkDebounce = null;
  let checkLiveSeq = 0;
  const LIST_MARK = "";
  const toggleScan = () => {};
  const currentStore = () => null;
  const aplSearchIdx = new WeakMap();
  const browseSearchIdx = new WeakMap();
  const aplIl = readJson("data/apl-il.json");
  const browseIl = readJson("data/browse-il.json");
  const loadApl = async () => aplIl;
  const loadBrowse = async () => browseIl;
  const names = ["t", "esc", "normalizeCode", "catLine", "lookupIL", "similarByCode",
    "codeCouldGrow", "checkCompleteness", "onCodeInput", "liveCheck", "runILCheck", "renderCheck",
    "lev", "normSearchText", "searchTokens", "tokensAllIn", "aplRankCore", "browseScoreCore",
    "aplSearchIndex", "browseSearchIndex", "matchConcept", "iname", "gname", "isStoreBrand",
    "resultRow", "runSearch", "renderSearch", "focusTitle"];
  const F = eval(constLine("CHECK_DEBOUNCE_MS") + "\n" + constLine("SEARCH_DEBOUNCE_MS") + "\n" +
    conceptsSrc + "\n" + names.map(extractFn).join("\n") +
    "\n;({ renderCheck, renderSearch, runSearch, checkCompleteness });");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const fire = (el, ev) => (el.listeners[ev] || []).slice().forEach((fn) => fn({ target: el, preventDefault() {} }));
  /* Type a string keystroke by keystroke (a burst: the debounce never
     elapses mid-word), asserting the output area stays neutral after
     every single keystroke. */
  const typeInto = (input, text, out, what) => {
    for (const ch of text) {
      input.value += ch;
      fire(input, "input");
      assert(out.innerHTML === "", `${what}: output appeared mid-typing at "${input.value}"`);
    }
  };
  const freshCheck = () => {
    document = makeDocument();
    view = document.getElementById("view");
    pendingCode = null;
    F.renderCheck();
    return { input: document.getElementById("code-input"), out: document.getElementById("check-result") };
  };
  /* Test premises against the real pack (fail loudly if data moves). */
  assert(aplIl.codes["1111000923"], "premise: the bagels barcode left the IL pack");
  assert(!aplIl.codes["36632002021"], "premise: the miss-test code joined the IL pack");
  assert(aplIl.codes["36632002020"], "premise: the miss-test code lost its listed twin (no suggestions would render)");

  /* (1) Bagels: no verdict at any partial length; the hit at full. */
  let { input, out } = freshCheck();
  typeInto(input, "1111000923", out, "bagels");
  await sleep(700);
  assert(out.innerHTML.includes("verdict-yes") && out.innerHTML.includes("Kroger 100% Whole Wheat Bagels 20oz"),
    "bagels: the complete barcode did not produce the hit verdict live");
  /* (5) Editing the digits clears the verdict on the keystroke. */
  input.value = input.value.slice(0, -1);
  fire(input, "input");
  assert(out.innerHTML === "", "the hit verdict did not clear the moment the digits changed");
  await sleep(700);
  assert(out.innerHTML === "", "a verdict appeared for the edited partial number 111100092");
  /* Pauses at partial lengths are neutral too — 1111 is PLU-length
     but begins listed barcodes, so it is a partial number. */
  ({ input, out } = freshCheck());
  input.value = "1111"; fire(input, "input");
  await sleep(700);
  assert(out.innerHTML === "", "a pause at 1111 (PLU length, barcode prefix) produced a verdict");
  input.value = "11110009"; fire(input, "input");
  await sleep(700);
  assert(out.innerHTML === "", "a pause at 8 digits produced a verdict");

  /* (2) A complete unlisted code: the miss, with suggestions, live. */
  ({ input, out } = freshCheck());
  typeInto(input, "036632002021", out, "miss");
  await sleep(700);
  assert(out.innerHTML.includes("verdict-no"), "the complete unlisted code did not produce the miss verdict live");
  assert(out.innerHTML.includes(STR.en.closeNumbersTitle), "the live miss has no close-numbers suggestions");
  assert(out.innerHTML.includes('data-code="36632002020"'), "the close-numbers suggestions lost the listed twin");
  ({ input, out } = freshCheck());
  input.value = "036632"; fire(input, "input");
  await sleep(700);
  assert(out.innerHTML === "", "a pause at 6 digits produced a verdict");

  /* (3) A sticker number: nothing at 1–3 digits, the produce answer
     at 4 — and growing past it returns to neutral. */
  ({ input, out } = freshCheck());
  typeInto(input, "401", out, "PLU prefixes");
  await sleep(700);
  assert(out.innerHTML === "", "a 3-digit sticker-number prefix produced a result");
  input.value += "1"; fire(input, "input");
  await sleep(700);
  assert(out.innerHTML.includes("verdict-check") && out.innerHTML.includes(STR.en.produceTitle),
    "the complete sticker number 4011 did not produce the produce answer live");
  input.value += "99"; fire(input, "input");
  assert(out.innerHTML === "", "the produce answer did not clear when the number grew");
  await sleep(700);
  assert(out.innerHTML === "", "a verdict appeared for the 6-digit partial number 401199");

  /* (4) Live Search == button Search, byte for byte. */
  const freshSearch = () => {
    document = makeDocument();
    view = document.getElementById("view");
    F.renderSearch();
    return { input: document.getElementById("search-input"), box: document.getElementById("search-results") };
  };
  for (const q of ["Kroger yogurt", "yógur", "kroger zzzqqq"]) {
    let s = freshSearch();
    await F.runSearch(q);
    const submitHtml = s.box.innerHTML;
    assert(submitHtml.length > 0, `the button search for "${q}" rendered nothing`);
    if (q === "Kroger yogurt") assert(submitHtml.includes("Yogurt"), "the Kroger yogurt regression lost its hits");
    s = freshSearch();
    typeInto(s.input, q, s.box, `live search "${q}"`);
    await sleep(600);
    assert(s.box.innerHTML === submitHtml, `live results differ from button results for "${q}"`);
    if (q === "Kroger yogurt") {
      s.input.value = ""; fire(s.input, "input");
      await sleep(600);
      assert(s.box.innerHTML === "", "clearing the search box did not restore the empty pre-search state");
    }
  }
  return "typing the bagels barcode stays neutral at every partial length (incl. paused PLU-length prefixes) and lands the hit at full length; a complete unlisted code lands the miss with close-number suggestions live; sticker number 4011 answers only when complete; live Search is byte-identical to button Search for Kroger yogurt / yógur / a no-match query, and clearing restores the empty state";
});

/* 18. Screener state links (v0.1.89, Bill 2026-12-16) — the states
       the eligibility pre-screener cannot cover (AK and HI use their
       own higher poverty guidelines; DC has no confirmable published
       income figure) no longer lose the home screener link or bounce
       off the screener route. Home shows the link for every state;
       renderScreen shows those states a plain note plus one button
       to their official WIC website (WIC_STATE_SITES) — no questions,
       no limits, no verdict. The two maps must partition all 51
       jurisdictions: every state in exactly one of WIC_CLINICS
       (screener, 48) or WIC_STATE_SITES (fallback, AK/DC/HI). */
gateAsync("screener-state-links", async () => {
  const extractFn = (name) => {
    let start = appJs.indexOf(`function ${name}(`);
    assert(start > -1, `${name} not found in app.js`);
    let depth = 0;
    for (let i = appJs.indexOf("{", start); i < appJs.length; i++) {
      if (appJs[i] === "{") depth++;
      else if (appJs[i] === "}") { depth--; if (!depth) return appJs.slice(start, i + 1); }
    }
    throw new Error(`${name}: unbalanced braces`);
  };
  const extractConst = (name) => {
    const m = appJs.match(new RegExp(`const ${name} = (\\{[\\s\\S]*?\\n\\});`));
    assert(m, `${name} not found in app.js`);
    return eval("(" + m[1] + ")");
  };
  /* The real STR table, sliced whole (same anchor as str-parity). */
  const strStart = appJs.indexOf("const STR = {");
  const strEnd = appJs.indexOf("\n};", strStart);
  assert(strStart > -1 && strEnd > strStart, "STR not found in app.js");
  const STR = eval(appJs.slice(strStart, strEnd + 3) + "\n;STR;");
  const fill = (s, state) => s.replaceAll("{state}", state);

  /* The partition: 48 screener states + AK/DC/HI site links = all 51
     jurisdictions, each in exactly one map. */
  const WIC_CLINICS = extractConst("WIC_CLINICS");
  const WIC_STATE_SITES = extractConst("WIC_STATE_SITES");
  assert(appJs.includes("const WIC_SCREEN_STATES = Object.keys(WIC_CLINICS);"),
    "WIC_SCREEN_STATES is no longer derived from WIC_CLINICS");
  const clinicKeys = Object.keys(WIC_CLINICS);
  assert(clinicKeys.length === 48, `WIC_CLINICS has ${clinicKeys.length} entries, expected exactly 48`);
  const siteKeys = Object.keys(WIC_STATE_SITES).sort();
  assert(JSON.stringify(siteKeys) === JSON.stringify(["AK", "DC", "HI"]),
    `WIC_STATE_SITES keys are ${siteKeys.join(",")}, expected exactly AK, DC, HI`);
  const allCodes = readJson("data/states.json").map((s) => s.code);
  assert(allCodes.length === 51, `states.json has ${allCodes.length} jurisdictions, expected 51`);
  for (const code of allCodes) {
    const inClinics = code in WIC_CLINICS, inSites = code in WIC_STATE_SITES;
    assert(inClinics !== inSites, `${code} must be in exactly one of WIC_CLINICS / WIC_STATE_SITES (clinics=${inClinics}, sites=${inSites})`);
  }
  for (const [code, url] of Object.entries(WIC_STATE_SITES)) {
    const u = new URL(url);
    assert(u.protocol === "https:" && u.hostname.endsWith(".gov"),
      `${code}: WIC_STATE_SITES URL is not an https .gov address: ${url}`);
  }

  /* Home: the screener link renders unconditionally — no
     WIC_SCREEN_STATES gate left in renderHome. */
  const homeStart = appJs.indexOf("function renderHome(");
  const homeEnd = appJs.indexOf("function renderStore(", homeStart);
  assert(homeStart > -1 && homeEnd > homeStart, "renderHome not found in app.js");
  const homeBody = appJs.slice(homeStart, homeEnd);
  assert(homeBody.includes('href="#/screen"') && homeBody.includes('t("screenLink")'),
    "renderHome lost the screener link");
  assert(!homeBody.includes("WIC_SCREEN_STATES"),
    "renderHome still gates the screener link on WIC_SCREEN_STATES — it must show for every state");

  /* Functional: drive the app's own renderScreen through a stub DOM. */
  const mkEl = () => ({ innerHTML: "", addEventListener() {}, querySelectorAll: () => [] });
  const document = { getElementById: () => mkEl() };
  const view = mkEl();
  const STATES = {
    IL: { tier: 1, name: "Illinois" },
    AK: { tier: 1, name: "Alaska" },
    HI: { tier: 1, name: "Hawaii" },
    DC: { tier: 2, name: "District of Columbia" }
  };
  let stateCode = "IL";
  let lang = "en";
  let scr = null;
  let homeCalls = 0;
  const renderHome = () => { homeCalls++; };
  const focusTitle = () => {};
  const fmtMoney = (n) => "$" + n;
  const WIC_SCREEN_STATES = Object.keys(WIC_CLINICS);
  const WIC_LIMITS_MONTHLY = { 1: 2461, 2: 3337, 3: 4212, 4: 5088, 5: 5964, 6: 6839, 7: 7715, 8: 8591 };
  const WIC_LIMIT_EXTRA = 876;
  /* The app's REAL t() — extracted, never reimplemented here. A stub
     with replaceAll masked the app's single-replace bug (v0.1.89 shipped
     a literal "{state}" in screenStateNote's second slot). */
  const t = eval(extractFn("t") + "\n;t;");
  const esc = (s) => String(s);
  const names = ["scrReset", "wicLimit", "renderScreenStateSite", "renderScreen"];
  const F = eval(names.map(extractFn).join("\n") + "\n;({ renderScreen });");

  /* Unit pin on the real t(): a repeated placeholder fills EVERY slot
     (regression pin for the v0.1.89 "{state}" leak Bill screenshotted). */
  for (const lg of ["en", "es"]) {
    lang = lg;
    const filledNote = t("screenStateNote", { state: "Alaska" });
    assert(!filledNote.includes("{state}"), `${lg}: t() left a literal {state} in screenStateNote`);
    assert(filledNote.split("Alaska").length - 1 === 2, `${lg}: screenStateNote should name the state twice after filling`);
  }
  lang = "en";

  /* Each excluded state: the note + its own official URL, and NO
     screener question UI of any kind. */
  for (const code of ["AK", "HI", "DC"]) {
    stateCode = code; lang = "en"; scr = null; homeCalls = 0; view.innerHTML = "";
    F.renderScreen();
    const html = view.innerHTML;
    const nm = STATES[code].name;
    assert(homeCalls === 0, `${code}: renderScreen bounced home instead of showing the fallback`);
    assert(html.includes(fill(STR.en.screenStateNote, nm)), `${code}: fallback note missing or wrong`);
    assert(!/\{\w+\}/.test(html), `${code}: rendered fallback still contains an unfilled placeholder`);
    assert(html.split(nm).length - 1 >= 3, `${code}: state name should appear in the heading, twice in the note, and in the button`);
    assert(html.includes(fill(STR.en.screenStateBtn, nm)), `${code}: fallback button label missing`);
    assert(html.includes(`href="${WIC_STATE_SITES[code]}"`), `${code}: button does not link to its mapped official URL`);
    assert(html.includes('target="_blank"') && html.includes('rel="noopener"'), `${code}: button is not a safe new-tab link`);
    assert(!html.includes("data-cat") && !html.includes("data-band") && !html.includes("verdict") &&
           !html.includes(STR.en.sq1) && !html.includes('id="sq1-next"'),
      `${code}: fallback renders screener question UI — it must show no questions and no verdict`);
  }
  /* Spanish: Hawaii renders the note and button from the ES table. */
  stateCode = "HI"; lang = "es"; scr = null; view.innerHTML = "";
  F.renderScreen();
  assert(view.innerHTML.includes(fill(STR.es.screenStateNote, "Hawaii")), "HI (ES): fallback note missing or untranslated");
  assert(!/\{\w+\}/.test(view.innerHTML), "HI (ES): rendered fallback still contains an unfilled placeholder");
  assert(view.innerHTML.includes(fill(STR.es.screenStateBtn, "Hawaii")), "HI (ES): fallback button missing or untranslated");
  lang = "en";
  /* A covered state still gets the real screener, untouched. */
  stateCode = "IL"; scr = null; homeCalls = 0; view.innerHTML = "";
  F.renderScreen();
  assert(homeCalls === 0, "IL: renderScreen bounced home");
  assert(view.innerHTML.includes(STR.en.sq1) && view.innerHTML.includes("data-cat"),
    "IL: the real screener's first question no longer renders");
  assert(!view.innerHTML.includes(fill(STR.en.screenStateNote, "Illinois")),
    "IL: a covered state shows the fallback note");
  return "home shows the screener link for all 51 states; AK/HI/DC get the plain note + a new-tab button to their official .gov WIC site (EN + ES) with no questions, limits, or verdict; IL still gets the real screener; WIC_CLINICS (48) and WIC_STATE_SITES (AK/DC/HI) partition all 51 jurisdictions";
});

await Promise.all(asyncResults);

/* Report. */
let red = 0;
for (const [name, ok, detail] of results) {
  console.log(`GATE ${name}: ${ok ? "GREEN" : "RED"}${detail ? " — " + detail : ""}`);
  if (!ok) red++;
}
console.log(`\nSUMMARY: ${results.length} gates, ${red} red`);
process.exit(red ? 1 : 0);
