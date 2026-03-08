import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { courses } from '@/content/courses';
import { sectors } from '@/content/sectors';
import { locations } from '@/content/locations';
import { caseStudies } from '@/content/case-studies';
import { blogPosts } from '@/content/pages/blog-posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Core pages
  const corePages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/about-itd`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/faqs`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/training-fees`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/training-reviews`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/case-studies`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/equality-and-diversity-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/modern-slavery-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/supplier-code-of-conduct-compliance-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Training category pages (high value)
  const trainingCategories = [
    'soft-skills-training',
    'communication-skills-training',
    'leadership-training',
    'management-training',
    'presentation-skills-training',
    'personal-development-training',
    'project-management-training',
    'sales-training',
    'sales-management-training',
    'nudge-training',
    'team-training',
    'executive-coaching',
    'consultancy-projects',
    'keynote-speaker',
    'virtual-training',
    'open-training',
    'bespoke-training',
    'tailored-training',
  ];

  const categoryPages: MetadataRoute.Sitemap = trainingCategories.map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // Course pages
  const coursePages: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${SITE_URL}/${course.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Sector pages
  const sectorPages: MetadataRoute.Sitemap = sectors.map((sector) => ({
    url: `${SITE_URL}/${sector.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Location pages
  const locationPages: MetadataRoute.Sitemap = locations.map((location) => ({
    url: `${SITE_URL}/${location.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Case study pages
  const caseStudyPages: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${SITE_URL}/case-studies/${cs.slug}`,
    lastModified: now,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  // Blog pages
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    ...corePages,
    ...categoryPages,
    ...coursePages,
    ...sectorPages,
    ...locationPages,
    ...caseStudyPages,
    ...blogPages,
  ];
}
