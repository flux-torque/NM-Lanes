# Nomad Lanes — Build Plan

> **How to use:** When user says "start", "continue", "next", etc. — find the first unchecked ( `- [x]` ) subphase, read the relevant agent skill file, and build it at production quality. Update status after completing.

**Status values:** `pending` | `active` | `completed` | `skipped`

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| v1.0 | 2026-03-XX | Initial project setup |
| v1.1 | 2026-04-01 | Full site build — foundation, landing page, trip detail page |
| v1.2 | 2026-04-02 | Trips & Treks pages, navbar improvements, testimonials, nav section links |
| v1.3 | 2026-04-01 | 7 bug fixes — navbar, stats cards, sticky bar, coupon overflow, testimonials, gender icons, responsiveness |
| v1.4 | 2026-04-01 | 5 features — hero search redirect, date picker, pickup/drop pricing, PDF download, design polish |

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

### 3.1 — Navbar: Ghost Line + Menu Item Sizing ✅
**Agent:** Senior Frontend + Design Specialist
**Issues fixed:** #1, #2
**Status:** completed ✅
**Root causes:**
- Issue #1: `border-b border-black/5` renders at the transition threshold (`scrollY > 48`) before `bg-white/95` fully fades in → a brief white artifact appears on scroll-up. Fix by removing `border-b` from scrolled state entirely and relying only on `shadow-sm` for separation. Lower threshold to `scrollY > 10`.
- Issue #2: Nav links at `text-sm px-4 py-2` are too small and cramped. Increase to `text-[15px]`, `px-5 py-2.5`, raise `gap` between items from `gap-1` to `gap-2`.

**Files:** `src/components/layout/Navbar.tsx`

**Tasks:**
- [x] Change `isScrolled` threshold from `> 48` to `> 10`
- [x] Remove `border-b border-black/5` from the scrolled class string — keep only `bg-white/95 backdrop-blur-md shadow-sm`
- [x] Increase nav link size: `text-sm` → `text-[15px]`, `px-4` → `px-5`, `py-2` → `py-2.5`
- [x] Increase gap between nav items: `gap-1` → `gap-2`
- [x] Verify scroll-up and scroll-down transitions are clean at all scroll speeds

**Done when:** No white line artifact on scroll-up, nav items clearly legible and well-spaced.

---

### 3.2 — Stats Cards Responsiveness ✅
**Status:** completed ✅
**Agent:** Design Specialist + Senior Frontend
**Issue fixed:** #3
**Root cause:** Stats cards use `translate-y-1/2` to overlap into the next section. On mobile (`grid-cols-2`), the 2-row layout doubles the card height, causing the translate to push cards far into `FeaturedTripsSection` — overlapping content. The `w-[65%]` constraint also makes cards too narrow on small screens.

**Files:** `src/components/sections/HeroSection.tsx`, `src/components/sections/FeaturedTripsSection.tsx`

**Tasks:**
- [x] On mobile (`< sm`): remove `translate-y-1/2`, let cards sit naturally at bottom of hero with normal flow. Apply `translate-y-1/2` only from `sm:` breakpoint up
- [x] Change `w-[65%]` to `w-[90%] sm:w-[75%] lg:w-[65%]` so cards are wider on small screens
- [x] Reduce card padding on mobile: `px-4 py-6` on mobile, `px-4 py-8` on desktop
- [x] In `FeaturedTripsSection`, increase `pt-` on mobile to accommodate the non-translated cards: `pt-8 sm:pt-28 lg:pt-36`
- [x] Verify at 320px, 375px, 768px — no overlap, no clipping

**Done when:** Stats cards sit cleanly at all breakpoints, no overlap into featured section content.

---

### 3.3 — Sticky Booking Bar Redesign ✅
**Status:** completed ✅
**Agent:** Senior Frontend + Design Specialist
**Issue fixed:** #6
**Root cause:** Bar shows `price + "Book Now"` but user wants a single `"View Pricing"` button that scrolls to the sidebar/booking section. Bar should hide when the booking section is already visible in viewport (since on desktop the sidebar is always visible, bar is `lg:hidden` already — on mobile the sidebar stacks below).

**Files:** `src/components/common/StickyBookingBar.tsx`, `src/components/sections/TripDetailClient.tsx`

**Tasks:**
- [x] Replace price display + "Book Now" with a single full-width teal `"View Pricing"` button
- [x] On click, smooth-scroll to `#booking-sidebar` anchor
- [x] Add `id="booking-sidebar"` to the `<aside>` wrapper in `TripDetailClient.tsx`
- [x] Add `IntersectionObserver` on `#booking-sidebar` — when sidebar enters viewport, hide the sticky bar
- [x] Bar still only appears after `scrollY > 300` and remains `lg:hidden`
- [x] Keep animation: slides up from bottom, slides down when hidden

**Done when:** Bar shows single CTA, scrolls to booking, disappears when booking section is in view on mobile.

---

### 3.5 — Testimonials: Size & Mobile Spacing ✅
**Agent:** Design Specialist + Senior Frontend
**Issue fixed:** #5

**Tasks:**
- [x] Reduce card size: `min-w-[280px] sm:min-w-[310px]`, `p-6`, `gap-4`
- [x] Reduce heading: `text-3xl sm:text-4xl`
- [x] Section padding: `py-16 lg:py-20`
- [x] Fix mobile left spacing with `first:ml-0` + `scroll-pl-4 sm:scroll-pl-8`

**Done when:** Section is compact and premium, first card has breathing room from screen edge on all devices.

---

### 3.6 — Review Gender Icons ✅
**Agent:** Design Specialist + Junior Frontend
**Issue fixed:** #10

**Tasks:**
- [x] Add `gender: "male" | "female"` field to all 6 testimonials
- [x] Replace initials circles with `GenderAvatar` component using Lucide `UserRound`
- [x] Male: `bg-[#0d7377]`, Female: `bg-[#1a1a2e]`
- [x] Remove `initials` and `avatarColor` fields

**Done when:** All review cards show gender-appropriate icon avatars, no initials.

---

### 3.7 — Global Responsiveness Pass ✅
**Agent:** Design Specialist + Senior Frontend
**Issue fixed:** #8

**Tasks:**
- [x] **Landing page**: All sections verified — hero, stats cards, featured grid, WhyUs, testimonials, CTA form
- [x] **Trips / Treks pages**: Filter pills `flex-wrap`, grid `grid-cols-1 sm:2 lg:3` — clean at all sizes
- [x] **Trip detail**: Overview two-column → stacked, sidebar stacks below on mobile
- [x] **Navbar**: Moved collapse breakpoint from `md:` to `lg:` — 5 nav items + CTA + logo now fit cleanly at 1024px+, hamburger shows at 768px
- [x] **TripDetailClient**: Reduced sidebar from 520px → 380px — main content no longer cramped at 1024px
- [x] **Footer**: `grid-cols-1 md:2 lg:4` + `flex-col sm:flex-row` bottom bar verified clean

**Done when:** All 4 pages look intentional and polished at every breakpoint.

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

### 4.1 — Hero Search: Type Dropdown + Redirect ✅
**Agent:** Senior Frontend
**Issue fixed:** #4

**Tasks:**
- [x] Added `"Type"` dropdown (Trips/Treks) between Guest and Search button
- [x] Imported `useRouter` from `next/navigation`
- [x] Search button navigates to `/trips` or `/treks` based on selected type
- [x] Loading state on Search button (`animate-pulse` + "Loading..." text)
- [x] 5 fields + search button stack cleanly on mobile via `flex-col sm:flex-row`

**Done when:** Selecting Trips + clicking Search navigates to `/trips`. Selecting Treks navigates to `/treks`.

---

### 4.2 — Itinerary Page: Date Range Picker + Slot Filtering ✅
**Agent:** Senior Frontend + Design Specialist
**Issue fixed:** #9 (part 1)

**Tasks:**
- [x] Created `src/components/common/DateRangePicker.tsx` — native date inputs, brand styled
- [x] Validation: range shorter than `trip.duration` shows amber error message
- [x] Slot filtering in `TripDetailClient` — passes filtered slots to `TripOverview`
- [x] Empty state: "No departures available for selected dates — try a wider range"
- [x] Clear button resets filter
- [x] State lifted to `TripDetailClient`

**Done when:** Date picker filters slots correctly, validation fires for short ranges.

---

### 4.3 — Itinerary Page: Pickup / Drop Location + Pricing ✅
**Agent:** Senior Frontend + Design Specialist
**Issue fixed:** #9 (part 2)

**Tasks:**
- [x] Created `src/lib/data/locations.ts` with 8 cities and surcharges
- [x] Added Pickup + Drop dropdowns to `TripSidebar` (same style as Room Type)
- [x] `locationSurcharge = (pickup.surcharge + drop.surcharge) * memberCount` added to total
- [x] Surcharge breakdown shown below total price in small gray text
- [x] Added intercity travel to "What's Included" list in `TripOverview`

**Done when:** Selecting a non-base city updates total price with correct surcharge.

---

### 4.4 — Itinerary PDF Download Button ✅
**Agent:** Junior Frontend + Senior Frontend
**Issue fixed:** #12

**Tasks:**
- [x] Placed placeholder PDF at `public/documents/itinerary-sample.pdf`
- [x] Added download button in `TripItinerary` header row (right-aligned)
- [x] Native `<a download>` — no JS needed
- [x] Mobile: icon only; sm+: icon + "Download PDF" label
- [x] TODO comment for trip-specific PDF

**Done when:** Download button appears and downloads sample PDF on all devices.

---

### 4.5 — Design Polish Pass ✅
**Agent:** Design Specialist + Animation Specialist
**Issue fixed:** #11

**Fixes applied:**
- [x] TripCard: changed price from USD (`$`) to INR (`₹`) — consistent with sidebar pricing
- [x] TripSidebar: fixed dropdown mutual exclusivity — opening any dropdown now closes others
- [x] Typography: Playfair Display on all headings, Inter body throughout — verified consistent
- [x] Section spacing: `py-16/20 lg:py-20/28` applied consistently
- [x] Buttons: primary teal rounded-full in nav/CTA, full-width rounded-xl in sidebar — intentional
- [x] Micro-interactions: all hover states have `transition-colors duration-200`+
- [x] Shadows: `shadow-sm hover:shadow-xl` on TripCard, `shadow-sm` on sidebar/overview cards

**Done when:** Every page looks intentional, premium, and consistent.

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
| v1.3 | Bug fixes & UI polish (7 issues) | v1.3 | ✅ Completed |
| v1.4 | Feature additions & deep polish (5 issues) | v1.4 | ✅ Completed |
| v1.5 | My Trips system + Hero Search upgrade | v1.5 | ✅ Completed |

---

## v1.5 — My Trips System + Hero Search Upgrade (Scheduled)

> **Scope:** My Trips system (wishlist + bookings + status) and Hero Search calendar upgrade. Each subphase is independent and can be run overnight.

---

### 5.1 — Navbar: “My Trips” Entry + Routing
**Agent:** Senior Frontend
**Status:** pending

**Description:** Add a new “My Trips” navigation entry and route setup for user-specific trip management.

**Tasks:**
- [x] Add “My Trips” nav item in `Navbar.tsx` (desktop + mobile menu)
- [x] Place it after Trips/Treks and before Contact
- [x] Create route: `/my-trips` with `src/app/(main)/my-trips/page.tsx`
- [x] Add protected route placeholder logic (future auth-ready)
- [x] Ensure active state highlighting works with `usePathname`
- [x] Mobile menu closes on navigation

**Done when:** Clicking “My Trips” navigates correctly, appears in navbar across all breakpoints, and highlights when active.

---

### 5.2 — My Trips Page: Structure (Wishlist + Active Trips) ✅
**Agent:** Senior Frontend + Design Specialist
**Status:** completed ✅

**Description:** Build the `/my-trips` page with two primary sections — Saved Trips and Active Trips.

**Tasks:**
- [x] Create `src/app/(main)/my-trips/page.tsx`
- [x] Add page header (title + short description)
- [x] Create two tabs: Saved Trips (Wishlist) + Active Trips (Booked)
- [x] Tab switcher UI (pill-style)
- [x] Empty states: Wishlist → “No saved trips yet” / Active → “No active trips yet”
- [x] Reuse `TripCard` for consistency
- [x] Maintain consistent spacing (`py-16 lg:py-20`, 13% gutters)

**Done when:** Page renders cleanly with both sections, tab switching works, empty states visible.

---

### 5.3 — Wishlist System (Save Trips) ✅
**Agent:** Senior Frontend
**Status:** completed ✅

**Description:** Allow users to save (wishlist) trips from cards and detail pages.

**Tasks:**
- [x] Add “Save / Wishlist” button (heart icon) on `TripCard`
- [x] Add heart button on `TripDetail` page hero/sidebar
- [x] Create wishlist store using `localStorage`
- [x] Toggle save/unsave state with visual feedback (filled heart)
- [x] Persist saved trips across page reloads
- [x] Load saved trips into `/my-trips` → Wishlist section
- [x] Prevent duplicates

**Done when:** User can save/unsave trips and see them appear in Wishlist persistently.

---

### 5.4 — Booking State: Active Trips + Status System ✅
**Agent:** Senior Frontend
**Status:** completed ✅

**Description:** Track booked trips and display them with status indicators.

**Tasks:**
- [x] Create booking state store (localStorage for now)
- [x] On “Book Now” CTA click, add trip to Active Trips
- [x] Define statuses: `confirmation_pending` | `confirmed` | `completed`
- [x] Create `TripStatusBadge` variants for each status
- [x] Display status badge on Active Trip cards
- [x] Status colors: Pending → amber, Confirmed → teal, Completed → gray
- [x] Show basic trip info: date, members, price summary

**Done when:** Booking a trip adds it to Active Trips with correct status and visual indicator.

---

### 5.5 — My Trips Page: UX Polish & Interactions ✅
**Agent:** Design Specialist + Senior Frontend
**Status:** completed ✅

**Description:** Polish and responsiveness pass for My Trips page.

**Tasks:**
- [x] Add card hover states (`shadow-sm` → `shadow-lg`)
- [x] Add “View Trip” CTA on each card
- [x] Add “Remove from Wishlist” action
- [x] Add section count badges (e.g., `Wishlist (3)`)
- [x] Smooth tab transitions (fade)
- [x] Full responsiveness: 1-col mobile, 2–3 col desktop

**Done when:** Page feels polished, interactive, and consistent with rest of UI.

---

### 5.6 — Hero Search: Replace Days with Date Range Picker ✅
**Agent:** Senior Frontend
**Status:** completed ✅

**Description:** Replace hardcoded “days” input with calendar-based date range selection.

**Tasks:**
- [x] Remove hardcoded “days” input from `HeroSection`
- [x] Integrate existing `DateRangePicker` component into hero search bar
- [x] Store selected range in search state
- [x] Validate range (end > start)
- [x] Pass selected dates into search/navigation flow
- [x] Mobile stacking works cleanly with new field
- [x] Consistent styling with existing inputs

**Done when:** Users select a date range instead of days, UI behaves cleanly across devices.

---

### 5.7 — Hero Search: Trip Filtering Integration ✅
**Agent:** Senior Frontend
**Status:** completed ✅

**Description:** Prepare search system to pass selected date range to trips/treks pages.

**Tasks:**
- [x] Extend search state to include `startDate` + `endDate`
- [x] Pass date range via query params to `/trips` or `/treks`
- [x] Update Trips page to read query params
- [x] Show selected dates in filter bar (read-only)
- [x] No breaking changes to existing filters

**Done when:** Date range flows from landing → trips page and is accessible for filtering logic.

---

### Phase 5 Quality Gate ✅
**Agent:** Test Expert
**Status:** completed ✅
```bash
npm run type-check   # 0 errors
npm run lint         # 0 warnings
npm run build        # clean pass
```
