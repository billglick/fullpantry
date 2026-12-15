# Covered Cart — CI tests

Test suite for the Covered Cart PWA. Two layers, both runnable locally with
zero or minimal setup:

| Layer | What | Run |
|---|---|---|
| Static gates | Syntax, old-browser regex safety, JSON/XML validity, version consistency, SW precache integrity, data cross-references, state-detection coverage, EN/ES data coverage, UI string parity, manifest/HTML/brand-image checks | `node tests/gates.mjs` |
| Browser smoke + a11y | Real Chromium boots the app against a local static server; auto state detection via mocked geolocation; axe scans in light and dark | `cd tests && npm install && npx playwright install chromium && npx playwright test` |
| Link check | Weekly external URL check (clinic links etc.) — run manually or see the weekly workflow | `node tests/check-links.mjs` |

## Why these gates exist

They encode the standing rules from the promotion process
(`CoveredCart/project` → `process/covered-cart-promotion-process.md`) so they
are checked mechanically, not by memory:

- **Version consistency** — `APP_VERSION` in `app.js`, the `CACHE` name in
  `sw.js`, and `version.json` always carry the same version (promotion rule:
  bump all three together, never during a promotion).
- **ES coverage** — "no untranslated strings ride a promotion": every browse
  pack group/item carries Spanish (`nameEs`, `guidanceEs`, parallel
  `allowedEs`/`notAllowedEs` arrays, `sizesEs`), and every APL pack's `catsEs`
  mirrors `cats` one-for-one.
- **SW precache integrity** — every relative `PRECACHE` entry must exist on
  disk (a missing entry fails the whole service-worker install).
- **Data cross-references** — every `browseFile` in `states.json` exists, no
  orphan packs, tier-1 states have APL packs (and vice versa), and the app's
  hardcoded fallback states stay a subset of the index.
- **No legacy names** — the removed `<st>-apl.json` names (gone from the data
  repo via `import-2026-12-14-apl-cleanup`) must not reappear in any source.

## Browser tests

`tests/playwright.config.mjs` serves the repo root with `python3 -m http.server`
and drives a 390×844 mobile viewport. Two deliberate choices:

- **Service workers are blocked** (`serviceWorkers: "block"`). SW behavior is
  covered by the static gates; blocking keeps the specs hermetic.
- **All requests leaving 127.0.0.1 are aborted.** The app then runs entirely
  off its in-repo `data/` fallback — which is exactly the documented
  "data-site hiccup" resilience path — and CI never depends on
  coveredcart.com being up. Prefs are seeded through the app's own cookie
  (`coveredcart`) as a returning visitor with Illinois selected.

Accessibility follows the standing rule: axe over WCAG 2.2 AA tags in **light
and dark**, failing on critical/serious violations.

## Workflows

- `.github/workflows/ci.yml` — on push to `main`/`change/**`, pull requests,
  manual dispatch, and nightly: static gates, browser smoke + a11y, and (on
  schedule only) an informational data-repo sync report comparing the in-repo
  fallback against `CoveredCart/data`.
- `.github/workflows/weekly-links.yml` — Mondays: external link check.
  Hard failures (404/410) fail the run; bot-blocks (403/429/timeouts) are
  warnings only, because state agency sites routinely block bots and the
  manual clinic verification remains the source of truth.

## For Meta Muse (and humans)

Before committing app changes, run at minimum:

```sh
node tests/gates.mjs
```

If `app.js`, `index.html`, `styles.css`, `sw.js`, or `gate.js` changed, also:

```sh
cd tests && npm install && npx playwright test
```
