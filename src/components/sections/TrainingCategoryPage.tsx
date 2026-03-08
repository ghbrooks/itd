import { Hero } from '@/components/sections/Hero';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd, ServiceJsonLd } from '@/components/seo/JsonLd';
import Link from 'next/link';
import type { TrainingCategory } from '@/lib/types';

interface TrainingCategoryPageProps {
  category: TrainingCategory;
  breadcrumbItems: { name: string; href: string }[];
}

export function TrainingCategoryPage({ category, breadcrumbItems }: TrainingCategoryPageProps) {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ServiceJsonLd
        name={category.title}
        description={category.meta.description}
        url={`/${category.slug}`}
      />
      <Breadcrumbs items={breadcrumbItems} />
      <Hero
        heading={category.hero.heading}
        subheading={category.hero.subheading}
        ctaText={category.hero.ctaText || 'Get a Proposal'}
        ctaHref={category.hero.ctaHref || '/contact'}
        variant="compact"
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-lg text-gray-700 leading-relaxed">{category.intro}</p>

          <div className="mt-12 space-y-10">
            {category.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
                {typeof section.body === 'string' ? (
                  <p className="mt-3 text-gray-600 leading-relaxed">{section.body}</p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {section.body.map((para, j) => (
                      <p key={j} className="text-gray-600 leading-relaxed">{para}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Related courses */}
          {category.relatedCourses && category.relatedCourses.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900">Related Courses</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {category.relatedCourses.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/${slug}`}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-itd-600 hover:bg-itd-50 transition-colors"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {slug
                        .split('-')
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(' ')}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related case studies */}
          {category.relatedCaseStudies && category.relatedCaseStudies.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900">Case Studies</h2>
              <ul className="mt-4 space-y-2">
                {category.relatedCaseStudies.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/case-studies/${slug}`}
                      className="text-sm text-itd-600 hover:text-itd-700"
                    >
                      {slug
                        .replace('case-study-', '')
                        .split('-')
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(' ')}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <EnquirySection
        heading={`Discuss ${category.title}`}
        subheading="Tell us about your challenge and we'll design a training solution focused on exactly that."
      />
    </>
  );
}
