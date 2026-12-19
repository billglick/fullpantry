/* Covered Cart — browser smoke tests (CI).
   Hermetic by design: the webServer serves the repo root locally, the service
   worker is blocked, and every spec aborts requests that leave 127.0.0.1 — so
   the app runs entirely off its in-repo data/ fallback. That exercises the
   documented "data-site hiccup" resilience path and keeps CI independent of
   coveredcart.com being up. Prefs are seeded via the app's own cookie format
   (coveredcart = {"lang":...,"state":...}), simulating a returning visitor
   with Illinois selected. */
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = JSON.parse(readFileSync(path.join(ROOT, "version.json"), "utf8")).version;

/* Browser-level console noise from intentionally blocked external requests
   (fonts, analytics, the data site) is expected — filter it out, but keep
   every real page error and app-logged error. */
const NOISE = /Failed to load resource|net::ERR|ERR_[A-Z_]+|AbortError/i;

async function boot(page, prefs = { lang: "en", state: "IL" }) {
  await page.context().addCookies([
    { name: "coveredcart", value: encodeURIComponent(JSON.stringify(prefs)), url: "http://127.0.0.1:8123" },
  ]);
  await page.context().route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith("http://127.0.0.1:8123") || url.startsWith("data:") || url.startsWith("blob:")) {
      return route.continue();
    }
    return route.abort();
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error" && !NOISE.test(m.text())) errors.push(m.text());
  });
  return errors;
}

test("app boots with no page errors and shows the current version", async ({ page }) => {
  const errors = await boot(page);
  await page.goto("/");
  await expect(page.locator("#view")).not.toBeEmpty();
  /* The home screen names the seeded state and offers the three doors. */
  await expect(page.locator("#view")).toContainText("Illinois");
  /* The version lives on the About page's Current version card since the
     v0.1.98 footer redesign dropped the footer version element. */
  await page.goto("/#/about");
  await expect(page.locator("#view")).toContainText(`Covered Cart ${VERSION}`);
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("language toggle switches EN→ES and back", async ({ page }) => {
  const errors = await boot(page);
  await page.goto("/#/about");
  /* The About Current version card shows the version in both languages
     (the footer version element was removed in the v0.1.98 redesign). */
  await expect(page.locator("#view")).toContainText(`Covered Cart ${VERSION}`);
  const enDisclaimer = await page.locator("#foot-disclaimer").innerText();
  await page.locator("#lang-es").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("#foot-disclaimer")).not.toHaveText(enDisclaimer);
  await expect(page.locator("#view")).toContainText(`Covered Cart ${VERSION}`);
  await expect(page.locator("#lang-es")).toHaveAttribute("aria-pressed", "true");
  await page.locator("#lang-en").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#foot-disclaimer")).toHaveText(enDisclaimer);
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("core routes render content with no page errors", async ({ page }) => {
  const errors = await boot(page);
  for (const hash of ["#/", "#/browse", "#/list", "#/search", "#/check", "#/state"]) {
    await page.goto("/" + hash);
    await expect(page.locator("#view")).not.toBeEmpty();
    const text = (await page.locator("#view").innerText()).trim();
    expect(text.length, `route ${hash} rendered empty`).toBeGreaterThan(20);
  }
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("browse renders the Illinois pack from the in-repo fallback", async ({ page }) => {
  const errors = await boot(page);
  await page.goto("/#/browse");
  await expect(page.locator("#view")).not.toBeEmpty();
  /* browse-il.json's first group is "Grains" — its presence proves the pack
     loaded and rendered (remote data site is blocked in this test run). */
  await expect(page.locator("#view")).toContainText("Grains");
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("check view for a tier-1 state offers barcode entry", async ({ page }) => {
  const errors = await boot(page);
  await page.goto("/#/check");
  await expect(page.locator("#view")).not.toBeEmpty();
  /* Illinois is tier 1 (UPC-level): the check form must be present. */
  await expect(page.locator("#code-input")).toBeVisible();
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("boot warms the saved state's packs in the background", async ({ page }) => {
  const errors = await boot(page); /* seeds IL */
  /* Waiters registered BEFORE navigation — the warm-up fires within
     milliseconds of the load event, and waitForRequest only sees requests
     issued after the call. With external requests blocked the app runs off
     the in-repo fallback, so the warm-up requests arrive same-origin
     (/data/...) — either way the request events fire, which is what this
     test asserts: the saved state's browse pack AND its tier-1 APL pack are
     fetched after the first render, without blocking it. */
  const warmBrowse = page.waitForRequest((r) => /browse-il\.json/.test(r.url()), { timeout: 15000 });
  const warmApl = page.waitForRequest((r) => /apl-il\.json/.test(r.url()), { timeout: 15000 });
  await page.goto("/");
  await expect(page.locator("#view")).not.toBeEmpty();
  await warmBrowse;
  await warmApl;
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("store picker suggests stores from an automatic location fix", async ({ page, context }) => {
  const errors = await boot(page); /* seeds IL */
  /* Current approved design (v0.1.109 + v0.1.114): NO "Use my location"
     button and NO disclosure paragraph — entering the chooser makes an
     automatic on-device location attempt, and the suggestion box appears
     only when a fix succeeds. Mock a precise fix at a bundled IL pack
     point (an Aldi in Marion, IL) so the nearest-store suggestion —
     including its street address line (v0.1.113) — must render. */
  await context.grantPermissions(["geolocation"], { origin: "http://127.0.0.1:8123" });
  await context.setGeolocation({ latitude: 37.7323, longitude: -89.1935, accuracy: 10 });
  await page.goto("/#/store");
  await expect(page.locator("#store-geo-btn")).toHaveCount(0);
  await expect(page.locator("#store-geo-disclosure")).toHaveCount(0);
  await expect(page.locator("#store-suggest")).toContainText("Aldi", { timeout: 15000 });
  await expect(page.locator("#store-suggest")).toContainText("1232 East Main Street");
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("store picker stays silent when location is unavailable", async ({ page }) => {
  const errors = await boot(page); /* seeds IL; no geolocation grant — the fix fails */
  await page.goto("/#/store");
  /* The ordinary picker renders; the automatic attempt fails silently:
     no button, no disclosure, no suggestion, no message (v0.1.109 design). */
  await expect(page.locator(".state-list")).toBeVisible();
  await expect(page.locator("#store-geo-btn")).toHaveCount(0);
  await expect(page.locator("#store-geo-disclosure")).toHaveCount(0);
  await page.waitForTimeout(4500); /* past the 3 s best-fix window */
  await expect(page.locator("#store-suggest")).toBeEmpty();
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("About view works before a state is picked (spec §8)", async ({ page, context }) => {
  /* No seeded state: About must render, not bounce to the state picker.
     G15 — the spec §8 disclosure home (who made it, not-official,
     register final word, data provenance, analytics, on-device privacy). */
  await context.route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith("http://127.0.0.1:8123") || url.startsWith("data:") || url.startsWith("blob:")) {
      return route.continue();
    }
    return route.abort();
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/#/about");
  await expect(page.locator("#view")).toContainText("About Covered Cart");
  await expect(page.locator("#view")).toContainText("GoatCounter");
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("a 7-8 digit scan gets an honest short-barcode message", async ({ page }) => {
  const errors = await boot(page); /* seeds IL — tier 1 */
  await page.goto("/#/check");
  await expect(page.locator("#code-input")).toBeVisible();
  await page.fill("#code-input", "12345678");
  await page.press("#code-input", "Enter");
  /* UPC-E/EAN-8 length: not a "one number may be wrong" typo claim —
     an honest "we can't read those yet" (adjudicated fix G5). */
  await expect(page.locator("#view")).toContainText("We couldn't match this barcode", { timeout: 10000 });
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("auto state detection covers every jurisdiction (Georgia sample)", async ({ page, context }) => {
  /* No seeded state: with no state selected, any route renders the
     first-run picker, which auto-detects from geolocation. Playwright mocks
     geolocation; Atlanta → Georgia. External requests stay blocked
     (hermetic), and detection is fully on-device. */
  await context.grantPermissions(["geolocation"], { origin: "http://127.0.0.1:8123" });
  await context.setGeolocation({ latitude: 33.749, longitude: -84.388 });
  await context.route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith("http://127.0.0.1:8123") || url.startsWith("data:") || url.startsWith("blob:")) {
      return route.continue();
    }
    return route.abort();
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  /* First run auto-detects Georgia and lands on the home screen. */
  await expect(page.locator("#view")).toContainText("Georgia", { timeout: 15000 });
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("picking a state warms that state's packs", async ({ page }) => {
  const errors = await boot(page);
  await page.goto("/#/state");
  await expect(page.locator("#view")).not.toBeEmpty();
  const row = page.locator('[data-code="MI"]').first();
  await expect(row).toBeVisible();
  /* Michigan is tier 2: its browse pack warms (no APL pack expected). */
  const warmMi = page.waitForRequest((r) => /browse-mi\.json/.test(r.url()), { timeout: 15000 });
  await row.click();
  await warmMi;
  expect(errors, `page errors: ${errors.join(" | ")}`).toEqual([]);
});
