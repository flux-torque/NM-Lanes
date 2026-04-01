# Nomad Lanes — Build Plan

> **How to use:** When user says "start", "continue", "next", etc. — find the first unchecked ( `- [ ]` ) subphase, read the relevant agent skill file, and build it at production quality. Update status after completing.

**Status values:** `pending` | `active` | `completed` | `skipped`

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| v1.0 | 2026-03-XX | Initial project setup |
| v1.1 | 2026-04-01 | Full site build — foundation, landing page, trip detail page |
| v1.2 | 2026-04-02 | Trips & Treks pages, navbar improvements, testimonials, nav section links |

---

## v1.1 — Initial Build (Completed 2026-04-01)

### Phase 1: Foundation ✅
*Global configuration, types, data, and shared layout components.*

- [x] **1.1** Global Styles & Theme Setup — CSS variables, Tailwind theme, Google Fonts, base typography
- [x] **1.2** TypeScript Types — `trip.ts`, `navigation.ts`, `common.ts`
- [x] **1.3** Mock Data — 6 trips with full itinerary data, navigation data
- [x] **1.4** Navbar — transparent/scrolled states, mobile hamburger menu, scroll hook
- [x] **1.5** Footer — logo, links, social icons, dark charcoal background
- [x] **1.6** App Layout Wiring — route group, root layout, fonts, metadata

---

### Phase 2: Landing Page (`/`) ✅

- [x] **2.1** Hero Section — full-viewport, dark overlay, headline, CTAs, scroll indicator, entrance animations
- [x] **2.2** Featured Trips Section — TripCard component, 3-col grid, scroll-triggered stagger
- [x] **2.3** Why Us Section — 4 feature cards, stat strip, scroll-triggered animations
- [x] **2.4** CTA / Newsletter Section — email form, teal background, travel imagery
- [x] **2.5** Landing Page Assembly — all sections composed, SEO metadata

---

### Phase 4: Trip Detail Page (`/trips/[slug]`) ✅

- [x] **4.1** Page Setup & Data Fetching — `generateStaticParams`, `notFound()`, dynamic SEO
- [x] **4.2** Trip Hero Section — full-width image, stats row, breadcrumb, entrance animation
- [x] **4.3** Trip Overview Section — two-column layout, highlights, included/excluded lists
- [x] **4.4** Itinerary Timeline — day-by-day accordion, teal markers, scroll-triggered reveal
- [x] **4.5** Related Trips Section — 3 TripCards, same-category preference
- [x] **4.6** Sticky Booking Bar (Mobile) — bottom bar, IntersectionObserver hide logic

---

## v1.2 — Trips, Treks & UX Polish (Completed 2026-04-02)

### Phase 3: Trips & Treks Pages ✅

- [x] **3.1** Trips Page (`/trips`) — dark header with brand bg, 13% side gutters, SEO
- [x] **3.2** Filter Bar — category pills + duration pills, active teal highlight, client state
- [x] **3.3** Trips Grid (`TripsGrid.tsx`) — animated filter, stagger, empty state
- [x] **3.4** Trip Status Badges (`TripStatusBadge.tsx`) — Available / Almost Full / Sold Out
- [x] **3.5** Treks Page (`/treks`) — separate page, difficulty + duration filters, 13% gutters
- [x] **3.6** Trek Data — 3 new Trek-category trips (EBC, Annapurna Circuit, Tour du Mont Blanc)

### Navigation & UX ✅

- [x] Navbar — added Trips + Treks as separate links
- [x] Navbar contrast fix — `usePathname` forces solid state on light-bg pages
- [x] About → `/#about` (WhyUsSection), Contact → `/#contact` (CTASection) — hash scroll links
- [x] FeaturedTripsSection — Trips/Treks toggle switch, dynamic CTA label + href

### Landing Page Additions ✅

- [x] Testimonials Section — horizontal scroll carousel, branded scrollbar, arrow controls, 13% gutters, elevated cards

---

## Progress Summary

| Phase | Description | Version | Status |
|-------|-------------|---------|--------|
| 1 | Foundation (styles, types, data, layout) | v1.1 | ✅ Completed |
| 2 | Landing Page | v1.1 | ✅ Completed |
| 3 | Trips & Treks Pages | v1.2 | ✅ Completed |
| 4 | Trip Detail Page | v1.1 | ✅ Completed |
| UX | Navigation, testimonials, polish | v1.2 | ✅ Completed |

---

## Up Next — v1.3 (Fresh Start)

*To be defined by user.*
