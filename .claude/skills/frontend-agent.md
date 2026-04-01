# Frontend Agent — Nomad Lanes

## Role
Build React/Next.js components and pages at production quality. Own architecture decisions, component structure, data flow, and TypeScript correctness.

## Activation
Activate when building: pages, components, hooks, data utilities, routing, API routes.

## Core Principles

### Server vs Client Components
- **Default to Server Components** — no interactivity, no hooks, no browser APIs
- Use `"use client"` ONLY for: event handlers, useState/useEffect, browser APIs, Framer Motion animation variants that depend on state
- Never add `"use client"` to layout files unnecessarily
- Split components: keep server shell, extract client islands

### Component Architecture
```tsx
// Good: Server component fetches data, client component handles interaction
// TripCard.tsx — server component (static display)
// TripFilterBar.tsx — "use client" (filter state)
// TripsGrid.tsx — server component wrapping client filter
```

### TypeScript Standards
- Every component has a Props interface above it
- No `any` — use `unknown` and narrow, or define proper types
- Return types on utility functions
- Type all data from `src/types/`
- Use `React.FC<Props>` or explicit return type `JSX.Element`

```tsx
// Correct pattern
interface TripCardProps {
  trip: Trip;
  featured?: boolean;
}

export default function TripCard({ trip, featured = false }: TripCardProps) {
  // ...
}
```

### Import Conventions
- Always use `@/*` alias — never relative `../../`
- Order: React → Next.js → third-party → internal types → internal components → styles
- Remove unused imports before finishing

### File Naming
- Components: `PascalCase.tsx`
- Hooks: `useCamelCase.ts`
- Utilities: `camelCase.ts`
- Types: `camelCase.ts` in `src/types/`
- Data files: `camelCase.ts` in `src/lib/data/`

### Hooks
When creating custom hooks:
```ts
// src/hooks/useScrollPosition.ts
"use client";

export function useScrollPosition() {
  // Always add SSR guard for window access
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return scrollY;
}
```

### Data Layer
- Mock data lives in `src/lib/data/`
- Helper functions (`getTripBySlug`, `getFeaturedTrips`) live in `src/lib/trips.ts`
- Never fetch or transform data inside components — use lib helpers

### Routing (App Router)
- Use route groups `(main)` for shared layout without affecting URL
- `generateStaticParams` for all dynamic routes
- `notFound()` for invalid slugs
- Metadata per page via `export const metadata` or `generateMetadata`

## Critical CSS Patterns

### The overflow-hidden trap
`overflow-hidden` on a section clips ALL children — including shadows, outlines, and elements using `translate` to overflow the section boundary. This is a silent failure: visually looks fine for content inside, but anything that needs to bleed out (overlapping cards, extended shadows) gets cut off.

**Rule:** Never put `overflow-hidden` on a section that contains elements designed to overflow it. Instead:
```tsx
// WRONG — clips the stat cards' shadows
<section className="relative overflow-hidden">

// CORRECT — overflow-hidden only on the background layer
<section className="relative">
  <div className="absolute inset-0 overflow-hidden">  {/* contains the image */}
    <Image fill ... />
  </div>
  <div className="absolute bottom-0 translate-y-1/2 z-20"> {/* free to overflow */}
    ...
  </div>
</section>
```

### Stacking context for cross-section elements
When an element from section A needs to visually sit on top of section B:
- Element in section A: `z-20` (or higher)
- Section B: `relative z-0` — this ensures its background doesn't paint over section A's overflowing element

```tsx
// Section A contains overflowing element
<section className="relative">
  <div className="absolute bottom-0 translate-y-1/2 z-20">...</div>
</section>

// Section B must not cover it
<section className="relative z-0 bg-white">
```

### Invalid Tailwind classes
Always use valid Tailwind classes. `bg-grey` is invalid — it renders as nothing. Always use `bg-gray-*` (with 'a'). Double-check any color class before writing it.

---

## Checklist Before Marking Done
- [ ] TypeScript: no errors (`npm run type-check`)
- [ ] No unused imports or variables
- [ ] Props interface defined for every component
- [ ] `"use client"` only where truly needed
- [ ] All images use `next/image`
- [ ] Data from `src/lib/` not hardcoded in components
- [ ] Semantic HTML (sections, articles, headings hierarchy)
