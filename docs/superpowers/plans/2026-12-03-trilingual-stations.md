# Trilingual Station Labels Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show Chinese, official Japanese, and official English names for every station in the daily rail schematics.

**Architecture:** Replace station-name strings in `transit-map.js` with `{zh, ja, en}` records and update the pure SVG renderer to emit three aligned text rows per station. Keep pending routes empty and preserve the existing overview and Leaflet integration APIs.

**Tech Stack:** Static JavaScript, SVG, CSS, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-trilingual-stations-design.md`

## Global Constraints

- Every non-pending station must have non-empty `zh`, `ja`, and `en` values.
- All three names remain visible on mobile.
- Use official operator spellings; preserve official hyphens and capitalization.
- Pending routes remain empty and do not invent station names.
- Preserve the existing route overview and Leaflet endpoint behavior.

## Review Focus

- Japanese kanji variants such as `越後湯沢` must not be copied from Traditional Chinese `越後湯澤`.
- English values with hyphens or spaces must render without clipping.
- Reversed routes must reverse complete station records rather than mismatching languages.
- Transfer labels must remain clear of three-line station blocks.
- User-supplied or future station strings must remain escaped in every language.

---

### Task 1: Trilingual station data and SVG rendering

**Files:**
- Modify: `transit-map.js`
- Modify: `index.html`
- Modify: `tests/daily-transit-map.test.js`

**Interfaces:**
- Consumes: existing `transitByDay`, `renderRailDiagram(route)`, and `renderTransitOverview(routes, dayIndex)` APIs.
- Produces: `route.stations: Array<{zh:string, ja:string, en:string}>`; public function signatures remain unchanged.

- [ ] Write failing tests that require every non-pending station to contain three non-empty names, verify `越後湯澤／越後湯沢／Echigo-Yuzawa`, assert all three SVG label classes render, and confirm escaping in each language.
- [ ] Run `node --test tests\\daily-transit-map.test.js`; expect failures because stations are strings and the SVG has one label.
- [ ] Convert all fixed route station data to trilingual records using official Japanese and English spellings.
- [ ] Update `renderRailDiagram(route)` to allocate three text baselines per station and emit `rail-station-zh`, `rail-station-ja`, and `rail-station-en`; enlarge vertical spacing while keeping the 300px viewBox.
- [ ] Update CSS hierarchy for primary Chinese and secondary Japanese/English labels, including mobile sizes.
- [ ] Run the focused test and full `node --test tests\\*.test.js`; require zero failures.
- [ ] Request a fresh read-only review of language accuracy, SVG spacing, escaping, and regression risk; fix Important findings with RED→GREEN tests.
- [ ] Commit and push `HEAD:main` using the already approved direct-publication workflow.
