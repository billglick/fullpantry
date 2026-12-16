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

/* 1. JS syntax — the three browser scripts must parse. */
gate("js-syntax", () => {
  const files = ["app.js", "sw.js", "gate.js"];
  for (const f of files) execFileSync("node", ["--check", f], { stdio: "pipe" });
  return `${files.length} files parse`;
});

/* 1b. Old-browser parse safety — no regex lookbehind or named-group
       literals in the shipped JS. Lookbehind requires Safari 16.4+; an
       unsupported literal is an early SyntaxError that stops the whole
       file from parsing (the v0.1.74-era G1 incident class). */
gate("no-lookbehind-regex", () => {
  for (const f of ["app.js", "sw.js", "gate.js"]) {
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
  const names = ["normSearchText", "searchTokens", "tokensAllIn", "aplSearchRank", "browseSearchScore"];
  const F = eval(names.map(extractFn).join("\n") +
    "\n;({ normSearchText, searchTokens, tokensAllIn, aplSearchRank, browseSearchScore });");
  /* runSearch must actually use the helpers (no dead-code pass). */
  const rsStart = appJs.indexOf("async function runSearch");
  const rsEnd = appJs.indexOf("function goCheckWithCode", rsStart);
  assert(rsStart > -1 && rsEnd > rsStart, "runSearch not found in app.js");
  const rsBody = appJs.slice(rsStart, rsEnd);
  assert(rsBody.includes("aplSearchRank("), "runSearch does not call aplSearchRank — barcode search is not word-matched");
  assert(rsBody.includes("browseSearchScore("), "runSearch does not call browseSearchScore — food-list search is not word-matched");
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

/* 14. List barcode display (v0.1.82) — a My Shopping List entry that
       names one specific barcoded product (a Check an Item hit, which
       saves the matched number in ref.code) must show that number in
       the list summary (Bill, 2026-12-16). Entries without a specific
       barcode — browse foods, and entries saved before ref.code
       existed — must show no barcode line and must still load/render.
       The gate extracts the app's own listEntryBarcode helper and
       checks renderList actually calls it with the barcodeWord label
       (which carries both languages: "Barcode" / "Código de barras"). */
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
  /* A barcode-hit entry carries its number. */
  assert(F.listEntryBarcode({ verdict: "yes", ref: { kind: "apl", code: "36632002020", cat: 3 } }) === "36632002020",
    "an APL-hit entry must yield its saved barcode");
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

/* Report. */
let red = 0;
for (const [name, ok, detail] of results) {
  console.log(`GATE ${name}: ${ok ? "GREEN" : "RED"}${detail ? " — " + detail : ""}`);
  if (!ok) red++;
}
console.log(`\nSUMMARY: ${results.length} gates, ${red} red`);
process.exit(red ? 1 : 0);
