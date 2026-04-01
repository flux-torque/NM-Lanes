# Design Instructions — Nomad Lanes

> **How to use this file:** Add specific design notes, overrides, and screenshot-based instructions here. Claude will read this file when making design decisions. Reference screenshots from `.claude/screenshots/` when adding notes.
>
> **Format:** Add entries with a date, component/section reference, and the instruction.

---

## Screenshot References

| File | Shows |
|------|-------|
| `NL-LandingPage.jpg` | Landing page overall layout, hero, sections |
| `NL-UpcomingTrips.jpg` | Trips listing page with filter bar and cards |
| `NL-TripIternaryPage.jpg` | Trip detail page with itinerary layout |

---

## Global Design Overrides

- **Text should be minimalist** — no italic/mixed-weight tricks, no decorative eyebrow badges, no particles. Clean and direct.
- Subheadlines: one short sentence max. Less is more.
- Prefer `font-weight: 500-600` over 700-800 for headings — confident, not heavy.

---

## Landing Page Instructions

- **Hero background**: Use `/images/hero-bg.jpg` — mountain sunset silhouette image (moved from `.claude/screenshots/NL-LandingPageBackgroundImage.jpg`).
- **Stats layout**: 4 white cards (`rounded-2xl`, `shadow-lg`) absolutely positioned at `bottom-0` of hero with `translate-y-1/2` — they half-overlap into the FeaturedTripsSection below. See `NL-LandingStatsLayoutDraft.png`.
- **FeaturedTripsSection** must have `pt-28 pb-20 lg:pt-36 lg:pb-28` to account for stat card overlap.
- **No eyebrow badge** on hero — removed per user feedback (too fancy).
- **No floating particles** — removed per user feedback (not minimal).
- **Hero headline**: Clean Playfair Display, `font-weight: 600`, no italic mixing.

---

## Upcoming Trips Page Instructions

*(Add trips listing page specific instructions here)*

<!-- Example:
- 2026-03-15: Filter pills should be full-width scrollable row on mobile, not wrapping
- 2026-03-15: Trip cards should show the duration badge in the top-left of the image
-->

---

## Trip Itinerary Page Instructions

*(Add trip detail page specific instructions here)*

<!-- Example:
- 2026-03-15: Itinerary should use accordion style (collapsed by default), not always expanded
- 2026-03-15: Price sidebar should be sticky on desktop
-->

---

## Component-Specific Instructions

*(Add per-component overrides here)*

---

## Logo

**Current:** Text-based placeholder — "Nomad Lanes" with compass/travel SVG icon
**When official logo is received:** Replace the SVG in `src/components/layout/Navbar.tsx` and `src/components/layout/Footer.tsx`. Place the logo file in `public/images/logo.svg` (or `.png`).

---

## Image Direction

*(Add notes about image style, color treatment, or specific images to use)*

<!-- Example:
- Prefer aerial/drone shots for hero sections
- Trip card images should feel warm and golden-hour lit
- Avoid stock photo clichés (people pointing at maps, etc.)
-->

---

## Anything Else

*(Any other design notes that don't fit above categories)*
