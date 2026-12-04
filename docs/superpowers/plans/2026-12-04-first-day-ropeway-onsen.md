# First-day Ropeway and Onsen Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the approved Yuzawa Kogen ropeway and Ponshukan sake-bath sequence to the 12/29 itinerary.

**Architecture:** Update the existing static itinerary data in `index.html`; the existing renderer will automatically update schedule cards, prices, directions, and Leaflet stops. Protect the approved sequence with a content regression test.

**Tech Stack:** Static HTML/JavaScript, Node.js test runner

**Spec:** `docs/superpowers/specs/2026-12-04-first-day-ropeway-onsen-design.md`

## Global Constraints

- Preserve all booked flight, lodging, and pre-lunch details.
- Keep ropeway operation weather-dependent and preserve the late-arrival fallback.
- Complete Sansan check-in before the bath and before the 21:00 cutoff.

## Review Focus

- Delayed arrival must have an explicit skip-ropeway fallback.
- Ropeway timings must not exceed the last ascent/descent.
- The closed Komakusa bath must not be presented as available.
- Map route indexes must stay aligned with the new stops.
- Bath cost must include the optional towel budget.

---

### Task 1: Update the first-day itinerary

**Files:**
- Modify: `index.html`
- Create: `tests/first-day-ropeway-onsen.test.js`

**Interfaces:**
- Consumes: existing `detailedDays[0]` stop/event/route arrays
- Produces: updated schedule cards and day-map stop sequence

- [ ] **Step 1: Write a failing content regression test for the approved sequence, timings, fallback, prices, and map stops.**
- [ ] **Step 2: Run `node --test tests\\first-day-ropeway-onsen.test.js` and confirm it fails because the ropeway itinerary is absent.**
- [ ] **Step 3: Update `detailedDays[0]` with the ropeway, Sansan check-in, sake bath, dinner, sources, costs, stops, and routes.**
- [ ] **Step 4: Run the focused test, then `node --test tests\\*.test.js`.**
- [ ] **Step 5: Commit and publish the verified change.**

