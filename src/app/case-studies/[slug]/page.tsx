import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Hero } from '@/components/sections/Hero';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { getCaseStudy, getAllCaseStudies } from '@/lib/content';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug);
  if (!caseStudy) return {};

  return {
    title: caseStudy.meta.title,
    description: caseStudy.meta.description,
  };
}

export async function generateStaticParams() {
  const caseStudies = await getAllCaseStudies();
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug);

  if (!caseStudy) notFound();

  const breadcrumbItems = [
    { name: 'Case Studies', href: '/case-studies' },
    { name: caseStudy.title, href: `/case-studies/${caseStudy.slug}` },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <Breadcrumbs items={breadcrumbItems} />
      <Hero heading={caseStudy.hero.heading} subheading={caseStudy.hero.subheading} variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-6 flex flex-wrap gap-2">
            <span className="rounded-full bg-itd-50 px-3 py-1 text-xs font-medium text-itd-700">
              {caseStudy.category}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              {caseStudy.client}
            </span>
          </div>

          {caseStudy.challenge && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900">The Challenge</h2>
              <p className="mt-2 text-gray-600 leading-relaxed">{caseStudy.challenge}</p>
            </div>
          )}

          {caseStudy.solution && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900">Our Solution</h2>
              <p className="mt-2 text-gray-600 leading-relaxed">{caseStudy.solution}</p>
            </div>
          )}

          {caseStudy.result && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900">The Result</h2>
              <p className="mt-2 text-gray-600 leading-relaxed">{caseStudy.result}</p>
            </div>
          )}

          {caseStudy.sections.map((section, i) => (
            <div key={i} className="mb-8">
              <h2 className="text-xl font-bold text-gray-900">{section.heading}</h2>
              {typeof section.body === 'string' ? (
                <p className="mt-2 text-gray-600 leading-relaxed">{section.body}</p>
              ) : (
                <div className="mt-2 space-y-2">
                  {section.body.map((para, j) => (
                    <p key={j} className="text-gray-600 leading-relaxed">{para}</p>
                  ))}
                </div>
              )}
            </div>
          ))}

          {caseStudy.testimonial && (
            <blockquote className="mt-8 rounded-lg bg-itd-50 p-6">
              <p className="text-gray-700 italic leading-relaxed">
                &ldquo;{caseStudy.testimonial.quote}&rdquo;
              </p>
              <footer className="mt-3 text-sm text-gray-600">
                <strong>{caseStudy.testimonial.author}</strong>
                {caseStudy.testimonial.role && `, ${caseStudy.testimonial.role}`}
                {caseStudy.testimonial.company && ` at ${caseStudy.testimonial.company}`}
              </footer>
            </blockquote>
          )}
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
