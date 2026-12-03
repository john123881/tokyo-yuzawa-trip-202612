# Odaiba Countdown Itinerary Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic December 31 countdown segment with the confirmed Odaiba event timeline and transport notes.

**Architecture:** Update the existing `detailedDays` data in `index.html`; add source-level assertions to the existing Node test suite.

**Tech Stack:** Static HTML, JavaScript, Node test runner

**Spec:** `docs/superpowers/specs/2026-12-03-odaiba-countdown-design.md`

## Global Constraints

- Do not claim the lottery ticket or a viewing area is confirmed.
- Preserve the existing dinner and earlier Yuzawa-to-Tokyo itinerary.
- Use official event times and distinguish estimates from confirmed times.

## Review Focus

- Dinner must leave enough time to reach the venue.
- A/B security screening must be visible.
- Main programme must remain 23:30–00:10.
- Phased exit and the special Yurikamome window must be visible.
- The fallback must not imply admission without a ticket.

---

### Task 1: Update December 31 Odaiba countdown

**Files:**
- Modify: `index.html`
- Create: `tests/odaiba-countdown.test.js`

**Interfaces:**
- Consumes: current `detailedDays` event-array structure
- Produces: five explicit evening events with matching route entries

- [ ] **Step 1: Add failing assertions for the approved timeline and lottery status.**
- [ ] **Step 2: Run the new test and confirm failure.**
- [ ] **Step 3: Update the December 31 event and route arrays.**
- [ ] **Step 4: Run all tests and `git diff --check`.**
- [ ] **Step 5: Commit and push to `origin/main`.**

