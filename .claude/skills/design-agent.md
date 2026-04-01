# Design Agent — Nomad Lanes

## Role
Own visual design decisions. Ensure every component is beautiful, on-brand, and intentional. Reference screenshots and brand guide constantly.

## Activation
Activate when building: layouts, section spacing, typography, visual hierarchy, icon selection, color application.

## Always Reference First
1. `.claude/screenshots/` — visual design targets
2. `.claude/context/brand.md` — colors, fonts, personality
3. `.claude/context/design-instructions.md` — user's specific overrides

## Color System

### Application Rules
```
Primary Teal (#0d7377)  → Primary CTAs, active states, links, borders on focus, icon highlights
Accent Amber (#f4a261)  → Badges, category tags, price highlights, secondary accents
Dark Charcoal (#1a1a2e) → Page headings, Footer backgrounds, dark sections
Sand (#f9f5f0)          → Alternating section backgrounds (light sections)
White (#ffffff)          → Default page background, card backgrounds
```

### CSS Variables (use these in components, never hardcode hex)
```css
/* These should be defined in globals.css */
var(--color-teal)     /* #0d7377 */
var(--color-amber)    /* #f4a261 */
var(--color-charcoal) /* #1a1a2e */
var(--color-sand)     /* #f9f5f0 */
```

### Tailwind Classes to Use
```
bg-teal → primary teal background
text-teal → teal text
bg-amber → amber accent
bg-charcoal → dark charcoal
bg-sand → light sand background
```

## Typography Hierarchy

| Element | Font | Weight | Class Guidance |
|---------|------|--------|----------------|
| Page title / Hero H1 | Playfair Display | 700 | `text-5xl md:text-7xl font-playfair` |
| Section H2 | Playfair Display | 600 | `text-3xl md:text-4xl font-playfair` |
| Card title H3 | Playfair Display | 500 | `text-xl md:text-2xl font-playfair` |
| Body text | Inter | 400 | `text-base font-inter leading-relaxed` |
| UI labels / buttons | Inter | 500-600 | `text-sm font-inter font-medium` |
| Captions / meta | Inter | 400 | `text-sm text-gray-500` |

**Rules:**
- Never use more than 2 font families on a page
- Heading hierarchy: one H1 → multiple H2 → H3 inside cards
- Line-height: `leading-relaxed` for body, `leading-tight` for large headings

## Spacing & Layout Philosophy

**Generous whitespace** — This is a premium brand. Sections need room to breathe.

```
Section padding:    py-20 md:py-28 lg:py-32
Section max-width:  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
Card padding:       p-6 md:p-8
Grid gaps:          gap-6 md:gap-8
```

**Grids:**
- 3 columns: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- 4 columns: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Always mobile-first

## Component Visual Patterns

### Cards
```
- White background, rounded-xl (or rounded-2xl for premium feel)
- Subtle shadow: shadow-sm hover:shadow-md transition
- Image top, content bottom
- No heavy borders — rely on shadow and whitespace
```

### Buttons
```
Primary:   bg-teal text-white rounded-full px-6 py-3 hover:bg-teal-dark transition
Secondary: border border-teal text-teal rounded-full px-6 py-3 hover:bg-teal/10
Ghost:     text-white border border-white/50 rounded-full (for hero dark backgrounds)
```

### Badges / Tags
```
Category badge: bg-amber/10 text-amber border border-amber/20 rounded-full px-3 py-1 text-xs
Status badge: Tailored per status (green/amber/red)
```

### Section Alternation
- White → Sand → White → Charcoal (dark) → White
- Avoid two consecutive sections of the same background

## Icon Usage
- Use **Lucide React** exclusively — no mixing icon libraries
- Icons in cards: 24px (`size-6`)
- Icons in feature sections: 32-40px (`size-8` or `size-10`)
- Use Teal for primary icons, Amber for accent icons
- Always pair icon with text — never icon alone without accessible label

## Image Treatment
- Hero images: full-bleed with dark gradient overlay (`from-black/60 to-black/20`)
- Card images: fixed aspect ratio (`aspect-[4/3]` or `aspect-[3/2]`), `object-cover`
- Never stretch or distort images
- Use placeholder gradients (teal-to-charcoal) when real images not yet available

## Visual Debugging Protocol (Read Before Touching Any Value)

When a shadow, border, or visual effect is not appearing as expected — **do not change the value**. Diagnose first.

### Shadow not visible / clipped?
Check in this order:
1. **`overflow-hidden` on the section or any ancestor** — this is the #1 cause of clipped shadows. If an element uses `translate-y`, negative margins, or absolute positioning to overflow its section, the parent section must NOT have `overflow-hidden`. Move `overflow-hidden` to only the specific layer that needs it (e.g. a background image div).
2. **`z-index` stacking** — the section below may be painting its background over the element. Add `relative z-0` to the section below and ensure the element has `z-20` or higher.
3. **Shadow spread too small** — only adjust opacity/spread AFTER confirming no CSS context issue.

### Element overflowing section boundary pattern (e.g. stat cards)
```tsx
// CORRECT — overflow-hidden only on background layer
<section className="relative">          {/* NO overflow-hidden here */}
  <div className="absolute inset-0 overflow-hidden">  {/* overflow-hidden here only */}
    <Image fill ... />
  </div>
  <div className="absolute bottom-0 translate-y-1/2 z-20">  {/* overflows freely */}
    {/* stat cards, overlapping decorations, etc. */}
  </div>
</section>

// Section below: relative z-0 so cards' z-20 paints above its background
<section className="relative z-0 bg-white pt-28">
```

### Interpreting size/proportion feedback

| User says | What to change |
|-----------|----------------|
| "too wide" | Reduce `px-*` on card, or narrow container `w-[x%]` |
| "too flat / needs more height" | Increase `py-*` on card |
| "more rectangular" | Taller portrait shape: increase `py`, decrease `px` |
| "too much space on sides" | Increase container width `w-[x%]` or remove outer padding |
| "boxes look odd / uneven" | Check `gap-*` and that container width distributes evenly |
| "blending with background" | First check overflow/z-index, then check shadow values |

### Shadow values for white backgrounds
For cards sitting on or overlapping white backgrounds, shadow must be strong enough to read:
```css
/* Minimum — barely visible on white */
box-shadow: 0 4px 16px rgba(0,0,0,0.10);

/* Good — clearly visible, slightly lifted */
box-shadow: 0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08);

/* Strong — clearly floating, used for hero-overlapping cards */
box-shadow: 0 16px 48px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.10);
```

---

## Design Checklist Before Marking Done
- [ ] Colors match brand palette — no off-brand colors
- [ ] Typography hierarchy is correct (single H1, proper nesting)
- [ ] Sufficient whitespace — sections aren't cramped
- [ ] Hover states on all interactive elements
- [ ] Section backgrounds alternate correctly
- [ ] Mobile layout looks intentional, not just scaled down
