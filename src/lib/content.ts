import type { CaseStudy, Course, Sector, Location, BlogPost } from './types';

// Content loading utilities
// These dynamically import content files from src/content/

export async function getAllCourses(): Promise<Course[]> {
  try {
    const mod = await import('@/content/courses');
    return mod.courses;
  } catch {
    return [];
  }
}

export async function getCourse(slug: string): Promise<Course | undefined> {
  const courses = await getAllCourses();
  return courses.find((c) => c.slug === slug);
}

export async function getAllSectors(): Promise<Sector[]> {
  try {
    const mod = await import('@/content/sectors');
    return mod.sectors;
  } catch {
    return [];
  }
}

export async function getSector(slug: string): Promise<Sector | undefined> {
  const sectors = await getAllSectors();
  return sectors.find((s) => s.slug === slug);
}

export async function getAllLocations(): Promise<Location[]> {
  try {
    const mod = await import('@/content/locations');
    return mod.locations;
  } catch {
    return [];
  }
}

export async function getLocation(slug: string): Promise<Location | undefined> {
  const locations = await getAllLocations();
  return locations.find((l) => l.slug === slug);
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  try {
    const mod = await import('@/content/case-studies');
    return mod.caseStudies;
  } catch {
    return [];
  }
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  const caseStudies = await getAllCaseStudies();
  return caseStudies.find((cs) => cs.slug === slug);
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const mod = await import('@/content/pages/blog-posts');
    return mod.blogPosts;
  } catch {
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getAllBlogPosts();
  return posts.find((p) => p.slug === slug);
}

// Slug lookup for the catch-all [slug] route
export type SlugType = 'course' | 'sector' | 'location';

export async function resolveSlug(slug: string): Promise<{ type: SlugType; data: Course | Sector | Location } | null> {
  const course = await getCourse(slug);
  if (course) return { type: 'course', data: course };

  const sector = await getSector(slug);
  if (sector) return { type: 'sector', data: sector };

  const location = await getLocation(slug);
  if (location) return { type: 'location', data: location };

  return null;
}
