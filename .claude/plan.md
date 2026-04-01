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

---

## v1.3 — Bug Fixes & UI Polish (Next Up)

> **Scope:** All issues that are bugs, visual regressions, or quick targeted fixes. No new page-level features. Ship fast, ship clean.

---

### 3.1 — Navbar: Ghost Line + Menu Item Sizing
**Agent:** Senior Frontend + Design Specialist
**Issues fixed:** #1, #2
**Root causes:**
- Issue #1: `border-b border-black/5` renders at the transition threshold (`scrollY > 48`) before `bg-white/95` fully fades in → a brief white artifact appears on scroll-up. Fix by removing `border-b` from scrolled state entirely and relying only on `shadow-sm` for separation. Lower threshold to `scrollY > 10`.
- Issue #2: Nav links at `text-sm px-4 py-2` are too small and cramped. Increase to `text-[15px]`, `px-5 py-2.5`, raise `gap` between items from `gap-1` to `gap-2`.

**Files:** `src/components/layout/Navbar.tsx`

**Tasks:**
- [ ] Change `isScrolled` threshold from `> 48` to `> 10`
- [ ] Remove `border-b border-black/5` from the scrolled class string — keep only `bg-white/95 backdrop-blur-md shadow-sm`
- [ ] Increase nav link size: `text-sm` → `text-[15px]`, `px-4` → `px-5`, `py-2` → `py-2.5`
- [ ] Increase gap between nav items: `gap-1` → `gap-2`
- [ ] Verify scroll-up and scroll-down transitions are clean at all scroll speeds

**Done when:** No white line artifact on scroll-up, nav items clearly legible and well-spaced.

---

### 3.2 — Stats Cards Responsiveness
**Agent:** Design Specialist + Senior Frontend
**Issue fixed:** #3
**Root cause:** Stats cards use `translate-y-1/2` to overlap into the next section. On mobile (`grid-cols-2`), the 2-row layout doubles the card height, causing the translate to push cards far into `FeaturedTripsSection` — overlapping content. The `w-[65%]` constraint also makes cards too narrow on small screens.

**Files:** `src/components/sections/HeroSection.tsx`, `src/components/sections/FeaturedTripsSection.tsx`

**Tasks:**
- [ ] On mobile (`< sm`): remove `translate-y-1/2`, let cards sit naturally at bottom of hero with normal flow. Apply `translate-y-1/2` only from `sm:` breakpoint up
- [ ] Change `w-[65%]` to `w-[90%] sm:w-[75%] lg:w-[65%]` so cards are wider on small screens
- [ ] Reduce card padding on mobile: `px-4 py-6` on mobile, `px-4 py-8` on desktop
- [ ] In `FeaturedTripsSection`, increase `pt-` on mobile to accommodate the non-translated cards: `pt-8 sm:pt-28 lg:pt-36`
- [ ] Verify at 320px, 375px, 768px — no overlap, no clipping

**Done when:** Stats cards sit cleanly at all breakpoints, no overlap into featured section content.

---

### 3.3 — Sticky Booking Bar Redesign
**Agent:** Senior Frontend + Design Specialist
**Issue fixed:** #6
**Root cause:** Bar shows `price + "Book Now"` but user wants a single `"View Pricing"` button that scrolls to the sidebar/booking section. Bar should hide when the booking section is already visible in viewport (since on desktop the sidebar is always visible, bar is `lg:hidden` already — on mobile the sidebar stacks below).

**Files:** `src/components/common/StickyBookingBar.tsx`, `src/components/sections/TripDetailClient.tsx`

**Tasks:**
- [ ] Replace price display + "Book Now" with a single full-width teal `"View Pricing"` button
- [ ] On click, smooth-scroll to `#booking-sidebar` anchor
- [ ] Add `id="booking-sidebar"` to the `<aside>` wrapper in `TripDetailClient.tsx`
- [ ] Add `IntersectionObserver` on `#booking-sidebar` — when sidebar enters viewport, hide the sticky bar
- [ ] Bar still only appears after `scrollY > 300` and remains `lg:hidden`
- [ ] Keep animation: slides up from bottom, slides down when hidden

**Done when:** Bar shows single CTA, scrolls to booking, disappears when booking section is in view on mobile.

---

### 3.4 — Coupon Discount Price Overflow
**Agent:** Senior Frontend
**Issue fixed:** #7
**Root cause:** In `TripSidebar.tsx`, the price row uses `flex items-center justify-between` inside `bg-gray-50 rounded-xl px-4 py-3`. When coupon applied, the row contains: `[strikethrough price]` + `[new price + "20% OFF" badge]`. The badge overflows the container width because both sides compete for horizontal space in a fixed-width box.

**Files:** `src/components/sections/TripSidebar.tsx`

**Tasks:**
- [ ] When coupon is NOT applied: show total price normally (single line)
- [ ] When coupon IS applied: switch price row to `flex-col gap-1` layout:
  - Row 1: strikethrough original price (smaller, gray)
  - Row 2: `flex items-center gap-2` → new discounted price (large, teal) + `20% OFF` badge inline
- [ ] Remove the `justify-between` split that causes overflow
- [ ] Ensure the grey box height expands naturally — no fixed height
- [ ] Test at sidebar's narrowest rendered width (mobile full-width)

**Done when:** Coupon applied shows all three elements cleanly inside the grey box at all widths.

---

### 3.5 — Testimonials: Size & Mobile Spacing
**Agent:** Design Specialist + Senior Frontend
**Issue fixed:** #5
**Root cause (too large):** Cards have `min-w-[300px] sm:min-w-[340px]`, `p-8`, and `gap-6` — slightly oversized. Heading text also at `text-4xl sm:text-5xl` which adds height to the section.
**Root cause (mobile border):** On mobile, `pl-4` padding on the scroll container is correct but `min-w-[300px]` makes the first card flush with screen edge since the scroll container's `pl-4` gets overridden by the negative margin pattern. The card needs explicit left margin or first-child padding.

**Files:** `src/components/sections/TestimonialsSection.tsx`

**Tasks:**
- [ ] Reduce card size: `min-w-[280px] sm:min-w-[310px]`, `p-6` (from `p-8`), `gap-4` (from `gap-6`)
- [ ] Reduce heading: `text-3xl sm:text-4xl` (from `text-4xl sm:text-5xl`)
- [ ] Section padding: `py-16 lg:py-20` (from `py-20 lg:py-28`)
- [ ] Fix mobile left spacing: add `first:ml-0` and ensure scroll container has `px-4 sm:px-8 lg:px-[13%]` — on mobile the left edge of the track must have padding that keeps first card off the border
- [ ] Use `scroll-pl-4 sm:scroll-pl-8` for native scroll snap alignment

**Done when:** Section is compact and premium, first card has breathing room from screen edge on all devices.

---

### 3.6 — Review Gender Icons
**Agent:** Design Specialist + Junior Frontend
**Issue fixed:** #10
**Root cause:** Reviews currently use colored circles with initials. User wants male/female icons instead.

**Files:** `src/components/sections/TestimonialsSection.tsx`

**Tasks:**
- [ ] Add `gender: "male" | "female"` field to each `Testimonial` interface and all 6 data objects
- [ ] Replace the `avatarColor` + initials circle with a gender icon component:
  - Male: Lucide `UserRound` icon in a teal circle
  - Female: Lucide `UserRound` icon in a charcoal circle (or use distinct styling)
  - Actually use two distinct styled avatar circles — male gets `bg-[#0d7377]`, female gets `bg-[#1a1a2e]`, both with the appropriate Lucide user icon in white
- [ ] Remove `initials` and `avatarColor` fields from data (replaced by `gender`)
- [ ] Keep the same card layout, only the avatar changes

**Done when:** All review cards show gender-appropriate icon avatars, no initials.

---

### 3.7 — Global Responsiveness Pass
**Agent:** Design Specialist + Senior Frontend
**Issue fixed:** #8
**Breakpoints to audit:** 320px · 375px · 768px · 1024px · 1280px · 1536px
**Pages:** `/` · `/trips` · `/treks` · `/trips/[slug]`

**Tasks:**
- [ ] **Landing page (`/`):** Hero text sizing, search bar wrapping on 320px, stats cards (fixed in 3.2), FeaturedTrips grid, WhyUs grid, Testimonials scroll, CTA form stack
- [ ] **Trips page (`/trips`):** Header, filter pills wrap on small screens, grid collapses 3→2→1
- [ ] **Treks page (`/treks`):** Same as trips, difficulty + duration filters wrap cleanly
- [ ] **Trip detail (`/trips/[slug]`):** Hero stats row, overview two-column → stacked, itinerary timeline, sidebar → below on mobile, sticky bar behavior
- [ ] **Navbar:** Ensure all 5 nav items fit at 768px before collapsing to hamburger — if tight, collapse at `lg:` instead of `md:`
- [ ] **Footer:** Multi-column → single column on mobile
- [ ] Fix any text overflow, broken layouts, cramped tap targets (min 44×44px) found during audit

**Done when:** All 4 pages look intentional and polished at every breakpoint. No orphaned elements, no overflow, no cramped tap targets.

---

### Phase 3 (v1.3) Quality Gate
**Agent:** Test Expert
```bash
npm run type-check   # 0 errors
npm run lint         # 0 warnings
npm run build        # clean pass
```
- Verify all 7 issues above are resolved
- Smoke test on mobile viewport (375px) in browser devtools
- Confirm sticky bar scroll-to behavior works end-to-end

---

## v1.4 — Feature Additions & Deep Polish

> **Scope:** New functionality on existing pages, advanced UI features, and a full design quality pass. Each subphase is self-contained and can be built independently.

---

### 4.1 — Hero Search: Type Dropdown + Redirect
**Agent:** Senior Frontend
**Issue fixed:** #4
**Context:** Hero search bar currently has Date / Budget / Who's coming. User wants a Trips/Treks selector that redirects to the respective listing page on search.

**Files:** `src/components/sections/HeroSection.tsx`

**Tasks:**
- [ ] Add a 4th dropdown field `"Type"` to the search bar between Budget and Guest — options: `["Trips", "Treks"]`, default: `"Trips"`
- [ ] Import `useRouter` from `next/navigation`
- [ ] Wire the Search button: on click, redirect to `/trips` if "Trips" selected, `/treks` if "Treks"
- [ ] On mobile: the search bar is 4 fields — ensure it stacks cleanly. On `sm+` it should be a single horizontal row (may need to make fields slightly narrower or allow 2+2 row wrap on `sm`, single row on `lg`)
- [ ] Keep all existing field state (date, budget, group) — they are UI-only for now, only the type drives navigation
- [ ] Smooth: show a brief loading state on the Search button while navigation happens

**Done when:** Selecting Trips + clicking Search navigates to `/trips`. Selecting Treks navigates to `/treks`. All screen sizes render the bar cleanly.

---

### 4.2 — Itinerary Page: Date Range Picker + Slot Filtering
**Agent:** Senior Frontend + Design Specialist
**Issue fixed:** #9 (part 1)
**Context:** Above the available date slots list in `TripOverview.tsx`, add a date range picker. When a range is selected, filter the shown slots to only those that fall within the range. If the range is shorter than the trip duration, show an inline error. This replaces or supplements the current date slot list.

**Files:** `src/components/sections/TripOverview.tsx`, `src/components/sections/TripDetailClient.tsx`, possibly a new `DateRangePicker.tsx`

**Tasks:**
- [ ] Create `src/components/common/DateRangePicker.tsx` — a clean inline calendar UI:
  - Two inputs: "From" date + "To" date (or a single dual-date calendar)
  - Brand styled: teal selected range, charcoal text, white bg, `rounded-xl`, `shadow-sm`
  - Use native `<input type="date">` styled to match the brand (no heavy external library)
- [ ] In `TripOverview.tsx`, add the date picker above the slots list with label "Pick your dates"
- [ ] Validation: if `(toDate - fromDate) < trip.duration days` → show inline error: `"Minimum {trip.duration} days required for this trip"` in amber/warning style
- [ ] Filter: only show `availableDates` slots where `departureDate >= fromDate && returnDate <= toDate`
- [ ] If no slots match: show empty state `"No departures available for selected dates — try a wider range"`
- [ ] Clear button resets filter and shows all slots
- [ ] Pass selected slot up to `TripDetailClient` so sidebar pricing updates accordingly

**Done when:** Date picker filters slots correctly, validation fires for short ranges, empty state shows when no slots match.

---

### 4.3 — Itinerary Page: Pickup / Drop Location + Pricing
**Agent:** Senior Frontend + Design Specialist
**Issue fixed:** #9 (part 2)
**Context:** Add two dropdowns (Pickup Location, Drop Location) to the sidebar. Base price is set for Delhi-Kashmere Gate. Other cities add a fixed hardcoded surcharge. Add a new entry to the "What's Included" list about intercity travel.

**Files:** `src/components/sections/TripSidebar.tsx`, `src/components/sections/TripOverview.tsx`, `src/types/trip.ts`

**Hardcoded location pricing data (add to a new `src/lib/data/locations.ts`):**
```
Delhi-Kashmere Gate  →  +₹0     (base)
Noida                →  +₹500
Gurgaon              →  +₹700
Jaipur               →  +₹1,500
Agra                 →  +₹1,200
Chandigarh           →  +₹2,000
Mumbai               →  +₹3,500
Bangalore            →  +₹4,000
```

**Tasks:**
- [ ] Create `src/lib/data/locations.ts` — export `PICKUP_LOCATIONS` array with `{ id, label, surcharge }` objects
- [ ] In `TripSidebar.tsx`, add two dropdowns (same style as Room Type dropdown) for Pickup and Drop location, defaulting to `Delhi-Kashmere Gate`
- [ ] Add `pickupSurcharge + dropSurcharge` to the per-person price calculation (surcharge applied per person, both ways)
- [ ] Show surcharge breakdown below the total: `"+ ₹X for pickup from [City]"` in small gray text when non-base city is selected
- [ ] In `TripOverview.tsx` "What's Included" list: add `"Intercity pickup & drop — airport/train station to assembly point (from select cities)"`
- [ ] Pass pickup/drop state up through `TripDetailClient` so `StickyBookingBar` price also reflects it

**Done when:** Selecting a non-base city updates the total price with correct surcharge. Included list mentions intercity travel. Mobile pricing reflects location selection.

---

### 4.4 — Itinerary PDF Download Button
**Agent:** Junior Frontend + Senior Frontend
**Issue fixed:** #12
**Context:** Add a download button on the trip detail page to download the itinerary as a PDF. For now, all trips use the same hardcoded sample PDF. Button is placed near the itinerary section heading.

**Files:** `src/components/sections/TripItinerary.tsx`, `public/documents/itinerary-sample.pdf` (create placeholder)

**Tasks:**
- [ ] Place a placeholder PDF at `public/documents/itinerary-sample.pdf` — create a minimal valid PDF file
- [ ] In `TripItinerary.tsx`, add a download button in the section header row (right-aligned, next to the "Day by Day" heading):
  - Icon: `Download` from lucide-react
  - Label: `"Download PDF"`
  - Style: outlined teal button `border border-[#0d7377] text-[#0d7377] hover:bg-[#0d7377] hover:text-white rounded-full px-4 py-2 text-sm transition-colors`
- [ ] Use `<a href="/documents/itinerary-sample.pdf" download>` — native browser download, no JS needed
- [ ] On mobile: show icon only (hide label text) to save space, keep full label on `sm+`
- [ ] Note in a code comment: `// TODO: replace with trip-specific PDF once generation is implemented`

**Done when:** Download button appears on itinerary page, clicking it downloads the sample PDF on all devices.

---

### 4.5 — Design Polish Pass
**Agent:** Design Specialist + Animation Specialist
**Issue fixed:** #11
**Context:** Full visual quality review of all pages. Fix anything that looks amateur, inconsistent, or misaligned. No new features — pure visual and spacing improvements.

**Audit checklist:**
- [ ] **Typography consistency** — verify Playfair Display used for all headings, Inter for all body/UI. Check font-weight hierarchy is consistent across sections
- [ ] **Section spacing rhythm** — `py-20 lg:py-28` everywhere, no orphaned sections with inconsistent padding
- [ ] **Color usage** — teal only on CTAs, links, and accents. Amber only on badges and stars. Charcoal for headings. Ensure no off-brand colors crept in
- [ ] **Card consistency** — TripCards, feature cards, testimonial cards should all use `rounded-2xl` or `rounded-3xl` consistently. Shadows consistent (`shadow-sm` rest, `shadow-md` hover for most)
- [ ] **Button consistency** — primary teal filled rounded-full, secondary outlined rounded-full, tertiary text-only. Audit every button on every page
- [ ] **Landing page** — review FeaturedTripsSection toggle switch visual quality, WhyUs stat strip alignment, CTA section background quality
- [ ] **Trips / Treks pages** — filter pill active state refinement, grid gap, header section proportions
- [ ] **Trip detail page** — sidebar card shadow, price hierarchy, itinerary timeline visual quality, related trips spacing
- [ ] **Micro-interactions** — verify all hover states have `transition-colors duration-200`, no jarring flashes
- [ ] **Empty states and edge cases** — "No trips found" state in TripsGrid, sold-out trip card appearance

**Done when:** Every page looks intentional, premium, and consistent. No visual inconsistencies remain.

---

### Phase 4 (v1.4) Quality Gate
**Agent:** Test Expert + Deployment Specialist
```bash
npm run type-check   # 0 errors
npm run lint         # 0 warnings
npm run build        # clean pass
```
- All 5 subphases verified end-to-end
- Date picker flow tested: valid range, short range, no slots found
- Location surcharge math verified for all 8 cities
- PDF download works on mobile and desktop
- Design polish verified at all 6 breakpoints
- Full page performance check (no unnecessary re-renders, `"use client"` audit)

---

## Progress Summary

| Phase | Description | Version | Status |
|-------|-------------|---------|--------|
| 1 | Foundation (styles, types, data, layout) | v1.1 | ✅ Completed |
| 2 | Landing Page | v1.1 | ✅ Completed |
| 3 | Trips & Treks Pages | v1.2 | ✅ Completed |
| 4 | Trip Detail Page | v1.1 | ✅ Completed |
| UX | Navigation, testimonials, polish | v1.2 | ✅ Completed |
| v1.3 | Bug fixes & UI polish (7 issues) | v1.3 | ⬜ Pending |
| v1.4 | Feature additions & deep polish (5 issues) | v1.4 | ⬜ Pending |
