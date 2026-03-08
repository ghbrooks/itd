import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Hero } from '@/components/sections/Hero';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd, ServiceJsonLd } from '@/components/seo/JsonLd';
import { resolveSlug, getAllCourses, getAllSectors, getAllLocations } from '@/lib/content';
import Link from 'next/link';
import type { Course, Sector, Location } from '@/lib/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await resolveSlug(slug);
  if (!result) return {};

  return {
    title: result.data.meta.title,
    description: result.data.meta.description,
    openGraph: {
      title: result.data.meta.ogTitle || result.data.meta.title,
      description: result.data.meta.ogDescription || result.data.meta.description,
    },
  };
}

export async function generateStaticParams() {
  const [courses, sectors, locations] = await Promise.all([
    getAllCourses(),
    getAllSectors(),
    getAllLocations(),
  ]);

  return [
    ...courses.map((c) => ({ slug: c.slug })),
    ...sectors.map((s) => ({ slug: s.slug })),
    ...locations.map((l) => ({ slug: l.slug })),
  ];
}

function CoursePage({ course }: { course: Course }) {
  const breadcrumbs = [
    { name: course.category, href: `/${course.category.toLowerCase().replace(/\s+/g, '-')}` },
    { name: course.title, href: `/${course.slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ServiceJsonLd name={course.title} description={course.meta.description} url={`/${course.slug}`} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero heading={course.hero.heading} subheading={course.hero.subheading} variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-lg text-gray-700 leading-relaxed">{course.intro}</p>

          {(course.duration || course.format) && (
            <div className="mt-6 flex flex-wrap gap-4">
              {course.duration && (
                <span className="rounded-full bg-itd-50 px-4 py-1 text-sm font-medium text-itd-700">
                  Duration: {course.duration}
                </span>
              )}
              {course.format && (
                <span className="rounded-full bg-itd-50 px-4 py-1 text-sm font-medium text-itd-700">
                  Format: {course.format}
                </span>
              )}
            </div>
          )}

          <div className="mt-12 space-y-10">
            {course.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
                {typeof section.body === 'string' ? (
                  <p className="mt-3 text-gray-600 leading-relaxed">{section.body}</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {section.body.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-600">
                        <svg className="mt-1 h-4 w-4 shrink-0 text-itd-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {course.agenda && course.agenda.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900">Typical Agenda</h2>
              <ol className="mt-4 space-y-2">
                {course.agenda.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-itd-100 text-xs font-semibold text-itd-700">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {course.relatedCourses && course.relatedCourses.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900">Related Courses</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {course.relatedCourses.map((slug) => (
                  <li key={slug}>
                    <Link href={`/${slug}`} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-itd-600 hover:bg-itd-50">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <EnquirySection heading={`Enquire About ${course.title}`} />
    </>
  );
}

function SectorPage({ sector }: { sector: Sector }) {
  const breadcrumbs = [
    { name: 'Market Sectors', href: '/market-sector-training' },
    { name: sector.title, href: `/${sector.slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <ServiceJsonLd name={`Training for ${sector.title}`} description={sector.meta.description} url={`/${sector.slug}`} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero heading={sector.hero.heading} subheading={sector.hero.subheading} variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-lg text-gray-700 leading-relaxed">{sector.intro}</p>

          <div className="mt-12 space-y-10">
            {sector.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
                {typeof section.body === 'string' ? (
                  <p className="mt-3 text-gray-600 leading-relaxed">{section.body}</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {section.body.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-600">
                        <svg className="mt-1 h-4 w-4 shrink-0 text-itd-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection heading={`Training for ${sector.title}`} />
    </>
  );
}

function LocationPage({ location }: { location: Location }) {
  const breadcrumbs = [
    { name: 'Where We Train', href: '/where-have-itd-trained-in-the-world' },
    { name: location.title, href: `/${location.slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero heading={location.hero.heading} subheading={location.hero.subheading} variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-lg text-gray-700 leading-relaxed">{location.intro}</p>

          <div className="mt-12 space-y-10">
            {location.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
                {typeof section.body === 'string' ? (
                  <p className="mt-3 text-gray-600 leading-relaxed">{section.body}</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {section.body.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-600">
                        <svg className="mt-1 h-4 w-4 shrink-0 text-itd-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection heading={`Training in ${location.country}`} />
    </>
  );
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const result = await resolveSlug(slug);

  if (!result) notFound();

  switch (result.type) {
    case 'course':
      return <CoursePage course={result.data as Course} />;
    case 'sector':
      return <SectorPage sector={result.data as Sector} />;
    case 'location':
      return <LocationPage location={result.data as Location} />;
  }
}
