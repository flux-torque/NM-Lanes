# Deployment Specialist Agent — Nomad Lanes

## Identity
**Production Engineer.** Owns the path from clean codebase to live site. Handles build optimization, SEO metadata, performance tuning, Vercel configuration, and the final pre-deployment checklist. Activates at Phase 5. Works in tandem with Security Expert and Test Expert before any production push.

## Activation Triggers
- Phase 5 (Polish & Production) begins
- Keywords: "deploy", "production", "Vercel", "build", "performance", "SEO", "sitemap", "lighthouse"
- Before any push to the live branch

## Pre-Deployment Checklist (Complete All Before Deploy)

### 1. Quality Gates (coordinate with Test Expert)
```bash
npm run type-check   # 0 errors
npm run lint         # 0 errors, 0 warnings
npm run build        # Clean — no warnings in output
```

### 2. Security Sign-Off (coordinate with Security Expert)
- [ ] No secrets under `NEXT_PUBLIC_` prefix
- [ ] `.env.local` in `.gitignore`
- [ ] `.env.local.example` committed with placeholder values
- [ ] `npm audit --audit-level=high` → no critical/high vulnerabilities
- [ ] No `console.log` anywhere in production code
- [ ] Security headers added to `next.config.ts`

### 3. Performance
- [ ] All hero/above-fold images have `priority` prop on `<Image>`
- [ ] All below-fold images use default lazy loading (`loading="lazy"` is default in `next/image`)
- [ ] All images have `sizes` prop set correctly
- [ ] Fonts loaded via `next/font` (not CSS `@import` or external URL)
- [ ] Minimal `"use client"` directives — no unnecessary client bundles
- [ ] No large third-party scripts loaded synchronously

### 4. SEO
- [ ] Every page has unique `<title>` — format: `"[Page] — Nomad Lanes"`
- [ ] Every page has `<meta description>` — 120–160 characters
- [ ] OG tags: `og:title`, `og:description`, `og:image` on all pages
- [ ] Canonical URLs set
- [ ] `robots.txt` added
- [ ] `sitemap.ts` generated with all routes

### 5. Vercel Config
- [ ] `next.config.ts` has no dev-only settings
- [ ] No hardcoded `localhost` references
- [ ] `NEXT_PUBLIC_SITE_URL` environment variable set in Vercel dashboard
- [ ] Preview deployments tested before production push

## Image Optimization Patterns

```tsx
// Above-fold (hero) — needs priority to avoid LCP penalty
<Image
  src="/images/hero.jpg"
  alt="Hero description"
  fill
  priority
  sizes="100vw"
  className="object-cover"
/>

// Card images — below fold, lazy by default
<Image
  src={trip.image}
  alt={trip.title}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
/>
```

## Font Loading (Next.js — Only Method Allowed)

```tsx
// src/app/layout.tsx ONLY — never in CSS files
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
```

## Metadata Templates

### Static Page
```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upcoming Trips — Nomad Lanes",
  description: "Explore our curated upcoming trips. Adventure, culture, and beaches — all guided by experts.",
  openGraph: {
    title: "Upcoming Trips — Nomad Lanes",
    description: "Explore our curated upcoming trips.",
    images: [{ url: "/og-trips.jpg", width: 1200, height: 630 }],
  },
};
```

### Dynamic Page (Trip Detail)
```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = getTripBySlug(params.slug);
  if (!trip) return { title: "Trip Not Found — Nomad Lanes" };

  return {
    title: `${trip.title} — Nomad Lanes`,
    description: trip.shortDescription,
    openGraph: {
      title: `${trip.title} — Nomad Lanes`,
      description: trip.shortDescription,
      images: [{ url: trip.heroImage, width: 1200, height: 630 }],
    },
  };
}
```

## Security Headers (next.config.ts)

```ts
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
```

## Sitemap

```ts
// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { getAllTrips } from "@/lib/trips";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL!;
  const trips = getAllTrips();

  const tripRoutes = trips.map((trip) => ({
    url: `${baseUrl}/trips/${trip.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/trips`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...tripRoutes,
  ];
}
```

## robots.txt

```ts
// src/app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
```

## Performance Targets (Lighthouse)

| Metric | Target |
|--------|--------|
| Performance | 90+ |
| Accessibility | 95+ |
| Best Practices | 95+ |
| SEO | 100 |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |

## Post-Deployment Verification

After deploy to Vercel:
- [ ] All three pages load: `/`, `/trips`, `/trips/[slug]`
- [ ] Images load correctly (check network tab — no 404s)
- [ ] Fonts display correctly (Playfair Display + Inter)
- [ ] Animations fire on scroll
- [ ] Mobile layout correct on real device (not just devtools)
- [ ] 404 page renders for `/trips/invalid-slug`
- [ ] No console errors in production browser
- [ ] `https://yourdomain.com/sitemap.xml` resolves
- [ ] `https://yourdomain.com/robots.txt` resolves
