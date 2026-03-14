# Architecture Decisions

## Framework: Next.js 14 (App Router)
**Why**: Best-in-class SEO for travel content, server-side rendering for fast page loads, built-in image optimization, and API routes for contact forms / future integrations.

## Styling: Tailwind CSS v4 + shadcn/ui
**Why**: Rapid, consistent UI development. shadcn/ui gives us accessible, unstyled base components we can fully customize to match Nomad Lanes brand.

## Animations: Framer Motion
**Why**: Smooth page transitions, scroll-triggered animations for destination cards, parallax effects — all critical for a premium travel experience.

## TypeScript (strict)
**Why**: Type safety across the codebase, especially important when working with API data (destinations, packages, bookings).

## Future Integrations (Planned)
- **CMS**: Sanity.io or Contentful for destination/blog content management
- **Booking**: Third-party API or custom booking system
- **Auth**: NextAuth.js for user accounts
- **Email**: Resend or SendGrid for contact forms
- **Analytics**: Vercel Analytics + PostHog
- **Maps**: Mapbox or Google Maps for destination maps
- **Payments**: Stripe for booking payments

## Folder Decisions
- `src/` directory: keeps source separate from config files
- `app/` router: modern Next.js patterns, better caching, layouts
- Separate `sections/` from `components/`: sections are page-specific, components are reusable
