# Mistakes & Learnings Log — Nomad Lanes

> **Purpose:** Track bugs, wrong approaches, and things to avoid repeating. Every agent should add entries here when something goes wrong or an approach is changed mid-implementation.
>
> **Format:** Date | Phase | What went wrong | How it was fixed | Rule going forward

---

## Log

---
**Date:** 2026-03-16
**Phase:** 2.1 — Hero Section
**What happened:** Took 3 user prompts to fix stat card shadows. Two separate failure modes:

**Failure 1 — Wrong diagnosis:**
Shadows weren't rendering on white background. Instead of diagnosing CSS context, I kept adjusting `rgba(0,0,0,x)` opacity values. The actual root cause was `overflow-hidden` on the `<section>` clipping the shadows at the section boundary. Cards use `translate-y-1/2` to overflow downward, so their shadows were cut off.

**Failure 2 — Wrong interpretation of size feedback:**
User said "make them more rectangular with reduced width and little height" — I interpreted this as desktop-first and changed wrong dimensions first. "More rectangular" meant taller (portrait) not wider (landscape). Should have re-read the draft screenshot immediately.

**Fixes:**
1. `overflow-hidden` moved from `<section>` → `<div className="absolute inset-0 overflow-hidden">` (background layer only)
2. Added `relative z-0` to FeaturedTripsSection
3. Increased `py-*`, decreased `px-*` on cards for portrait rectangle shape
4. Container width adjusted from `max-w-5xl` → `w-[65%] mx-auto`

**Rules established:**
- Never `overflow-hidden` on a section containing elements that must overflow its boundary
- When a visual doesn't render, diagnose CSS context BEFORE adjusting values
- "More rectangular" = taller (more py, less px) — re-read screenshot to confirm
- `bg-grey` is invalid Tailwind — always `bg-gray-*`
---

<!-- Entry format:
---
**Date:** 2026-03-15
**Phase:** 1.4 — Navbar
**What happened:** Used `position: fixed` on Navbar without accounting for scroll offset on anchored sections
**Fix:** Added `scroll-mt-20` to section elements to compensate for fixed header height
**Rule:** Always account for fixed header height (80px / `h-20`) when using anchor links or scroll targets
---
-->
