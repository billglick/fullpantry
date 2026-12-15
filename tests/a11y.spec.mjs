/* Covered Cart — accessibility scans (CI).
   Standing rule from the promotion process: an axe pass in light and dark
   mode before anything ships (WCAG 2.2 AA floor, project/software-spec §3).
   Fails on any critical or serious violation; moderate/minor are reported
   but do not fail the build. */
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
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
  page.on("console", (m) => {
    if (m.type() === "error" && !NOISE.test(m.text())) console.warn("console error:", m.text());
  });
}

function formatViolations(violations) {
  return violations
    .map((v) => `${v.id} [${v.impact}] ${v.help} — ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)
    .join("\n");
}

for (const scheme of ["light", "dark"]) {
  test(`home screen passes axe (wcag 2.2 AA, ${scheme})`, async ({ page }) => {
    await boot(page);
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    await expect(page.locator("#view")).not.toBeEmpty();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    const advisory = results.violations.filter((v) => v.impact !== "critical" && v.impact !== "serious");
    if (advisory.length) console.warn(`advisory (${scheme}):\n${formatViolations(advisory)}`);
    expect(blocking, `axe ${scheme} blocking violations:\n${formatViolations(blocking)}`).toEqual([]);
  });
}

test("browse screen passes axe (wcag 2.2 AA, light)", async ({ page }) => {
  await boot(page);
  await page.goto("/#/browse");
  await expect(page.locator("#view")).not.toBeEmpty();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
    .analyze();
  const blocking = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
  expect(blocking, `axe browse blocking violations:\n${formatViolations(blocking)}`).toEqual([]);
});
