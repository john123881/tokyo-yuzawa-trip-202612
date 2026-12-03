# Daily Transit Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a daily public-transit overview below each map, with collapsible mobile route cards and map endpoint highlighting.

**Architecture:** Extend each `detailedDays` entry with a `transit` array whose records reference known stop indexes and contain line, direction, an ordered station list, transfer, and caveat text. Render the array under the existing Leaflet map; a shared selection function will synchronize route cards, itinerary cards, map bounds, and highlighted endpoint markers without adding dependencies.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Leaflet 1.9.4, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-daily-transit-map-design.md`

## Global Constraints

- Desktop lists all transit routes below the map; mobile presents each route as a collapsible card.
- Selecting a route highlights its origin and destination markers and fades other map markers.
- List every stop for the selected or recommended service; do not replace station names with an approximate count range.
- Do not invent a station sequence for routes affected by an unknown hotel or train-specific stopping pattern; mark the service as pending until selected.
- Do not embed third-party route-map images or add dependencies.
- Preserve all existing itinerary, checklist, and privacy behavior.

## Review Focus

- A day with no transit data shows a useful empty state rather than a blank or broken panel.
- A transit record with identical origin and destination does not create duplicate endpoint markers.
- Selecting a transit card after selecting an itinerary card replaces, rather than layers, the map highlight.
- Mobile cards remain keyboard operable and expose their expanded state semantically.
- Unknown-hotel and train-dependent routes display caveats instead of fabricated station sequences.

---

### Task 1: Transit data and structural regression tests

**Files:**
- Create: `tests/daily-transit-map.test.js`
- Modify: `index.html` detailed day data near lines 102–168

**Interfaces:**
- Produces: `day.transit: Array<{event:number, from:number, to:number, line:string, color:string, direction:string, stations:string[], transfers:string, note?:string}>`

- [ ] Write failing tests asserting the seven days expose valid transit records, known example routes include N’EX and Yurikamome with ordered station-name arrays, and unknown hotel routes use `待確認` rather than approximate stop-count ranges.
- [ ] Run `node --test tests\daily-transit-map.test.js` and confirm failure because transit data is absent.
- [ ] Add accurate transit records for rail-based itinerary events, referencing existing `stops` indexes and listing every stop for the selected service; use a pending-service caveat for train-dependent or hotel-dependent sections that cannot yet be fixed.
- [ ] Run the focused test and confirm it passes.

### Task 2: Daily schematic rail map, mobile accordion, and endpoint highlighting

**Files:**
- Modify: `index.html` CSS and render functions near lines 11–40 and 181–238
- Modify: `tests/daily-transit-map.test.js`

**Interfaces:**
- Consumes: `day.transit` from Task 1.
- Produces: `renderTransitOverview(dayIndex)`, `renderRailDiagram(transit)`, `selectTransit(dayIndex, transitIndex)`, and endpoint-aware `renderMap(dayIndex, eventIndex, transitIndex)` behavior.

- [ ] Extend the failing test with assertions for the transit overview landmark, semantic expand/collapse controls, schematic SVG station nodes and labels, line colors, and endpoint-highlight marker classes.
- [ ] Run the focused test and confirm the new assertions fail.
- [ ] Add responsive CSS: desktop route details expanded, mobile cards collapsed with a readable active state.
- [ ] Render the full-day transit cards beneath each day map. Each expanded card contains a responsive SVG schematic with the relevant colored line, every ordered station name, enlarged origin/destination nodes, and transfer branches where the data names them; include an explicit no-transit empty state.
- [ ] Implement route selection so card activation focuses map bounds and marks origin/destination as active while fading unrelated markers.
- [ ] Preserve keyboard support and synchronize `aria-expanded` on mobile route controls.
- [ ] Run the focused test and confirm it passes.

### Task 3: Verification, review, and publication

**Files:**
- Modify if required by review: `index.html`, `tests/daily-transit-map.test.js`

**Interfaces:**
- Consumes: completed static page and tests.
- Produces: published `main` commit.

- [ ] Run `node --test tests\*.test.js` and require zero failures.
- [ ] Run `git diff --check` and inspect the complete diff for credentials, invented route claims, and mobile overflow.
- [ ] Request a fresh read-only reviewer to verify data/index consistency, responsive interaction, accessibility, and endpoint highlighting.
- [ ] Fix any material findings and rerun all verification.
- [ ] Commit the feature and push `HEAD:main`.
