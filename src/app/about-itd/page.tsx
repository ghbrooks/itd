import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { aboutContent } from '@/content/pages/about';

export const metadata: Metadata = {
  title: 'About ITD',
  description:
    'Learn about ITD Limited, providing innovative soft skills training since 2002. Virtual and in-person training tailored to your needs across 30+ countries.',
  openGraph: {
    title: 'About ITD | International Training & Development',
    description:
      'Innovative soft skills training since 2002. Virtual and in-person training in 30+ countries.',
  },
};

const breadcrumbs = [{ name: 'About ITD', href: '/about-itd' }];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero heading={aboutContent.hero.heading} subheading={aboutContent.hero.subheading} variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-lg text-gray-700 leading-relaxed">{aboutContent.intro}</p>

          <div className="mt-12 space-y-10">
            {aboutContent.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-bold text-gray-900">{section.heading}</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>

          {/* Training areas */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900">Our Training Areas</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {aboutContent.training.map((item) => (
                <li key={item} className="flex items-center gap-2 text-gray-600">
                  <svg className="h-4 w-4 text-itd-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Charitable */}
          <div className="mt-12 rounded-xl bg-itd-50 p-6">
            <h2 className="text-xl font-bold text-gray-900">{aboutContent.charitable.heading}</h2>
            <p className="mt-2 text-gray-600 leading-relaxed">{aboutContent.charitable.body}</p>
          </div>
        </div>
      </section>

      <EnquirySection heading="Start a Conversation with ITD" />
    </>
  );
}
