# Kamakura and Enoshima Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 1/2 itinerary with the approved Great Buddha, Kamakurakoko-mae, and Enoshima route.

**Architecture:** Update the existing static itinerary arrays in `index.html` and the day-five railway data in `transit-map.js`. Protect the schedule, stops, route indexes, and complete trilingual station lists with focused Node.js regression tests.

**Tech Stack:** Static HTML/JavaScript, Leaflet data, Node.js test runner

**Spec:** `docs/superpowers/specs/2026-12-07-kamakura-enoshima-design.md`

## Global Constraints

- Preserve the planned NIKUGEN Akasaka dinner.
- Keep Hase-dera optional and keep the three selected destinations required.
- Do not invent the unbooked Tokyo accommodation route.
- List every station for confirmed rail segments in Chinese, Japanese, and English.

## Review Focus

- Event indexes and map route indexes must remain aligned.
- The return route must go through Fujisawa rather than backtracking to Kamakura.
- The crossing instructions must prohibit standing in the road or entering private property.
- Sunset and illumination times must not overlap incorrectly.
- The late dinner must remain feasible after returning from Enoshima.

---

### Task 1: Update the 1/2 itinerary and transit map

**Files:**
- Modify: `index.html`
- Modify: `transit-map.js`
- Create: `tests/kamakura-enoshima.test.js`

**Interfaces:**
- Consumes: existing `days[4]`, `detailedDays[4]`, and `transitByDay[4]` structures
- Produces: updated schedule cards, Leaflet route, and trilingual rail diagrams

- [x] **Step 1:** Write a failing regression test for the approved schedule, required stops, optional Hase-dera, route indexes, safety note, and complete rail station lists.
- [x] **Step 2:** Run `node --test tests\kamakura-enoshima.test.js`; expect failure because the old North Kamakura itinerary remains.
- [x] **Step 3:** Update `index.html` and `transit-map.js` with the approved route and timings.
- [x] **Step 4:** Run the focused test and then the complete Node.js test suite.
- [x] **Step 5:** Review the diff, commit, and push the branch.
