import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/sections/Hero';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getAllCaseStudies } from '@/lib/content';
import { CASE_STUDY_CATEGORIES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Read ITD training case studies from clients worldwide. Real examples of how our soft skills training delivers results.',
};

const breadcrumbs = [{ name: 'Case Studies', href: '/case-studies' }];

export default async function CaseStudiesPage() {
  const caseStudies = await getAllCaseStudies();

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        heading="Case Studies"
        subheading="Real examples of how ITD training delivers results for organisations worldwide."
        variant="compact"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          {caseStudies.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="group rounded-lg border border-gray-200 p-6 transition-all hover:border-itd-200 hover:shadow-lg"
                >
                  <span className="text-xs font-medium text-itd-600">{cs.category}</span>
                  <h3 className="mt-2 font-semibold text-gray-900 group-hover:text-itd-600">{cs.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{cs.client}</p>
                </Link>
              ))}
            </div>
          ) : (
            <>
              <p className="mb-8 text-gray-600">
                We have delivered training across a wide range of subjects and sectors. Browse our case study categories below to find examples relevant to your needs.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {CASE_STUDY_CATEGORIES.map((category) => (
                  <div
                    key={category}
                    className="rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-700"
                  >
                    {category}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
