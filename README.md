# Covered Cart

**App version:** 0.1.113

A free shopping helper for WIC families: check whether an item qualifies, and browse the foods that do — before checkout, in the aisle, even with no signal.

- **States:** all 50 states and DC (51 jurisdictions) — 26 with UPC-level APL data for barcode checks, the rest rules-based from their official food lists
- **Platform:** mobile-first, offline-capable web app (PWA); no accounts, no sign-in, no card data ever
- **Languages:** English and Spanish
- **Site:** https://coveredcart.com/ (test build: https://coveredcart.com/test/)

Project documentation and tooling live in the CoveredCart/project repo, the project's source of truth for both. Data sources: each jurisdiction's official WIC food list or APL — every pack carries its source, edition, and date (the app shows these for your selected state); full per-state provenance lives in the CoveredCart/data repo.

## Technology

- **No framework, no build step.** The whole app is hand-written vanilla JavaScript (one `app.js`, about 4,100 lines), semantic HTML, and a single stylesheet. What is in this repo is exactly what ships — there is nothing to compile.
- **Offline-first PWA.** A service worker keeps two caches with different lifetimes: the app shell is version-keyed and network-first (fixes reach phones on the next open when there is signal), while data packs are keyed to the dataset's own tag, so a shopper's downloaded state lists survive app updates and are only replaced when the data itself changes. The same code serves all three stages — dev, test, and production — and each stage learns its own name from the path it was served from, so a promotion can never mislabel a stage's cache.
- **Data is plain JSON, published separately.** State food lists are built in the CoveredCart/data repo and served from coveredcart.com/data/, with copies bundled here as an offline fallback. A Tier 1 pack maps each barcode straight to a description and a category index (Illinois carries 14,249 codes); browse packs hold the rules-based food lists every state gets. Spanish is stored in the data itself — category tables and guidance in both languages — never machine-translated at runtime.
- **The shopping list stores pointers, not copies.** A list entry keeps only a barcode or a browse index, plus the shopper's own quantity and notes. Names, categories, and barcodes are resolved from the state pack when the list is drawn, so corrected data fixes existing lists — and a code that leaves a state's list can never be shown under a stale name.
- **No accounts, no server, almost nothing leaves the phone.** Settings and the list live in localStorage. The optional store suggestion matches the phone's position against store locations bundled in the data packs (collected from OpenStreetMap by the data pipeline) — entirely on-device, so coordinates never leave the phone, and it says so beside the button. Visit counting is GoatCounter: no cookies, aggregate counts only.
- **Tests are gates, not snapshots.** `tests/gates.mjs` extracts the app's own functions and drives them against the real state packs (22 gates), alongside Playwright smoke and accessibility specs. Node is pinned in `.nvmrc`.

Covered Cart is an independent helper, not an official WIC program product and not affiliated with any state WIC agency.


