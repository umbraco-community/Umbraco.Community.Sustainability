---
name: resource-checker-co2-pin
type: decision
date: 11-12-2026
---

`public/resource-checker.js` stays on `@tgwf/co2@0.15`. Every stored emission figure and rating comes from that script. The bundled co2.js, which the Overview's green-hosting check uses, can move freely; 7.0.0 ships 0.19.0.

**Why:** co2.js 0.18 made the Sustainable Web Design Model v4 the default, and v4 changes the ratings. Moving the checker would make new reports incomparable with stored ones. Decided by Rick for the Umbraco 19 upgrade (archived plan: `docs/archive/upgrades/v19.md`).

**How to apply:** don't bump the checker's co2.js as part of a routine dependency update. Moving to v4 is its own decision, tracked in #123: when to move, and how to present old and new ratings.
