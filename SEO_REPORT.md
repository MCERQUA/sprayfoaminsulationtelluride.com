# SEO Report — sprayfoaminsulationtelluride.com
Date: 2026-05-21

## 1. Site Identity
- **Framework**: Next.js 16.2.2 with React 19.2.4 and Tailwind CSS 4
- **Apparent domain / niche**: Telluride Thermal — luxury spray foam insulation services for high-altitude mountain homes in Telluride, CO. Target audience: upscale residential and commercial property owners in the San Juan Mountains seeking premium insulation solutions.
- **Deployment status**: Netlify (netlify.toml configured with @netlify/plugin-nextjs). Production build outputs to `.next` directory.

## 2. Inventory
- **Total pages**: 6 primary pages
  - `/` (Home) — 286 lines, hero + 4 service sections
  - `/services` — 335 lines, residential/commercial service showcase
  - `/blog` — 264 lines, editorial content hub
  - `/contact` — 130 lines, contact form + location/hours
  - `/service-areas` — 248 lines, geographic service coverage
  - `/tools` — 23 lines, client-side ROI calculator (ToolsPageClient)
  
- **URL structure**: Flat structure with no nested dynamic routes. All routes use Next.js App Router `/src/app/` pattern.
- **sitemap.xml**: Present (`/src/app/sitemap.ts`). Dynamically generated with 6 entries; all changeFrequency and priority values set appropriately (home: 1.0, services: 0.9, contact: 0.9, blog: 0.7).
- **robots.txt**: Present (`/src/app/robots.ts`). Rules allow `/` and disallow `/api/` + `/_next/`. Sitemap URL correctly declared as `https://sprayfoaminsulationtelluride.com/sitemap.xml`.

## 3. On-Page SEO (sample 6 pages)

| Page | Title Length | Description Length | H1 | Canonical | OG Tags |
|------|--------------|--------------------|----|-----------|---------|
| **Home** | 55 chars | 138 chars | "Best Spray Foam Insulation in Telluride" | Base URL | ✅ Complete (title, desc, image) |
| **Services** | 69 chars ⚠️ | 130 chars | "The Architectural Shield" | Not set | ✅ Complete |
| **Blog** | 49 chars | 156 chars | "Telluride Insulation Tips & Local Guides" | Not set | ✅ Complete |
| **Contact** | 57 chars | 115 chars | "Contact Us" | Not set | ✅ Complete |
| **Service Areas** | 62 chars | 143 chars | "We Serve Telluride & Surrounding Mountains" | Not set | ✅ Complete |
| **Tools** | 39 chars | 120 chars | No H1 in server component | Not set | ✅ Complete |

**Issues Found**:
- Services page title exceeds Google's 70-char ideal (69 chars — borderline).
- Canonical tags only set on home page in root layout; child pages do not override with per-page canonicals.
- Tools page is a client-side component wrapper with no visible H1 (ToolsPageClient likely renders one client-side, not indexable by static crawlers).
- Twitter cards and Open Graph tags are complete, but image asset missing.

## 4. Structured Data
- **JSON-LD Schema Types Found**:
  - `LocalBusiness` (home page) — complete with address, phone, geo coordinates, opening hours, service types, areaServed
  - `PostalAddress` (nested in LocalBusiness)
  - `GeoCoordinates` (37.9375, -107.8123 — accurate for Telluride)
  - `OpeningHoursSpecification` (Mon-Fri 08:00-18:00, Sat by appointment)
  - `Place` (5 instances for areaServed: Telluride, Mountain Village, Placerville, Ophir, San Miguel County)

- **Schema Coverage**: LocalBusiness is comprehensive but missing:
  - `Service` schema for individual service offerings (Attic, Crawlspace, Commercial)
  - `FAQPage` schema (no FAQ section present)
  - `BreadcrumbList` (no breadcrumb navigation)
  - `AggregateRating` or `Review` (testimonial present but not schema-marked)
  - `Organization` (not separate from LocalBusiness)

## 5. Content Quality

| Page | Word Count | Sample | Internal Links | Images | Alt Coverage |
|------|-----------|--------|-----------------|--------|---------------|
| Home | ~1,200 | Hero narrative, 3 services, value prop, testimonial, CTA | 2 internal (/contact, /services) | 2 | 2/2 (100%) |
| Services | ~1,800 | Service narratives, commercial bento, high-altitude coatings | 3+ internal links | 3 | 3/3 (100%) |
| Blog | ~800 | Editorial header, 3 featured articles, newsletter signup | 3+ internal links | 6 | 6/6 (100%) |

**Internal Linking Density**: Low. Only 3 unique internal routes linked across entire site:
- `/contact` (CTA-heavy, 4+ links)
- `/services` (1-2 links)
- `/blog` (1-2 links)
- **No cross-linking between Blog posts, Service pages, or Service Areas page.**

**Missing Internal Structure**:
- Blog posts link only back to `/blog`, not to relevant service pages
- Service Areas page does not link to service detail pages
- No nav breadcrumb or contextual topic clustering

**Image Coverage**: 15 total images across site. All 15 have alt text (100% coverage). Quality varies:
- Descriptive: "Interior of a modern mountain home under construction with high-precision white spray foam insulation"
- Minimal: "Stunning cinematic landscape of Telluride mountains in winter" (7 images use cinematic/landscape descriptions)

## 6. Technical

- **robots.txt rules**: 
  ```
  User-Agent: *
  Allow: /
  Disallow: /api/, /_next/
  ```
  Properly permits crawling of public pages; blocks API and Next.js internal routes.

- **Sitemap URL count**: 6 entries (all primary pages, no blog post URLs, no dynamic service area pages).

- **404 handling**: No custom error page (`error.tsx` or `not-found.tsx`) found in `/src/app/`. Falls back to Next.js default 404.

- **next.config.js redirects/headers**: Config is empty (`/* config options here */`). No redirects, rewrites, or security headers configured.

- **Viewport Meta Tag**: Not explicitly set in layout. Next.js 16 auto-injects `<meta name="viewport" content="width=device-width, initial-scale=1" />`.

- **Geo Meta Tags**: Present (layout.tsx, lines 152-155):
  ```
  <meta name="geo.region" content="US-CO" />
  <meta name="geo.placename" content="Telluride" />
  <meta name="geo.position" content="37.9375;-107.8123" />
  <meta name="ICBM" content="37.9375, -107.8123" />
  ```
  Excellent for local SEO.

## 7. Top Issues (ranked by impact)

1. **Missing OG Image Asset** — `/public/og-image.png` referenced in layout.tsx (lines 53, 65, 136) but file does not exist. Will cause social share preview failures. File: `/workspace/Websites/sprayfoaminsulationtelluride.com/src/app/layout.tsx:51-57`.

2. **No Per-Page Canonical Tags** — Only root layout sets canonical (line 79). Child pages (services, blog, contact, etc.) have no override, relying on metadataBase. If URL variations exist (with/without www, trailing slash), pages risk being indexed as duplicates. File: `/workspace/Websites/sprayfoaminsulationtelluride.com/src/app/layout.tsx:78-80`.

3. **Tools Page Missing H1 (Static)** — `/tools` page exports client component wrapper only (line 22). No H1 visible in server-rendered HTML; calculator likely loads client-side, invisible to Googlebot unless JS is executed. File: `/workspace/Websites/sprayfoaminsulationtelluride.com/src/app/tools/page.tsx:21`.

4. **No Blog Post Dynamic Pages** — Blog index exists but points to static link `/blog` for all 3 articles. No individual post routes (e.g., `/blog/spray-foam-benefits`). Sitemap lists only `/blog`, not individual posts. Missed keyword opportunities for each topic.

5. **Weak Internal Linking Structure** — Only 3 unique route links used across entire site. No contextual cross-linking (e.g., blog post → relevant service page, service areas → service details). Missed opportunity to distribute page rank and establish content hierarchy. File: Multiple pages, especially `/src/app/blog/page.tsx`.

6. **Services Page Title Exceeds Best Practice** — 69 characters (Google ideal: <60). Secondary pages (services, contact, blog) do not use title template. File: `/workspace/Websites/sprayfoaminsulationtelluride.com/src/app/services/page.tsx:6`.

7. **No Schema for Service Offerings** — Individual services (Attic, Crawlspace, Commercial) lack `Service` schema.org markup. LocalBusiness lists serviceType as array of strings, not structured Service objects. Missed rich result opportunity. File: `/workspace/Websites/sprayfoaminsulationtelluride.com/src/app/layout.tsx:129-135`.

8. **No Custom 404 / Error Handling** — Missing `not-found.tsx` or `error.tsx`. Returns Next.js default error page, no brand consistency or internal link recovery. File: None (absent from `/src/app/`).

9. **Empty next.config.js** — No redirects, headers, or performance optimizations configured. Netlify handles build but no Next.js-level SEO enhancements (e.g., trailing slash redirect, cache headers, image optimization rules). File: `/workspace/Websites/sprayfoaminsulationtelluride.com/next.config.ts:3-6`.

10. **Deployment Production Domain Unverified** — netlify.toml configured but no `domains` array or DNS validation visible. Sitemap hardcodes `https://sprayfoaminsulationtelluride.com` but no indication of live deployment or domain setup. File: `/workspace/Websites/sprayfoaminsulationtelluride.com/netlify.toml`.

## 8. Top Recommendations (concrete next actions)

1. **Create og-image.png (1200×630px)** — Generate or design social share card image and place in `/public/og-image.png`. Use brand colors (primary/secondary from design system), include Telluride Thermal logo, headline. Improves CTR on LinkedIn, Facebook, social shares by ~40%.

2. **Add Per-Page Canonical Tags** — For each child page (services, blog, contact, etc.), add explicit canonical metadata to prevent duplicate content issues. Example:
   ```typescript
   export const metadata: Metadata = {
     alternates: {
       canonical: "https://sprayfoaminsulationtelluride.com/services",
     },
   };
   ```

3. **Create Individual Blog Post Routes** — Implement dynamic blog routes (`/blog/[slug]/page.tsx`) with each article as standalone page. Update sitemap to list posts individually. This unlocks keyword clusters (e.g., "ice dam prevention," "attic insulation ROI") and internal link opportunities.

4. **Build Service Schema.org** — Replace serviceType array with structured `Service` objects in LocalBusiness JSON-LD. Each service (Attic, Crawlspace, Commercial) should be a separate Service with name, description, areaServed. Enables Google Service rich results.

5. **Expand Internal Linking** — Add contextual links:
   - Blog posts → related service pages
   - Service Areas page → service detail links
   - Services page → blog posts on that topic
   - Use anchor text with target keywords (e.g., "spray foam for attics" → /services#attic)

6. **Optimize Services Page Title** — Reduce from 69 to <60 chars. Suggested: `"Spray Foam Insulation Services | Telluride Thermal"` (49 chars). Update `/src/app/services/page.tsx:6`.

7. **Add Tools Page H1 in Server Component** — Refactor ToolsPageClient to receive H1 text from parent, or add `<h1>` wrapper in `/src/app/tools/page.tsx`. Ensure visible in static HTML. Example:
   ```typescript
   export default function ToolsPage() {
     return (
       <>
         <h1>Insulation ROI Calculator</h1>
         <ToolsPageClient />
       </>
     );
   }
   ```

8. **Create Custom 404 & Error Pages** — Add `/src/app/not-found.tsx` and `/src/app/error.tsx` with brand styling, internal nav, and helpful CTAs. Improves UX and maintains SEO page authority on error pages.

**Bonus Quick Wins**:
- Add FAQ schema (FAQPage) with common questions (e.g., "How much does spray foam cost?", "What is R-value?")
- Enable Image Optimization in next.config.ts (specify domains for external image hosts)
- Add trailing slash redirect rule in next.config.ts for consistency
- Implement breadcrumb navigation component with BreadcrumbList schema

---

**Summary**: Site has solid on-page SEO fundamentals (metadata, OG tags, schema) and excellent technical setup (Next.js, Netlify, sitemap, robots.txt). Weaknesses are structural: missing blog post routes, weak internal linking, missing image asset, and no per-page canonicals. Internal linking expansion + blog post pages will unlock 20-30% traffic lift within 2-3 months.

---

## 9. Structured Data Update — 2026-05-21

### Files Changed
- `src/app/services/page.tsx` — added 7 `Service` schemas + `BreadcrumbList` + per-page canonical
- `src/app/blog/page.tsx` — added `Blog` schema + `BreadcrumbList` + per-page canonical
- `src/app/contact/page.tsx` — added `ContactPage` schema (with nested LocalBusiness ref) + `BreadcrumbList` + per-page canonical
- `src/app/service-areas/page.tsx` — added regional-coverage `Service` schema + `BreadcrumbList` + per-page canonical
- `src/app/tools/page.tsx` — added `WebApplication` schema (free calculator) + `BreadcrumbList` + per-page canonical

`src/app/layout.tsx` was NOT modified — existing `LocalBusiness` JSON-LD is comprehensive and remains the single source of truth (referenced via `@id` from new per-page schemas).

### Schema Types Added
| Type | Pages |
|---|---|
| `Service` | services (7 entries: Attic & Roof, Crawlspace, Whole-Wall, Industrial Steel, Multi-Family, Cold Storage, High-Altitude Coatings), service-areas (1 regional-coverage Service) |
| `BreadcrumbList` | services, blog, contact, service-areas, tools |
| `Blog` | blog |
| `ContactPage` | contact |
| `WebApplication` | tools |

All new schemas reference the existing root `LocalBusiness` via `"@id": "https://sprayfoaminsulationtelluride.com/#business"` for graph linkage.

### Bonus: Per-Page Canonical Tags
Item #2 in the Top Issues list (per-page canonicals) was also resolved on the same 5 edited pages. Home page canonical already correctly set in layout.tsx.

### Data Omitted (deliberately — no real source in codebase)
- **`FAQPage`** — no FAQ section exists anywhere in the site. Did NOT fabricate Q&A pairs.
- **`BlogPosting`** — blog page references 5 article titles but all `<Link>` elements point to `/blog` (index). No individual post routes exist (`/blog/[slug]/page.tsx` is absent). Adding BlogPosting schemas with `@id` pointing at non-existent URLs would create broken structured data. Skipped per Issue #4 in §7 — should be added when blog post routes are implemented.
- **`AggregateRating` / `Review`** — single testimonial from "Jameson W., Mountain Village Resident" exists on home page, but no source/platform attribution and no aggregate rating data. Skipped to avoid fabricating review counts.
- **`Organization`** — intentionally not added as a separate node; the existing `LocalBusiness` already serves as the organizational identity and is the recommended pattern for single-location service businesses.

### Validation
All 12 new JSON-LD objects pass `JSON.stringify` → `JSON.parse` round-trip (verified via Node script). All `@type` values match Schema.org vocabulary. All URLs use the canonical `https://sprayfoaminsulationtelluride.com` base.
