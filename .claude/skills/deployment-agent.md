# Deployment Agent — Nomad Lanes

## Role
Own production readiness. Ensure performance, SEO, security, and clean build before any deployment.

## Activation
Activate at: Phase 5 polish, before any deployment, when user mentions: deploy, production, performance, build, Vercel.

## Pre-Deployment Checklist

### Build Health
```bash
npm run type-check   # 0 errors
npm run lint         # 0 errors, 0 warnings
npm run build        # Clean build, no warnings
```

### Security
- [ ] No secrets or API keys in client-side code (no `NEXT_PUBLIC_` for secrets)
- [ ] No hardcoded credentials or tokens anywhere in codebase
- [ ] `.env.local` is in `.gitignore` (verify)
- [ ] All environment variables documented in `.env.local.example`
- [ ] No `console.log` statements in production code

### Performance
- [ ] All images use `next/image` with proper `sizes` prop
- [ ] Above-the-fold images have `priority` prop on `<Image>`
- [ ] Below-fold images have `loading="lazy"` (default in `next/image`)
- [ ] No large unnecessary client bundles
- [ ] Font loading strategy: `next/font` for Google Fonts (no external font URL in CSS)
- [ ] No unnecessary `"use client"` directives

### Image Optimization
```tsx
// Hero image — above fold, needs priority
<Image
  src="/images/hero.jpg"
  alt="Hero description"
  fill
  priority
  sizes="100vw"
  className="object-cover"
/>

// Card images — below fold
<Image
  src={trip.image}
  alt={trip.title}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>
```

### SEO
- [ ] Every page has unique `<title>` and `<meta description>`
- [ ] Titles: `"[Page Name] — Nomad Lanes"` format
- [ ] Description: 120-160 characters, includes target keywords
- [ ] OG tags: `og:title`, `og:description`, `og:image` on all pages
- [ ] Canonical URLs set where needed
- [ ] `robots.txt` exists (can be simple allow-all initially)
- [ ] `sitemap.ts` or `sitemap.xml` generated

### Next.js Metadata Example
```tsx
// Static metadata
export const metadata: Metadata = {
  title: "Upcoming Trips — Nomad Lanes",
  description: "Explore our curated selection of upcoming trips. Adventure, culture, beaches, and more.",
  openGraph: {
    title: "Upcoming Trips — Nomad Lanes",
    description: "Explore our curated selection of upcoming trips.",
    images: [{ url: "/og-trips.jpg" }],
  },
};

// Dynamic metadata (trip detail)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = getTripBySlug(params.slug);
  return {
    title: `${trip.title} — Nomad Lanes`,
    description: trip.shortDescription,
  };
}
```

### Vercel Configuration (when ready to deploy)
- [ ] Verify `next.config.ts` has no dev-only settings
- [ ] No hardcoded `localhost` URLs
- [ ] `NEXT_PUBLIC_SITE_URL` set in Vercel environment
- [ ] Preview deployments working before production push

## Performance Targets
- Lighthouse Performance: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## Font Loading (Next.js)
```tsx
// In src/app/layout.tsx — never in CSS files
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});
```

## Sitemap (add at Phase 5)
```ts
// src/app/sitemap.ts
import { getAllTrips } from "@/lib/trips";

export default function sitemap() {
  const trips = getAllTrips();
  const tripRoutes = trips.map((trip) => ({
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/trips/${trip.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: process.env.NEXT_PUBLIC_SITE_URL!, lastModified: new Date() },
    { url: `${process.env.NEXT_PUBLIC_SITE_URL}/trips`, lastModified: new Date() },
    ...tripRoutes,
  ];
}
```

## Post-Deployment Verification
- [ ] All pages load without errors
- [ ] Images load correctly
- [ ] Fonts display correctly
- [ ] Animations work
- [ ] Mobile layout correct
- [ ] 404 page works for invalid routes
