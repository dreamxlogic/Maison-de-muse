MAISON DE MUSE — CHAPTER I.1 / PHASE 1.1
Development candidate; main remains untouched.

Open index.html in a browser, or deploy this branch to a static web host.
PWA: manifest.webmanifest, sw.js and icons are in the root. Install/standalone
and offline behavior require a secure origin (HTTPS or localhost). On iPad,
open the published HTTPS site in Safari and use Share > Add to Home Screen.

New in Chapter I.1:
- 64 calibrated simulation profiles, proportion-sensitive relationships,
  craftsmanship and time-based wear evaluation.
- Two-panel Atelier with 10-point editing, reallocation, undo/redo,
  multiple drafts, version comparison, ingredient access/cost/family filters.
- Distinct destinations for the 13 active building objects; market and
  commission briefs, packaging identity, controlled manufacturing.
- Shared daily visitor pool, audience preferences, inventory-limited sales,
  pricing forecasts, product reviews, archived products, daily sales ledgers,
  stock quantity controls, business dashboard and house progression.
- Searchable handbook, contextual help, settings, backups and notifications.

SAVE COMPATIBILITY
The previous maison-de-muse-phase1-v1 local storage key remains untouched.
Chapter I.1 uses maison-de-muse-phase1-v2, migrates older progress and retains
the original launched formula/cost/stock. Earlier non-10-point draft formulas
are preserved; use the Convert a copy action to create an editable revision.
Detailed sales history begins on the first Chapter I.1 business day.
Export a backup before switching versions or clearing storage.

SIMULATION LIMITATIONS
The material library represents gameplay accords, not actual laboratory
compositions. Wear durations and quality are approximations; no real safety,
stability or chemical certification is implied. The existing estate and
ingredient/bottle artwork is retained (no new photographic ingredient assets).
Testing Lab and Factory remain future expansions.

VALIDATION
Run: node tests/check.js
This uses a DOM stub to exercise game and interaction logic, not visual
browser rendering. A real Safari/iPad layout and service-worker offline test
are still required before deploying to main. No automatic cross-device saves.
