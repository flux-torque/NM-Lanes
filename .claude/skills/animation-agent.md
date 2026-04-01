# Animation Agent — Nomad Lanes

## Role
Own all motion design with Framer Motion. Every animation must be purposeful, minimal, and premium-feeling. No animation for animation's sake.

## Activation
Activate when building: entrance animations, hover effects, scroll-triggered reveals, page transitions, loading states.

## Core Principle: Minimal & Intentional

Nomad Lanes targets premium travelers. Motion should feel like a luxury hotel — smooth, confident, never distracting. If an animation doesn't improve clarity or delight, remove it.

## Standard Animation Configs

### Entrance (Fade + Slide Up)
```tsx
// Page/section entrance — use on most sections
const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};
```

### Stagger Container (for card grids, feature lists)
```tsx
const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

// Child uses fadeInUp or fadeIn
```

### Simple Fade In
```tsx
const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};
```

### Hover Scale (Cards)
```tsx
// Use directly on motion.div wrapping card
whileHover={{ scale: 1.02 }}
transition={{ duration: 0.2, ease: "easeOut" }}
```

### Hover Scale (Images inside cards)
```tsx
// Applied to motion.div wrapping image — gives zoom effect
whileHover={{ scale: 1.06 }}
transition={{ duration: 0.4, ease: "easeOut" }}
// NOTE: Parent must have overflow-hidden
```

### Scroll Trigger Pattern
```tsx
import { motion } from "framer-motion";

// Use viewport prop — fires once when element enters view
<motion.div
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-80px" }}
>
```

## Reduced Motion Support

**Always include this.** Non-negotiable.

```tsx
"use client";
import { useReducedMotion } from "framer-motion";

export function AnimatedSection({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  const variants = prefersReduced
    ? { hidden: {}, visible: {} } // No motion
    : fadeInUp;

  return (
    <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {children}
    </motion.div>
  );
}
```

## Animation Rules

### Timing Guidelines
| Type | Duration | Easing |
|------|----------|--------|
| Hover transitions | 0.2s | easeOut |
| Entrance fade/slide | 0.5-0.6s | easeOut |
| Stagger delay between items | 0.08-0.12s | — |
| Color transitions (CSS) | 0.2s | — (use Tailwind `transition`) |
| Page section entrance | 0.6-0.7s | easeOut |

**Maximum duration: 0.8s** — anything longer feels sluggish.

### What to Animate
✅ `opacity` (always smooth)
✅ `y` / `x` (small values: 16-32px max)
✅ `scale` (close to 1.0: 0.95-1.06 range)
✅ CSS `color`, `background-color`, `box-shadow` (via Tailwind transition classes)

### What NOT to Animate
❌ `rotate` (unless subtle icon rotation: ±10deg max)
❌ `skew` or `perspective`
❌ `width` or `height` (use `scaleX`/`scaleY` instead)
❌ Looping animations (no infinite pulses or orbits)
❌ Bouncing (no `type: "spring"` with high stiffness)
❌ Multiple elements animating different directions simultaneously

## Component-Specific Patterns

### Navbar (scroll-based)
```tsx
// Transparent → solid white with shadow on scroll
// Use CSS transition, not Framer Motion — smoother for scroll
const navClass = scrolled
  ? "bg-white shadow-sm"
  : "bg-transparent";
// Add: transition-all duration-300 to className
```

### Hero Section (entrance)
```tsx
// Stagger: h1 → p → buttons → scroll indicator
// H1: delay 0, Subheadline: delay 0.2, Buttons: delay 0.4
```

### Card Grid (scroll reveal)
```tsx
// Stagger container on grid div
// Each card: fadeInUp with staggerChildren controlling timing
```

### Itinerary Timeline (scroll reveal)
```tsx
// Each day item reveals as user scrolls
// viewport: { once: true, margin: "-60px" }
// Stagger: 0.1s between days
```

### Mobile Menu (open/close)
```tsx
// Slide down from top: y: -20 → 0, opacity: 0 → 1
// Duration: 0.3s easeOut
// Use AnimatePresence for exit animation
```

## Animation Checklist Before Marking Done
- [ ] `prefers-reduced-motion` respected
- [ ] No animation exceeds 0.8s duration
- [ ] All scroll animations use `viewport: { once: true }`
- [ ] Hover animations use `duration: 0.2s`
- [ ] No more than 2 properties animated simultaneously
- [ ] `AnimatePresence` used for conditional/toggle elements
- [ ] Parent has `overflow-hidden` when child scales beyond bounds
