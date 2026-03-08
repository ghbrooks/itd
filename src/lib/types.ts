// ============================================================
// Core content types for ITD.com
// ============================================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface NavSection {
  label: string;
  href?: string;
  columns?: NavColumn[];
}

export interface NavColumn {
  heading?: string;
  items: NavItem[];
}

// ============================================================
// Page content types
// ============================================================

export interface PageMeta {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  canonical?: string;
  noindex?: boolean;
}

export interface HeroContent {
  heading: string;
  subheading?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  backgroundImage?: string;
}

export interface ContentSection {
  heading: string;
  body: string | string[];
  image?: string;
  imageAlt?: string;
}

// ============================================================
// Training types
// ============================================================

export interface TrainingCategory {
  slug: string;
  title: string;
  meta: PageMeta;
  hero: HeroContent;
  intro: string;
  sections: ContentSection[];
  relatedCourses?: string[];
  relatedCaseStudies?: string[];
}

export interface Course {
  slug: string;
  title: string;
  meta: PageMeta;
  category: string;
  hero: HeroContent;
  intro: string;
  sections: ContentSection[];
  agenda?: string[];
  duration?: string;
  format?: string;
  relatedCourses?: string[];
}

// ============================================================
// Sector types
// ============================================================

export interface Sector {
  slug: string;
  title: string;
  meta: PageMeta;
  hero: HeroContent;
  intro: string;
  sections: ContentSection[];
  relatedCaseStudies?: string[];
}

// ============================================================
// Location types
// ============================================================

export interface Location {
  slug: string;
  title: string;
  country: string;
  meta: PageMeta;
  hero: HeroContent;
  intro: string;
  sections: ContentSection[];
}

// ============================================================
// Case study types
// ============================================================

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: string;
  meta: PageMeta;
  hero: HeroContent;
  challenge?: string;
  solution?: string;
  result?: string;
  sections: ContentSection[];
  testimonial?: Testimonial;
}

// ============================================================
// Blog types
// ============================================================

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  meta: PageMeta;
  content: string;
  categories?: string[];
  featuredImage?: string;
}

// ============================================================
// Review & testimonial types
// ============================================================

export interface Review {
  id: string;
  author: string;
  role?: string;
  company?: string;
  rating: number;
  text: string;
  date?: string;
  course?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  company?: string;
}

// ============================================================
// FAQ types
// ============================================================

export interface FAQ {
  question: string;
  answer: string;
}

// ============================================================
// Contact form
// ============================================================

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  subject?: string;
}

// ============================================================
// JSON-LD schema types
// ============================================================

export interface OrganizationSchemaData {
  name: string;
  url: string;
  logo: string;
  description: string;
  phone: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  foundingDate: string;
  sameAs?: string[];
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}
