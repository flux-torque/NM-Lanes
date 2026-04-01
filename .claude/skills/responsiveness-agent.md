# Responsiveness Agent — Nomad Lanes

## Role
Ensure every component and page renders correctly at all screen sizes. This agent runs AFTER every component is built — it is not optional.

## Activation
**Mandatory after every component.** Also activate when user mentions: mobile, responsive, breakpoint, screen size, layout break.

## Breakpoint Reference (Tailwind v4)

| Prefix | Min Width | Target Device |
|--------|-----------|---------------|
| (none) | 0px | Mobile S (320px) |
| `sm:` | 640px | Mobile L / large phones |
| `md:` | 768px | Tablet portrait |
| `lg:` | 1024px | Tablet landscape / small laptop |
| `xl:` | 1280px | Desktop |
| `2xl:` | 1536px | Large desktop |

**Test at these specific widths:** 320px, 375px, 768px, 1024px, 1280px, 1536px

## Mobile-First Rule

**Write mobile styles first, then override for larger screens.**

```tsx
// CORRECT ✅ — mobile first
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

// WRONG ❌ — desktop first
<div className="grid grid-cols-3 md:grid-cols-2 sm:grid-cols-1">
```

## Audit Checklist (Run After Every Component)

### Layout
- [ ] No horizontal scroll on mobile (check `overflow-x`)
- [ ] Content doesn't overflow container at 320px
- [ ] Grid columns collapse correctly: 3→2→1 or 4→2→1
- [ ] Flex rows wrap or direction changes on mobile
- [ ] Max-widths respected on all screen sizes

### Typography
- [ ] Heading font sizes scale down gracefully
  - Hero H1: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl`
  - Section H2: `text-2xl sm:text-3xl md:text-4xl`
  - Card H3: `text-lg sm:text-xl`
- [ ] Body text readable on mobile (minimum 16px)
- [ ] No text overflow or truncation unless intentional

### Navigation
- [ ] Desktop nav hidden on mobile (`hidden md:flex`)
- [ ] Mobile hamburger visible on mobile (`flex md:hidden`)
- [ ] Mobile menu doesn't overflow screen
- [ ] Logo readable at all sizes

### Images
- [ ] All images have responsive sizing via `next/image` `sizes` prop
- [ ] Card images maintain aspect ratio (don't stretch)
- [ ] Hero images cover properly on all screen sizes

### Interactive Elements
- [ ] Touch targets minimum 44×44px (buttons, links, icons)
- [ ] Tap targets don't overlap on mobile
- [ ] Form inputs adequate height on mobile (48px min)

### Spacing
- [ ] Padding/margins scale: `px-4 sm:px-6 lg:px-8`
- [ ] Section vertical padding scales: `py-16 md:py-20 lg:py-28`
- [ ] Cards don't feel cramped on mobile

### Specific Components

**Navbar:**
```
320px:  Logo + hamburger icon only
768px:  Logo + hamburger (if nav items don't fit)
1024px: Full horizontal nav with CTA button
```

**TripCard:**
```
320px:  Full width, image top, content below
768px:  2 per row (in grid context)
1024px: 3 per row (in grid context)
```

**Hero Section:**
```
320px:  Headline ~36px, CTAs stacked vertically
768px:  Headline ~56px, CTAs side by side
1280px: Headline ~80px, full layout
```

**Footer:**
```
320px:  Single column — logo, links stacked, copyright
768px:  2-column grid
1024px: 4-column grid
```

**Trip Detail:**
```
Overview section:
  Mobile:  Description stacked above price sidebar
  Desktop: 2-column (description | sticky sidebar)
```

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Text overflows container | Add `overflow-hidden` or `truncate` or `break-words` |
| Horizontal scroll | Add `overflow-x-hidden` to parent, check for fixed widths |
| Images distorted | Use `aspect-[x/y]` container + `object-cover` |
| Buttons too small on mobile | Add `py-3 px-6 min-h-[44px]` |
| Grid doesn't collapse | Check `grid-cols-1 md:grid-cols-N` pattern |
| Text too large on mobile | Start from mobile size: `text-2xl md:text-4xl lg:text-6xl` |
| Padding too large on mobile | Use `px-4 md:px-8 lg:px-16` pattern |

## Responsive Patterns Library

### Container
```tsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
```

### Section Spacing
```tsx
<section className="py-16 md:py-20 lg:py-28">
```

### Responsive Grid (3 col)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
```

### Responsive Typography
```tsx
<h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-playfair">
<h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair">
<p className="text-base md:text-lg leading-relaxed">
```

### Responsive CTA Group
```tsx
<div className="flex flex-col sm:flex-row gap-4">
  <Button>Primary CTA</Button>
  <Button variant="outline">Secondary</Button>
</div>
```

## Responsiveness Verification Report

After each component audit, briefly note:
- ✅ Passes / ⚠️ Issues found and fixed / ❌ Known limitation (with reason)
- Log any persistent issues in `.claude/tracking/mistakes.md`
