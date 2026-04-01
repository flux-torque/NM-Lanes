# User Feedback & Corrections Log — Nomad Lanes

> **Purpose:** Track every correction, preference change, or style note the user gives. Claude reads this before working to avoid repeating past mistakes or ignoring established preferences.
>
> **Format:** Date | Category | What the user said/corrected | Rule going forward | Status

---

## Style & Design Preferences

*(Established preferences about visual style)*

<!-- Example:
**Date:** 2026-03-15
**Category:** Animation
**Feedback:** "The card hover animation was too bouncy, make it smoother"
**Rule:** No spring physics on card hovers — use easeOut with duration 0.2s only
**Status:** Applied ✅
-->

---

## Code Approach Preferences

*(Preferences about how code should be structured)*

---

## Rejected Approaches

*(Things that were tried and explicitly rejected)*

---

## Approved Patterns

*(Patterns the user specifically liked and wants repeated)*

---

## Log

---
**Date:** 2026-03-16
**Category:** Process — Design iteration speed
**Feedback:** "it was very difficult for you to get what I was trying to say I spent 3 prompts for a single design fix"
**Rule:** When a visual fix doesn't work after ONE attempt, stop tweaking values. Diagnose CSS context first (overflow, z-index, stacking). Read the reference screenshot again. Understand the proportional language (rectangular = taller not wider). Fix the root cause, not the symptom.
**Status:** Applied to CLAUDE.md (Design Feedback Protocol) + design-agent.md + frontend-agent.md ✅
---

---
**Date:** 2026-03-16
**Category:** Design — Text Style
**Feedback:** "text I am seeing quite fancy I want minimalist"
**Rule:** No italic/mixed-weight headline tricks. No eyebrow badges. No decorative particles. Short subheadlines (1 line). Heading font-weight 500-600, not 700-800. Minimal copy always.
**Status:** Applied ✅

---
**Date:** 2026-03-16
**Category:** Design — Hero Stats Layout
**Feedback:** Stats should be defined by `NL-LandingStatsLayoutDraft.png` — 4 white floating cards at bottom of hero, half-overlapping into next section.
**Rule:** Stats cards use `absolute bottom-0 translate-y-1/2 z-20`. Next section needs extra `pt` to accommodate (currently `pt-28 lg:pt-36`).
**Status:** Applied ✅

---
**Date:** 2026-03-16
**Category:** Assets — Background Image
**Feedback:** Use the actual background image from screenshots (`NL-LandingPageBackgroundImage.jpg`) instead of Unsplash URL.
**Rule:** Hero background lives at `/images/hero-bg.jpg`. Never use external image URLs for hero/key images — always move to public folder.
**Status:** Applied ✅
