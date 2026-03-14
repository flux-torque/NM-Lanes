# Prompt: Create a New Component

Use this prompt when adding a reusable component.

---

Create a new React component for Nomad Lanes named `[COMPONENT_NAME]`.

Requirements:
- Place in the appropriate folder:
  - `src/components/ui/` — base UI elements
  - `src/components/layout/` — layout pieces (Header, Footer)
  - `src/components/sections/` — page sections
  - `src/components/common/` — shared components used across pages
- Use TypeScript with a defined Props interface
- Use `cn()` from `@/lib/utils` for conditional classnames
- Add `"use client"` only if it needs interactivity/hooks
- Keep it single-responsibility
- Ensure keyboard accessibility and ARIA attributes where needed

Component purpose: [DESCRIBE PURPOSE]
Props needed: [LIST PROPS]
