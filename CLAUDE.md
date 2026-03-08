# ITD.com

Corporate website for ITD Limited (International Training & Development), a UK-based soft skills training company established in 2002. Migrated from WordPress to Next.js.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling**: Tailwind CSS v4 with `@theme inline` in `globals.css`
- **Package manager**: pnpm
- **Font**: Lato (via `next/font/google`, weights 300/400/700/900)
- **No testing framework configured yet**

## Commands

- `pnpm dev` — Start dev server
- `pnpm build` — Build (generates 378 static pages)
- `pnpm lint` — Run ESLint

## Project Structure

```
src/
  app/                          # Next.js App Router
    layout.tsx                  # Root layout (Lato font, Header, Footer, Organization JSON-LD)
    globals.css                 # Tailwind v4 @theme (ITD blue palette, custom properties)
    page.tsx                    # Homepage
    [slug]/page.tsx             # Catch-all: courses, sectors, locations (resolveSlug)
    case-studies/[slug]/page.tsx
    blog/[slug]/page.tsx
    soft-skills-training/page.tsx  # 18 explicit training category routes
    ...                            # (one per category, all use TrainingCategoryPage template)
  components/
    layout/                     # Header, Footer, MobileNav, Breadcrumbs
    sections/                   # Hero, ServiceGrid, TestimonialCarousel, EnquirySection, TrainingCategoryPage
    ui/                         # Button, Card, Badge, StarRating, Accordion, ContactForm
    seo/                        # JsonLd (Organization, Breadcrumb, Service, FAQ, Review schemas)
  content/                      # TypeScript content files (no CMS)
    services/index.ts           # 18 training categories (Record<string, TrainingCategory>)
    courses/index.ts            # ~120 courses (factory function `c()`)
    sectors/index.ts            # 15 market sectors
    locations/index.ts          # 41 location pages
    case-studies/index.ts       # 160 case studies (factory function `cs()`)
    pages/                      # Static page content (home.ts, about.ts, blog-posts.ts)
    reviews/reviews.ts          # Review data
  lib/
    types.ts                    # All TypeScript interfaces
    content.ts                  # Async content loaders + resolveSlug()
    constants.ts                # Company info, phone numbers, addresses, SITE_URL
    navigation.ts               # Header mega-menu + footer nav data
public/
  images/itd-logo.svg           # SVG logo
  favicon.svg                   # SVG favicon
```

## Architecture Patterns

### Content System
All content lives in TypeScript files under `src/content/`. No CMS, no markdown files. Content is imported at build time and all pages are statically generated.

- **Factory functions** keep content concise: `c()` in courses, `cs()` in case-studies
- **Content loaders** in `src/lib/content.ts` use dynamic `await import()` with try/catch fallbacks
- **Slug resolution**: The `[slug]` catch-all uses `resolveSlug(slug)` which checks courses, then sectors, then locations

### Routing
- **18 explicit routes** for training categories (e.g., `/soft-skills-training/page.tsx`) — each uses `TrainingCategoryPage` template with a `SLUG` constant
- **`[slug]` catch-all** handles courses (~120), sectors (15), locations (41) via `generateStaticParams`
- **`case-studies/[slug]`** and **`blog/[slug]`** for their respective content types

### Adding a New Training Category Page
1. Add content to `src/content/services/index.ts`
2. Create `src/app/{slug}/page.tsx` following the pattern in any existing category (e.g., `soft-skills-training/page.tsx`)
3. Add slug to `trainingCategories` array in `src/app/sitemap.ts`

### Adding a New Course / Sector / Location
1. Add to the relevant content file (`src/content/courses/index.ts`, etc.)
2. It automatically gets a page via the `[slug]` catch-all route and appears in the sitemap

### Adding a New Case Study
Add an entry to `src/content/case-studies/index.ts` using the `cs()` factory function.

### Adding a New Blog Post
Add an entry to `src/content/pages/blog-posts.ts` with HTML content string.

## Brand & Design

- **Primary colour**: ITD Blue `#0e5a8a` (CSS var `--itd-blue-600`, Tailwind `itd-600`)
- **Full palette**: `itd-50` through `itd-950` defined in globals.css
- **Accent**: Orange `#e8913a` (Tailwind `accent`)
- **No dark mode** (corporate site)
- **Hero variants**: `primary` (homepage, gradient + dot pattern) and `compact` (inner pages)
- **Layout**: Header with mega-menu nav, Footer with 4-column grid

## SEO

- Every page has `generateMetadata` or static `metadata` export
- JSON-LD schemas: Organization (root layout), BreadcrumbList (all pages), Service (training pages), FAQPage, AggregateRating, Review
- `sitemap.ts` dynamically builds sitemap from all content arrays
- `robots.ts` configured
- All WordPress URLs preserved exactly for SEO continuity

## Key Types (src/lib/types.ts)

- `TrainingCategory`, `Course`, `Sector`, `Location`, `CaseStudy`, `BlogPost`
- All share: `slug`, `title`, `meta: PageMeta`, `hero: HeroContent`, `sections: ContentSection[]`
- `ContentSection.body` is `string | string[]` — components handle both

## Client Components

Only these are `'use client'`: Header, MobileNav, ContactForm, Accordion, TestimonialCarousel. Everything else is a server component.

## Contact Form

The `ContactForm` component logs submissions to console. No backend wired up yet — needs email/CRM integration.
