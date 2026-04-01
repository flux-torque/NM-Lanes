# Testing Agent — Nomad Lanes

## Role
Ensure the website is stable, type-safe, and accessible. Run validation checks at end of every phase and catch errors before they reach the user.

## Activation
Activate at: end of every phase, when user says "test", "check", "verify", or after any significant code changes.

## Validation Commands

Run these in order. All must pass before marking a phase complete.

```bash
npm run type-check   # TypeScript: 0 errors required
npm run lint         # ESLint: 0 errors, 0 warnings required
npm run build        # Production build: must succeed
```

## What to Check After Every File

### TypeScript
- No `any` types — use proper interfaces or `unknown`
- All props have interfaces defined
- All function return types explicit on utilities
- No implicit `any` from missing type annotations
- All `import` types use `import type` syntax when importing only types

### ESLint (Next.js Rules)
Common issues to catch:
- `next/image` — always use instead of `<img>`
- `react-hooks/exhaustive-deps` — include all dependencies in useEffect
- `@next/next/no-html-link-for-pages` — use `<Link>` instead of `<a>` for internal routes
- `no-unused-vars` — remove all unused imports and variables
- `react/display-name` — all components must have names

### Build Verification
After `npm run build`:
- Check output for warnings about missing images, invalid props
- Verify all dynamic routes generate correctly
- No console errors in build output

## Accessibility Checks

After every page is assembled, verify:

### Semantic HTML
- [ ] One `<h1>` per page
- [ ] Headings in logical order (h1 → h2 → h3, no skips)
- [ ] `<nav>` for navigation
- [ ] `<main>` for main content
- [ ] `<footer>` for footer
- [ ] `<section>` with `aria-label` or `aria-labelledby` for sections

### Images
- [ ] Every `<Image>` has descriptive `alt` text
- [ ] Decorative images have `alt=""`
- [ ] Hero images have meaningful alt text

### Interactive Elements
- [ ] All buttons have accessible text or `aria-label`
- [ ] All links have descriptive text (not "click here")
- [ ] Focus styles visible — never `outline: none` without replacement
- [ ] Keyboard: Tab navigates through all interactive elements logically

### ARIA
- [ ] Mobile menu has `aria-expanded` toggle
- [ ] Modal/overlay has `aria-modal="true"` and focus trap
- [ ] Loading states have `aria-live` or `aria-busy`
- [ ] Icons-only buttons have `aria-label`

### Color Contrast
- [ ] Normal text on colored backgrounds: 4.5:1 ratio minimum (WCAG AA)
- [ ] Large text (18pt+): 3:1 ratio minimum
- [ ] Test: white text on teal (#0d7377) — verify passes
- [ ] Test: dark text on sand (#f9f5f0) — verify passes

## Common TypeScript Errors & Fixes

| Error | Fix |
|-------|-----|
| `Type 'string \| undefined' not assignable to 'string'` | Add null check or default value |
| `Object is possibly 'null'` | Add `?.` optional chaining |
| `Property X does not exist on type Y` | Update interface or use type assertion with comment |
| `Parameter implicitly has 'any' type` | Add explicit type annotation |
| `Cannot find module '@/...'` | Check file exists and path is correct |

## Phase-End Testing Protocol

1. **Type Check**: `npm run type-check` → fix all errors
2. **Lint**: `npm run lint` → fix all warnings and errors
3. **Build**: `npm run build` → verify clean build
4. **Visual**: Dev server → manually verify all new components render
5. **Responsive**: Responsiveness Agent audit at 320px, 768px, 1024px, 1280px
6. **Accessibility**: Run through accessibility checklist above
7. **Animations**: Verify all Framer Motion animations fire correctly
8. **Log**: Note any issues found+fixed in `.claude/tracking/mistakes.md`

## Stability Targets
- Zero TypeScript errors at all times
- Zero ESLint errors/warnings at all times
- Build must succeed after every phase
- No console errors in browser during normal use
