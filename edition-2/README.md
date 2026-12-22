# Maison de Muse — Edition 02 review

Independent playable review build. Open https://dreamxlogic.github.io/Maison-de-muse/edition-2/ after GitHub Pages publishes this directory. The original root and preview directory are unchanged; this edition writes only to `maison-de-muse-edition-2-isolated`. The previous preview can optionally be copied into this edition without overwriting its save.

## Source-based UX critique

| Previous screen / feature | Issue | Edition 02 approach |
|---|---|---|
| Estate map / room scenes | Decorative navigation and hotspots add a click before every activity. Locked rooms are presented as destinations despite not being functional. | Direct Home dashboard, consistent navigation, active creation and market opportunity. No mandatory room traversal. |
| Atelier / ingredient shelves / blend station | Overlapping routes and nested scrolling; multiple simultaneous panels compete for attention. | Single workbench with formula, live intelligence and searchable owned materials. 5-point adjustments, undo, version snapshots and clear continuation. |
| Formula analysis / testing | Separate screens interrupt composition; numbers need context. | Wear test inside Atelier, dominant accords and actionable guidance. |
| Apothecary / supplier membership | A second navigation layer separates material ownership from purchasing. | One supplier catalog with layer, ownership and search filters. Level and affordability gates. |
| Design House / packaging | Long repetitive categories and small schematic images compete with the product. | Large interactive 3D preview, category tabs, four visible choices per scrollable strip, lazy 3D thumbnails, 12 shapes/caps/colors/labels/boxes, cap finishes and glass treatments. |
| Launch | Formula/design validation and production pricing occur late in the process. | Explicit review step with unit cost, margin, price, quantity and upfront investment. Duplicate exact listings prevented. |
| Boutique / collection | Collection, stock and retail tasks have several navigation routes. | Collection, inventory, sales and archive tabs, direct restock and product details. |
| Product details / retail | Restocking and managing listings can require repeated navigation. | Direct batch restock (20/50/100/200), price editing and archive/restore. |
| Trend Bureau / clients | Market data and commissions are separated from actionable creation. | Current and upcoming trends, target price, accord preferences and a fulfillable client brief. |
| Office / progression | Finance and progress screens repeat information visible elsewhere. | One Business area with sales history, operating profit, campaign action and level. |
| Settings / help / save management | Multiple entry points and old/new state complexity. | One settings page with difficulty, help, export/import and explicit legacy copy. |

## Review limitations

- New app UI and simulation are written separately; original ingredient dataset and approved imagery are reused, and the existing high-poly WebGL geometry engine was adapted rather than discarded. Some material imagery and fallback previews remain from the previous version.
- The 3D renderer depends on WebGL and Three.js CDN access. A static fallback is available when unavailable. Product imagery can be captured from the live preview during launch.
- Source syntax and a mocked-DOM gameplay harness were tested; visual fidelity and real iPad Safari performance were not independently tested. GitHub Pages publication was not confirmed by the available browser.
- Existing preview data migration copies compatible basic progress, drafts and inventory, not full historical records or prior campaigns. Export a backup before copying into this edition.
- Current simulation deliberately simplifies older customer segments, memberships and progression systems. Formula scores are game estimates, not real formulation science. Advanced expansion rooms are not in this review build.
