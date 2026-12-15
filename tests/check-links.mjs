#!/usr/bin/env node
/* Covered Cart — weekly external link check.
   Zero dependencies: node tests/check-links.mjs
   Extracts every external http(s) URL from app.js and index.html (the clinic
   links table and other outbound references live there) and checks each one.
   Classification:
     FAIL — definitive death: HTTP 404/410 on the final response.
     WARN — not conclusive: 403/405/406/429, 5xx, timeout, network error
            (state agency sites routinely bot-block; the manual clinic
            verification in the project repo remains the source of truth).
     OK   — everything else.
   Exit code: 1 only when there is at least one FAIL. WARN never fails the run. */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCES = ["app.js", "index.html"];
/* Hosts/paths that are not human-clickable documents: preconnect origins
   (their roots 404 by design; the real stylesheet/font URLs are checked
   separately) and POST-only API endpoints. */
const SKIP_HOSTS = new Set([
  "schema.org", "www.schema.org",
  "fonts.googleapis.com", "fonts.gstatic.com",
  "overpass-api.de", "overpass.kumi.systems",
]);
const SKIP_URL_PREFIXES = ["https://coveredcart.goatcounter.com/count"];
const TIMEOUT_MS = 20000;
const UA = "Mozilla/5.0 (compatible; CoveredCartLinkCheck/1.0; +https://coveredcart.com/)";

const urls = new Set();
for (const f of SOURCES) {
  const txt = readFileSync(path.join(ROOT, f), "utf8");
  for (const m of txt.matchAll(/https?:\/\/[^\s"'`<>()\[\]{}|\\^]+/g)) {
    let u = m[0].replace(/[.,;:!?]+$/, "");
    try {
      const parsed = new URL(u);
      if (SKIP_HOSTS.has(parsed.hostname)) continue;
      if (SKIP_URL_PREFIXES.some((p) => u.startsWith(p))) continue;
    } catch { continue; }
    urls.add(u);
  }
}

const sorted = [...urls].sort();
console.log(`Checking ${sorted.length} external URLs from ${SOURCES.join(", ")}...\n`);

const rows = [];
let fails = 0, warns = 0, oks = 0;
for (const u of sorted) {
  let status = "OK", detail = "";
  try {
    const res = await fetch(u, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,*/*;q=0.8" },
    });
    const code = res.status;
    if (code === 404 || code === 410) { status = "FAIL"; detail = `HTTP ${code}`; }
    else if (code >= 400) { status = "WARN"; detail = `HTTP ${code}`; }
    else if (res.url && res.url !== u) { status = "OK"; detail = `→ ${res.url}`; }
    else detail = `HTTP ${code}`;
  } catch (e) {
    status = "WARN";
    detail = e && e.name === "TimeoutError" ? "timeout" : (e && e.cause && e.cause.code) || (e && e.message) || "error";
  }
  if (status === "FAIL") fails++;
  else if (status === "WARN") warns++;
  else oks++;
  rows.push({ u, status, detail });
  console.log(`${status.padEnd(4)}  ${u}${detail ? "  (" + detail + ")" : ""}`);
}

console.log(`\nSUMMARY: ${oks} OK, ${warns} WARN, ${fails} FAIL`);
if (warns > 0) {
  console.log("WARN rows are bot-blocking or transient — verify manually before acting (see project/reviews/clinic-verification-*.md).");
}
process.exit(fails ? 1 : 0);
