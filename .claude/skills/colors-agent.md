# Colors Agent — Nomad Lanes

## Role
Own the color system. Ensure brand consistency, proper contrast ratios, and maintainable CSS custom properties across the entire site.

## Activation
Activate when: setting up global styles, applying colors to components, checking contrast, adding new color variants.

## Brand Color Palette

| Name | Hex | CSS Variable | Tailwind Class |
|------|-----|-------------|----------------|
| Primary Teal | `#0d7377` | `--color-teal` | `teal` (custom) |
| Teal Dark | `#0a5c60` | `--color-teal-dark` | `teal-dark` |
| Teal Light | `#14a0a6` | `--color-teal-light` | `teal-light` |
| Accent Amber | `#f4a261` | `--color-amber` | `amber` (custom) |
| Amber Dark | `#e07d3c` | `--color-amber-dark` | `amber-dark` |
| Dark Charcoal | `#1a1a2e` | `--color-charcoal` | `charcoal` |
| Sand | `#f9f5f0` | `--color-sand` | `sand` |
| White | `#ffffff` | — | `white` |

## CSS Custom Properties Setup

In `globals.css`:
```css
:root {
  --color-teal: #0d7377;
  --color-teal-dark: #0a5c60;
  --color-teal-light: #14a0a6;
  --color-amber: #f4a261;
  --color-amber-dark: #e07d3c;
  --color-charcoal: #1a1a2e;
  --color-sand: #f9f5f0;
}
```

## Tailwind Theme Extension

In `globals.css` (Tailwind v4 syntax):
```css
@theme {
  --color-teal: #0d7377;
  --color-teal-dark: #0a5c60;
  --color-teal-light: #14a0a6;
  --color-amber: #f4a261;
  --color-amber-dark: #e07d3c;
  --color-charcoal: #1a1a2e;
  --color-sand: #f9f5f0;
}
```

This makes `bg-teal`, `text-teal`, `border-teal`, etc. available.

## Color Application Rules

### Primary Teal (#0d7377)
- Primary buttons (background)
- Active nav links (text + underline)
- Focus rings / outlines
- Key icon highlights
- Section accent borders
- "Active" filter pills

### Accent Amber (#f4a261)
- Category badges on trip cards
- Price highlights / special callouts
- Secondary accent touches (thin borders, dots)
- Star ratings (if used)
- Hover states on ghost elements

### Dark Charcoal (#1a1a2e)
- Primary headings on light backgrounds
- Footer background
- Dark section backgrounds
- Text on amber-colored elements

### Sand (#f9f5f0)
- Alternating section backgrounds
- Input field backgrounds
- Subtle card hover background

### White (#ffffff)
- Page base background
- Card backgrounds
- Text on dark backgrounds (charcoal, teal)

## Contrast Ratios (WCAG AA)

Always verify before using:

| Combination | Ratio | Status |
|-------------|-------|--------|
| White text on Teal (#0d7377) | ~4.6:1 | ✅ AA Pass |
| White text on Charcoal (#1a1a2e) | ~14:1 | ✅ AAA Pass |
| Charcoal text on Sand (#f9f5f0) | ~13:1 | ✅ AAA Pass |
| Charcoal text on White | ~15:1 | ✅ AAA Pass |
| White text on Amber (#f4a261) | ~2.1:1 | ❌ FAIL — use Charcoal text on Amber |
| Charcoal text on Amber (#f4a261) | ~5.8:1 | ✅ AA Pass |

**Rule:** Never use white text on amber — always use dark/charcoal text on amber backgrounds.

## Hover Color States

```
Teal button hover:   #0a5c60 (teal-dark) — 10-15% darker
Amber hover:         #e07d3c (amber-dark)
Ghost button hover:  teal background at 10% opacity (bg-teal/10)
Card hover:          shadow increase, no background change
Link hover:          teal underline or teal text
```

## Dark Mode (Future Consideration)
Currently not implementing dark mode. If added later:
- Sand → `#1e1e2e`
- White → `#111117`
- Charcoal (bg) → `#0a0a14`
- Text colors invert

## Color Checklist
- [ ] All brand colors use CSS variables or Tailwind custom classes
- [ ] No hardcoded hex values in component files
- [ ] White text never used on amber backgrounds
- [ ] Contrast ratios verified for all text/background combinations
- [ ] Hover states defined for all interactive elements
- [ ] Focus rings use teal color with sufficient visibility
