# First and Last Day Airport Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add explicit airport check-in, security, gate and arrival steps to the first and last travel days.

**Architecture:** Keep itinerary data in `index.html` and extend the existing event arrays. Pin required public copy with Node tests.

**Tech Stack:** Static HTML, JavaScript, Node test runner

**Spec:** `docs/superpowers/specs/2026-12-02-first-last-day-airport-design.md`

## Global Constraints

- Preserve existing itinerary and localStorage checklist behavior.
- Use the booked MM620 and MM859 times and the international check-in window from the booking email.
- Do not publish booking code, passenger name, seat numbers or QR Code.

## Review Focus

- Cross-midnight departure dates must remain explicit.
- Both check-in deadlines must be visible in source copy.
- The airport steps must not alter the booked flight times.
- Existing first-day rail itinerary must remain after arrival.
- Private booking credentials must remain absent.

---

### Task 1: Pin the airport timelines

**Files:**
- Modify: `tests/booked-flights.test.js`
- Modify: `index.html`

**Interfaces:**
- Consumes: existing `detailedDays` event-array format
- Produces: explicit first- and last-day airport event cards

- [ ] **Step 1: Write failing assertions for 12/28 23:15 arrival, 01:35 check-in cutoff, 03:15 Haneda check-in, 04:55 cutoff and 05:15 gate target.**
- [ ] **Step 2: Run `node --test tests\booked-flights.test.js` and confirm failure.**
- [ ] **Step 3: Add separate airport-process events to the first day and retain the detailed final-day events.**
- [ ] **Step 4: Run `node --test tests\*.test.js` and confirm all tests pass.**
- [ ] **Step 5: Run `git diff --check`, commit and push to `origin/main`.**

