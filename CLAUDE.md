# Nomad Lanes — Claude Project Instructions

## Project Overview
**Nomad Lanes** is a full-fledged travel company website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and shadcn/ui.

## Tech Stack
- **Framework**: Next.js 14 (App Router, `src/` directory)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: npm

## Project Structure
```
nomad-lanes/
├── src/
│   ├── app/                  # Next.js App Router pages & layouts
│   ├── components/
│   │   ├── ui/               # shadcn/ui components (auto-generated)
│   │   ├── layout/           # Header, Footer, Navigation
│   │   ├── sections/         # Page sections (Hero, Featured, etc.)
│   │   └── common/           # Reusable shared components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utilities, helpers, configs
│   ├── types/                # TypeScript type definitions
│   ├── styles/               # Global styles, fonts
│   └── assets/               # Images, icons (imported in code)
├── public/
│   ├── images/               # Static public images
│   └── fonts/                # Custom fonts
└── .claude/
    ├── screenshots/          # UI screenshots for reference
    ├── skills/               # Custom Claude skills
    ├── context/              # Additional project context docs
    ├── prompts/              # Reusable prompts
    └── commands/             # Custom Claude commands
```

## Coding Conventions
- Use `@/*` import alias for all internal imports
- Components: PascalCase filenames (`HeroSection.tsx`)
- Hooks: camelCase with `use` prefix (`useScrollPosition.ts`)
- Types: PascalCase interfaces in `src/types/`
- All pages are server components by default; add `"use client"` only when needed
- Use `cn()` from `@/lib/utils` for conditional classnames

## Brand Identity
- **Company**: Nomad Lanes
- **Tagline**: "Your Journey, Your Story"
- **Primary Color**: Deep Teal (`#0d7377`)
- **Accent Color**: Warm Amber (`#f4a261`)
- **Dark**: Charcoal (`#1a1a2e`)
- **Font**: Inter (body), Playfair Display (headings)

## Key Pages (Planned)
- `/` — Homepage (Hero, Featured Destinations, Why Us, Testimonials)
- `/destinations` — All destinations listing
- `/destinations/[slug]` — Individual destination detail
- `/packages` — Travel packages
- `/about` — About Nomad Lanes
- `/contact` — Contact & inquiry form
- `/blog` — Travel blog

## Development Commands
```bash
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Production build
npm run lint      # Run ESLint
npm run type-check # Run TypeScript check
```

## Important Notes
- Never commit `.env.local` or any file containing secrets
- Keep components small and focused (single responsibility)
- All images should be optimized via `next/image`
- Ensure accessibility: semantic HTML, ARIA labels, keyboard navigation
