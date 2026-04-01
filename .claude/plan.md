# Nomad Lanes — Build Plan

> **How to use:** When user says "start", "continue", "next", etc. — find the first unchecked ( `- [ ]` ) subphase, read the relevant agent skill file, and build it at production quality. Update status after completing.

**Status values:** `pending` | `active` | `completed` | `skipped`

---

## Phase 1: Foundation
*Global configuration, types, data, and shared layout components.*

### 1.1 — Global Styles & Theme Setup
- [x] Completed
**Agent:** Colors Agent + Frontend Agent
**Tasks:**
- Configure CSS custom properties in `globals.css` for all brand colors as variables
- Set up Tailwind theme extension with brand colors, font families
- Add Google Fonts (Inter + Playfair Display) to root layout
- Set up base typography classes
- Remove all default Next.js SVG files from `/public` that aren't needed (file.svg, globe.svg, next.svg, vercel.svg, window.svg)
- Clean up `page.tsx` (remove coming-soon content — will be replaced in Phase 2)

**Done when:** Brand fonts render, color variables work in Tailwind, page is blank/clean.

---

### 1.2 — TypeScript Types
- [x] Completed
**Agent:** Frontend Agent
**Tasks:**
- Create `src/types/trip.ts` — Trip, TripDay, TripHighlight, TripCategory, TripStatus interfaces
- Create `src/types/navigation.ts` — NavItem interface
- Create `src/types/common.ts` — shared types (SEOMetadata, ImageData, etc.)

**Done when:** All types export correctly, `npm run type-check` passes.

---

### 1.3 — Mock Data
- [x] Completed
**Agent:** Frontend Agent
**Tasks:**
- Create `src/lib/data/trips.ts` — 4-6 realistic mock trips with full itinerary data
  - Each trip needs: slug, title, destination, country, duration, price, category, status, highlights, itinerary (day-by-day), images, included/excluded lists, group size, difficulty
- Create `src/lib/data/navigation.ts` — nav items array

**Done when:** Data exported and typed correctly.

---

### 1.4 — Navbar Component
- [x] Completed
**Agent:** Frontend Agent + Design Agent + Responsiveness Agent
**Tasks:**
- Create `src/components/layout/Navbar.tsx`
  - Logo: text-based "Nomad Lanes" with a compass/globe SVG placeholder (until official logo provided)
  - Nav links: Home, Trips, About (link to future pages — non-functional for now)
  - CTA button: "Book a Trip" (Teal, rounded)
  - Transparent on top of hero, solid background on scroll (useScrollPosition hook)
  - Mobile: hamburger menu → full-screen slide-down menu
- Create `src/hooks/useScrollPosition.ts`
- Create `src/components/layout/MobileMenu.tsx`
- **Responsiveness check:** Desktop nav collapses correctly at `md` breakpoint, mobile menu works

**Done when:** Navbar renders, scroll behavior works, mobile menu opens/closes, responsiveness passes.

---

### 1.5 — Footer Component
- [x] Completed
**Agent:** Frontend Agent + Design Agent + Responsiveness Agent
**Tasks:**
- Create `src/components/layout/Footer.tsx`
  - Logo + tagline
  - Quick links columns: Explore (Home, Trips, About), Company (Coming Soon pages as disabled)
  - Social icons (Instagram, Facebook, Twitter/X) — placeholder hrefs
  - Copyright line
  - Dark charcoal background (`#1a1a2e`), white text
- **Responsiveness check:** Multi-column → single column on mobile

**Done when:** Footer renders, responsive, all links present.

---

### 1.6 — App Layout Wiring
- [x] Completed
**Agent:** Frontend Agent
**Tasks:**
- Create route group `src/app/(main)/layout.tsx` that wraps pages with Navbar + Footer
- Update `src/app/layout.tsx` (root) to set fonts, metadata, viewport
- Move or rebuild `src/app/page.tsx` as redirect or placeholder to `(main)` group

**Done when:** Navigating to `/` shows Navbar + Footer wrapping content, fonts load.

---

### Phase 1 Final Check
- [x] Completed
**Agent:** Testing Agent
```bash
npm run type-check
npm run lint
npm run build
```
Responsiveness Agent: audit Navbar and Footer at all breakpoints.

---

## Phase 2: Landing Page (`/`)
*Hero, Featured Trips, Why Choose Us, CTA Section.*

### 2.1 — Hero Section
- [x] Completed
**Agent:** Design Agent + Animation Agent + Frontend Agent
**Tasks:**
- Create `src/components/sections/HeroSection.tsx`
  - Full-viewport height hero
  - Background: large travel image (use a placeholder/gradient until real images provided) with dark overlay
  - Headline: Playfair Display, large, white — "Your Journey, Your Story"
  - Subheadline: Inter, muted white — short brand description
  - Two CTAs: "Explore Trips" (Teal filled) + "Learn More" (white outline)
  - Scroll indicator arrow (animated bounce — one exception to no-bounce rule since it's a common UX pattern for "scroll")
- **Animations:** Headline fades in (0.7s), subheadline fades in (delay 0.2s), CTAs fade in (delay 0.4s)
- **Responsiveness check:** Font sizes scale on mobile, CTAs stack on small screens

**Done when:** Hero renders with placeholder image/gradient, animations play on load, responsive.

---

### 2.2 — Featured Trips Section
- [x] Completed
**Agent:** Design Agent + Frontend Agent + Animation Agent
**Tasks:**
- Create `src/components/common/TripCard.tsx`
  - Image (next/image), destination badge (Amber), title, duration, price, "View Details" link
  - Hover: image scale 1.04, card shadow deepens
  - Link to `/trips/[slug]`
- Create `src/components/sections/FeaturedTripsSection.tsx`
  - Section heading + subheading
  - 3-column grid of TripCards (first 3 from mock data marked as featured)
  - "View All Trips" CTA button
  - Scroll-triggered entrance animation with stagger on cards
- **Responsiveness check:** 3-col → 2-col → 1-col on mobile

**Done when:** Cards display with mock data, hover effects work, stagger animation fires on scroll.

---

### 2.3 — Why Choose Us Section
- [x] Completed
**Agent:** Design Agent + Animation Agent + Frontend Agent
**Tasks:**
- Create `src/components/sections/WhyUsSection.tsx`
  - 4 feature cards: Expert Guides, Curated Experiences, 24/7 Support, Small Groups
  - Icon (Lucide) + heading + description per card
  - Sand background (`#f9f5f0`), clean whitespace
  - Scroll-triggered fade-in stagger
- **Responsiveness check:** 4-col → 2-col → 1-col

**Done when:** Section renders, animations trigger on scroll, responsive.

---

### 2.4 — CTA / Newsletter Section
- [x] Completed
**Agent:** Design Agent + Frontend Agent
**Tasks:**
- Create `src/components/sections/CTASection.tsx`
  - Dark teal background
  - Bold headline + short copy
  - Email input + "Get Inspired" submit button
  - No actual form submission (UI only for now)
  - Subtle background pattern or gradient
- **Responsiveness check:** Input and button stack on mobile

**Done when:** Section renders, form UI looks polished, responsive.

---

### 2.5 — Landing Page Assembly
- [x] Completed
**Agent:** Frontend Agent
**Tasks:**
- Build `src/app/(main)/page.tsx` (Landing page)
- Import and compose: HeroSection + FeaturedTripsSection + WhyUsSection + CTASection
- Set page metadata (title, description, OG tags)

**Done when:** Full landing page renders end-to-end.

---

### Phase 2 Final Check
- [x] Completed
**Agent:** Testing Agent + Responsiveness Agent
- Full responsiveness audit of landing page at all breakpoints
- All animations fire correctly
- No TypeScript or lint errors
- `npm run build` succeeds

---

## Phase 3: Upcoming Trips Page (`/trips`)
*Trip listing with filtering.*

### 3.1 — Page Layout & Structure
- [ ] Pending
**Agent:** Frontend Agent + Design Agent
**Tasks:**
- Create `src/app/(main)/trips/page.tsx`
- Page header: "Upcoming Trips" + subheading, teal underline accent
- Set SEO metadata
- Connect to mock trips data

**Done when:** Page renders with heading, no content sections yet.

---

### 3.2 — Filter Bar
- [ ] Pending
**Agent:** Frontend Agent + Design Agent
**Tasks:**
- Create `src/components/sections/TripFilterBar.tsx` (`"use client"`)
  - Category filter pills: All, Adventure, Cultural, Beach, Mountain, City
  - Duration filter: Any, 1-7 days, 7-14 days, 14+ days
  - Active filter highlighted in Teal
  - Smooth pill active transition
- Filter state managed with `useState` or URL search params

**Done when:** Filter pills render, clicking updates active state.

---

### 3.3 — Trips Grid
- [ ] Pending
**Agent:** Frontend Agent + Animation Agent + Responsiveness Agent
**Tasks:**
- Create `src/components/sections/TripsGrid.tsx`
  - Filtered trips displayed as TripCard grid (reuse from Phase 2.2)
  - "No trips found" empty state
  - Stagger animation when grid content changes (filter change)
  - Responsive: 3-col → 2-col → 1-col
- **Responsiveness check:** Grid collapses correctly, cards maintain proper height

**Done when:** Grid renders all trips, filter bar controls which cards show, responsive.

---

### 3.4 — Trip Status Badges
- [ ] Pending
**Agent:** Design Agent + Frontend Agent
**Tasks:**
- Create `src/components/common/TripStatusBadge.tsx`
  - Variants: "Available" (green), "Almost Full" (amber), "Sold Out" (red/muted)
  - Apply to TripCard in grid

**Done when:** Cards show correct status badges based on mock data.

---

### Phase 3 Final Check
- [ ] Pending
**Agent:** Testing Agent + Responsiveness Agent
- Filter functionality works end-to-end
- Responsive at all breakpoints
- No TypeScript or lint errors
- `npm run build` succeeds

---

## Phase 4: Trip Detail Page (`/trips/[slug]`)
# Use TripIternaryScreenshot design for reference and design accoridingly
*Full itinerary, pricing, and booking CTA.*

### 4.1 — Page Setup & Data Fetching
- [x] Completed
**Agent:** Frontend Agent
**Tasks:**
- Create `src/app/(main)/trips/[slug]/page.tsx`
- `generateStaticParams` for all trip slugs (static generation)
- `notFound()` for invalid slugs
- Set dynamic SEO metadata per trip
- Create `src/lib/trips.ts` helper: `getTripBySlug()`, `getAllTrips()`

**Done when:** Valid slug routes render, invalid slug shows 404, build generates static pages.

---

### 4.2 — Trip Hero Section
- [x] Completed
**Agent:** Design Agent + Animation Agent + Frontend Agent
**Tasks:**
- Create `src/components/sections/TripHero.tsx`
  - Full-width image with dark gradient overlay
  - Trip title (Playfair Display, large, white)
  - Destination + country badge
  - Key stats row: duration, group size, difficulty, price
  - Breadcrumb: Home > Trips > [Trip Name]
  - Entrance animation: content slides up on load

**Done when:** Hero renders with mock trip data, animations play, responsive.

---

### 4.3 — Trip Overview Section
- [x] Completed
**Agent:** Frontend Agent + Design Agent
**Tasks:**
- Create `src/components/sections/TripOverview.tsx`
  - Two-column: description + highlights list (left) | price sidebar (right)
  - Highlights: Lucide check icons + text
  - Price sidebar: price display, duration, group size, "Book This Trip" CTA (Teal button)
  - Included / Not Included lists with icons (check/x)

**Done when:** Overview section renders with proper two-column layout, responsive (stacks on mobile).

---

### 4.4 — Itinerary Timeline
- [x] Completed
**Agent:** Frontend Agent + Design Agent + Animation Agent
**Tasks:**
- Create `src/components/sections/TripItinerary.tsx`
  - Day-by-day accordion or always-expanded timeline
  - Timeline visual: vertical line with day markers (Teal circles)
  - Each day: "Day N" label, title, description
  - Scroll-triggered reveal per day (stagger as user scrolls)

**Done when:** All days render, timeline looks polished, animations trigger on scroll.

---

### 4.5 — Related Trips Section
- [x] Completed
**Agent:** Frontend Agent + Design Agent
**Tasks:**
- Create `src/components/sections/RelatedTrips.tsx`
  - "You Might Also Like" heading
  - 3 TripCards (excluding current trip, same category preferred)
  - Reuse TripCard component

**Done when:** 3 related trips render, links work correctly.

---

### 4.6 — Sticky Booking Bar (Mobile)
- [x] Completed
**Agent:** Frontend Agent + Responsiveness Agent
**Tasks:**
- Create `src/components/common/StickyBookingBar.tsx` (`"use client"`)
  - Only visible on mobile/tablet (`lg:hidden`)
  - Sticks to bottom: price + "Book Now" button
  - Hides when hero CTA is in view (IntersectionObserver)

**Done when:** Bar appears on scroll on mobile, hides when top CTA is visible.

---

### Phase 4 Final Check
- [ ] Pending
**Agent:** Testing Agent + Responsiveness Agent
- Static generation works for all slugs
- All sections render correctly end-to-end
- Sticky bar behavior correct on mobile
- Full responsiveness audit
- `npm run build` succeeds

---

## Phase 5: Polish & Production Readiness
*Performance, SEO, accessibility, and final quality pass.*

### 5.1 — Performance Audit
- [ ] Pending
**Agent:** Deployment Agent
**Tasks:**
- Audit all `next/image` usage — proper sizes, priority flags on above-fold images
- Check for unnecessary `"use client"` usage
- Verify no large client-side bundles
- Add `loading="lazy"` where appropriate

---

### 5.2 — SEO & Metadata
- [ ] Pending
**Agent:** Deployment Agent
**Tasks:**
- Verify metadata on all 3 pages (title, description, OG image, canonical)
- Add `robots.txt`
- Add `sitemap.ts` (Next.js static sitemap)

---

### 5.3 — Accessibility Audit
- [ ] Pending
**Agent:** Testing Agent
**Tasks:**
- All images have descriptive `alt` text
- All interactive elements keyboard navigable
- Focus styles visible
- Color contrast ratios verified (WCAG AA)
- Heading hierarchy correct (one H1 per page)

---

### 5.4 — Final Responsiveness Pass
- [ ] Pending
**Agent:** Responsiveness Agent
**Tasks:**
- Full audit of every page at all breakpoints
- Fix any remaining issues
- Verify touch targets on mobile (minimum 44×44px)

---

### 5.5 — Build & Deploy Prep
- [ ] Pending
**Agent:** Deployment Agent
**Tasks:**
- `npm run build` — clean pass, no warnings
- `npm run lint` — zero issues
- `npm run type-check` — zero issues
- Clean up any debug code
- Verify `.env.local.example` is complete and accurate

---

## Progress Summary

| Phase | Description | Status |
|-------|-------------|--------|
| 1 | Foundation (styles, types, data, layout) | ✅ Completed |
| 2 | Landing Page | ✅ Completed |
| 3 | Upcoming Trips Page | ⬜ Pending |
| 4 | Trip Detail Page | ✅ Completed |
| 5 | Polish & Production | ⬜ Pending |
