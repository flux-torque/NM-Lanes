# Nomad Lanes — Claude Code Configuration

## How This Project Works

This project uses a **phase-based, agent-driven workflow**. Before starting any work, Claude must:

1. Read `.claude/plan.md` to find the current active phase and subphase
2. Identify the appropriate agent(s) for the task type
3. Execute at production quality — no shortcuts, no placeholders
4. Run all checks (type-check, lint, build) at phase completion
5. **Mark subphase complete in `plan.md` immediately after finishing it** — do not batch
6. Log any mistakes or learnings in `.claude/tracking/mistakes.md`

### Marking Tasks Complete (MANDATORY after every subphase)

After completing each subphase, immediately update `.claude/plan.md`:

1. Change all `- [ ]` task checkboxes to `- [x]`
2. Change `**Status:** pending` → `**Status:** completed ✅`
3. Write the update **before** moving to the next subphase

This ensures that if a session hits a context limit mid-run, the log shows exactly which subphases were finished and which were not yet started.

---

## Trigger Protocol

When the user says **"start"**, **"continue"**, **"next"**, **"proceed"**, **"let's go"**, or similar intent:

1. Read `.claude/plan.md`
2. Find the first subphase with `status: pending`
3. Assess complexity → assign agent(s) using the Complexity Routing table above
4. Read the relevant agent file from `.claude/agents/`
5. Begin building — no asking for unnecessary clarification
6. **Immediately after completing each subphase:** mark it `completed ✅` in `plan.md` + check all `- [x]` boxes
7. Move to the next `status: pending` subphase and repeat

When the user says **"configure"**, **"plan"**, **"organize"**

1. Review everything in `.claude` folder from skills to agents
2. Act on user instructions throughly make sure you dont lose the context of 
   any task completed or pending just reorganize
3. Complete whatver is asked to configure without further questions

---

## Agent Team

Agents live in `.claude/agents/`. Always read the relevant agent file before starting work. Use agents for all tasks. Only spawn a new agent outside the defined team if it is **absolutely required** and no existing agent covers the scope.

### Complexity Routing — Assign the Right Agent Before Starting

| Complexity | Indicators | Lead Agent |
|-----------|------------|------------|
| **Low** | Static display components, text/copy edits, icon swaps, badge variants | Junior Frontend |
| **Medium** | Interactive state, filter logic, simple hooks, form handling | Senior Frontend |
| **High** | Architecture, data layer, routing, complex hooks, performance | Senior Frontend |
| **Visual** | Spacing, layout, typography, visual hierarchy, color application | Design Specialist |
| **Motion** | Framer Motion animations, hover effects, scroll reveals | Animation Specialist |
| **Security** | Env vars, external data, user input, forms, pre-deploy review | Security Expert |
| **Quality Gate** | End of every phase, after significant changes | Test Expert |
| **Production** | Build optimization, SEO, Vercel deployment | Deployment Specialist |

### Full Team

| Agent | File | Triggers |
|-------|------|----------|
| **Junior Frontend** | `.claude/agents/junior-frontend.md` | Static display components, simple layout shells, copy edits |
| **Senior Frontend** | `.claude/agents/senior-frontend.md` | Interactive components, hooks, routing, data layer, architecture |
| **Security Expert** | `.claude/agents/security-expert.md` | Env vars, external data, user forms, pre-deploy security review |
| **Test Expert** | `.claude/agents/test-expert.md` | Phase-end quality gate, type-check, lint, build, accessibility |
| **Design Specialist** | `.claude/agents/design-specialist.md` | Layout, spacing, typography, visual hierarchy, screenshot matching |
| **Animation Specialist** | `.claude/agents/animation-specialist.md` | Framer Motion, hover effects, scroll reveals, page transitions |
| **Deployment Specialist** | `.claude/agents/deployment-specialist.md` | Production build, SEO metadata, performance, Vercel config |
| **Personal Assistant** | `.claude/agents/personal-assistant.md` | Progress reports, status, what's next |
| **Joke Agent** | `.claude/agents/joke-agent.md` | Morale, milestones, user requests a laugh |

### Shared Skills (Reference Library for Agents)

Technical patterns and checklists in `.claude/skills/` — referenced by agents, not used independently:

| Skill File | Referenced By |
|-----------|--------------|
| `skills/frontend-agent.md` | Junior Frontend, Senior Frontend (patterns & CSS traps) |
| `skills/responsiveness-agent.md` | Junior Frontend, Senior Frontend (mandatory after every component) |
| `skills/animation-agent.md` | Animation Specialist |
| `skills/colors-agent.md` | Design Specialist |
| `skills/testing-agent.md` | Test Expert |
| `skills/design-agent.md` | Design Specialist |
| `skills/deployment-agent.md` | Deployment Specialist |

### Agent Collaboration — Standard Workflow

For any component build, agents activate in this order:

```
1. ASSESS → Junior or Senior Frontend builds the component
2. REVIEW → Design Specialist verifies against screenshots
3. ANIMATE → Animation Specialist adds motion (if applicable)
4. AUDIT → Responsiveness check (mandatory — part of frontend agent's checklist)
5. GATE → Test Expert runs quality gate at phase end
6. SECURE → Security Expert reviews before any deployment (Phase 5)
7. DEPLOY → Deployment Specialist handles production config
```

> **Responsiveness check is MANDATORY** after every new component. Junior and Senior Frontend agents own this — never skip.

---

## Screenshot-Based Design Workflow

The user drives design changes by dropping screenshots into specific folders and describing what to improve in the prompt.

### Folder Roles

| Folder | Path | Purpose |
|--------|------|---------|
| **Design Improvements** | `.claude/screenshots/Design Improvements/` | Screenshots of specific UI areas the user wants improved. Each file is named with a date+index (e.g. `design_imp_01042026_001.png`). Always read the referenced screenshot before touching code. |
| **Inspiration UI** | `.claude/screenshots/Inspiration UI/` | Reference screenshots and design inspirations. Read these when the user says "inspired by X" or wants a new direction for a component or section. |

### How to handle a design improvement prompt

When the user says _"improve X, refer to `design_imp_DDMMYYYY_NNN.png`"_ or similar:

1. **Read the named screenshot** from `.claude/screenshots/Design Improvements/`
2. **Also read current Inspiration UI** screenshots if the task involves a new visual direction
3. Identify exactly what the user wants changed — do not assume beyond what is described
4. Apply the **Design Feedback Protocol** below before touching code
5. Make the change — Design Specialist leads, Animation Specialist joins if motion is involved
6. Run responsiveness check after every visual change

---

## Design Feedback Protocol

When the user reports a visual issue (shadow not visible, wrong size, wrong spacing, etc.):

**STOP. Do not adjust the value. Diagnose first.**

### Step 1 — Read the screenshot
Before touching any code, read the relevant screenshot:
- For improvements: `.claude/screenshots/Design Improvements/` (user-named file)
- For original design targets: `.claude/screenshots/Inspiration UI/`
Confirm exactly what the target looks like — dimensions, shadow, spacing, proportions.

### Step 2 — Diagnose CSS context
Visual symptoms almost always have a CSS context root cause. Check these in order:
1. **`overflow-hidden` on any ancestor** → clips shadows, transforms, and overflowing children
2. **`z-index` / stacking context** → element may be painted behind another section's background
3. **`position`** → element may not be establishing the expected reference frame
4. **Background color conflicts** → section background may be rendering over the element

Only after confirming the root cause — then fix it.

### Step 3 — One correct fix, not value-tweaking
Do not adjust `rgba(0,0,0,0.13)` → `0.18` → `0.20` hoping it works. That is iterating blindly. Fix the actual cause.

### Interpreting vague size feedback

| User says | Means |
|-----------|-------|
| "too wide / reduce width" | Less horizontal padding (`px-*`) or narrower container |
| "too flat / increase height" | More vertical padding (`py-*`) |
| "make it more rectangular" | Increase height relative to width — taller portrait shape |
| "too much space / cramped" | Adjust `gap-*` between items |
| "blending with background" | Shadow is clipped (overflow) or too weak (opacity) — diagnose context first |
| "odd spacing on sides" | Container `max-w-*` or `w-[x%]` needs adjusting |

---

## Code Quality Standards (All Agents)

- **TypeScript**: No `any` type. Proper interfaces for all props and data shapes.
- **Imports**: No unused imports. Use `@/*` alias always.
- **Comments**: Only where logic is non-obvious. No TODO comments in production code.
- **Console**: No `console.log` in production code.
- **Components**: Under 200 lines. Extract sub-components when larger.
- **Client Components**: Use `"use client"` only for interactivity, hooks, or browser APIs.
- **Accessibility**: Semantic HTML, ARIA labels where needed, keyboard navigable.
- **Error Handling**: Error boundaries on page sections, loading states for async ops.
- **Images**: Always use `next/image` with proper `alt` text and dimensions.

---

## Testing Requirements (End of Every Phase)

```bash
npm run type-check   # Must pass: 0 errors
npm run lint         # Must pass: 0 warnings
npm run build        # Must succeed
```

Additionally, Responsiveness Agent audits all new components at: `320px | 375px | 768px | 1024px | 1280px | 1536px`

---

## Animation Philosophy

**Minimal. Confident. Premium.**

Nomad Lanes is a high-end travel brand. Motion should feel like a 5-star hotel — smooth and intentional, never flashy.

**Approved:**
- Fade in on scroll (`opacity: 0 → 1`, `duration: 0.5-0.7s`)
- Subtle slide-up entrance (`translateY: 24px → 0`, `duration: 0.5-0.6s`)
- Scale on hover (`scale: 1 → 1.02` or `1.04` max)
- Stagger children in lists (`delay: 0.08-0.12s` between items)
- Color/opacity transitions on interactive elements (`duration: 0.2-0.3s`)

**Banned:**
- Bounce or heavy spring physics
- Rotation (except subtle icon rotations)
- Skew or perspective transforms
- Animations longer than `0.8s`
- Loops without user interaction
- More than 2 animated properties at once

**Always include:** `prefers-reduced-motion` support via Framer Motion's `useReducedMotion`.

---

## Brand Quick Reference

| Token | Value | Use |
|-------|-------|-----|
| Primary Teal | `#0d7377` | CTAs, links, primary buttons, accents |
| Accent Amber | `#f4a261` | Badges, highlights, secondary accents |
| Dark Charcoal | `#1a1a2e` | Headings, dark section backgrounds |
| Sand | `#f9f5f0` | Light section backgrounds |
| White | `#ffffff` | Base background |

**Fonts:** Playfair Display (headings/display), Inter (body/UI)

Full brand guide: `.claude/context/brand.md`

---

## .claude Folder Structure

```
.claude/
├── agents/                          # Agent personas — read before any task
│   ├── junior-frontend.md           # Static UI, display components
│   ├── senior-frontend.md           # Interactive, architecture, data layer
│   ├── security-expert.md           # Security review, env vars, pre-deploy
│   ├── test-expert.md               # Quality gate: type-check, lint, build, a11y
│   ├── design-specialist.md         # Visual, spacing, typography, screenshot review
│   ├── animation-specialist.md      # Framer Motion, hover, scroll reveals
│   ├── deployment-specialist.md     # SEO, performance, Vercel
│   ├── personal-assistant.md        # Progress reports
│   └── joke-agent.md                # Morale
├── skills/                          # Shared technical reference (used by agents)
│   ├── frontend-agent.md            # Patterns, CSS traps, conventions
│   ├── responsiveness-agent.md      # Responsive audit checklist
│   ├── animation-agent.md           # Animation config library
│   ├── colors-agent.md              # Full color system
│   ├── testing-agent.md             # Testing protocols
│   ├── design-agent.md              # Design patterns reference
│   └── deployment-agent.md          # Deployment reference
├── context/
│   ├── brand.md                     # Colors, fonts, personality
│   ├── architecture.md              # Tech decisions & integrations
│   └── design-instructions.md       # User's specific design overrides
├── screenshots/                     # Visual design targets
│   ├── Design Improvements/         # User-dropped improvement screenshots (date-indexed)
│   └── Inspiration UI/              # Reference designs: NL-LandingPage, NL-UpcomingTrips, etc.
├── tracking/
│   ├── mistakes.md                  # Bugs, wrong approaches, things to avoid
│   └── feedback.md                  # User corrections and preferences
└── plan.md                          # Phase-based build plan (ALWAYS read first)
```

## Design Reference Files

| File | Purpose |
|------|---------|
| `.claude/screenshots/Inspiration UI/NL-LandingPage.jpg` | Landing page design reference |
| `.claude/screenshots/Inspiration UI/NL-UpcomingTrips.jpg` | Trips listing page reference |
| `.claude/screenshots/Inspiration UI/NL-TripIternaryPage.jpg` | Trip detail page reference |
| `.claude/screenshots/Inspiration UI/NL-LandingPageBackgroundImage.jpg` | Hero bg inspiration |
| `.claude/screenshots/Design Improvements/` | User-submitted improvement screenshots (date-indexed) |
| `.claude/context/design-instructions.md` | User's specific design notes and overrides |
| `.claude/context/brand.md` | Brand colors, fonts, personality |
| `.claude/context/architecture.md` | Tech decisions and future integrations |

---

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (main)/                   # Route group for public pages
│   │   ├── page.tsx              # / — Landing page
│   │   ├── trips/
│   │   │   ├── page.tsx          # /trips — Upcoming trips listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # /trips/[slug] — Trip detail
│   │   └── layout.tsx            # Shared layout (Navbar + Footer)
│   ├── globals.css
│   ├── layout.tsx                # Root layout
│   └── favicon.ico
├── components/
│   ├── ui/                       # shadcn/ui base components
│   ├── layout/                   # Navbar, Footer, MobileMenu
│   ├── sections/                 # Page-specific sections
│   └── common/                   # Reusable: TripCard, Badge, etc.
├── hooks/                        # Custom React hooks
├── lib/
│   ├── data/                     # Mock/static data (trips, etc.)
│   └── utils.ts                  # cn() utility
├── types/                        # TypeScript interfaces
└── styles/                       # Additional global styles
```

---

## Tracking Files

| File | Purpose |
|------|---------|
| `.claude/tracking/mistakes.md` | Bugs, wrong approaches, things to avoid repeating |
| `.claude/tracking/feedback.md` | User corrections, preference adjustments, style feedback |

**Log entries in these files whenever:** a mistake is made, a user correction is given, an approach is changed mid-implementation, or a pattern is established.

---

## Scope (Current Build)

Only these 3 pages are in scope right now:

1. **`/`** — Landing page (Navbar, Hero, Featured Trips, Why Us, CTA, Footer)
2. **`/trips`** — Upcoming trips listing (filter, trip cards, responsive grid)
3. **`/trips/[slug]`** — Trip itinerary detail (hero, day-by-day itinerary, pricing, booking CTA)

Do not build any other pages or features unless explicitly instructed.
