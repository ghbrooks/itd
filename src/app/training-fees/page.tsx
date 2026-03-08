import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { feesContent } from '@/content/pages/about';

export const metadata: Metadata = {
  title: 'Training Fees',
  description:
    'ITD training fees are competitive and flexible. Daily rates, hourly rates, project fees and discount options available.',
  openGraph: {
    title: 'Training Fees | ITD',
    description: 'Competitive and flexible training fees with daily rates, hourly rates, and project fees.',
  },
};

const breadcrumbs = [{ name: 'Training Fees', href: '/training-fees' }];

export default function TrainingFeesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero heading={feesContent.hero.heading} subheading={feesContent.hero.subheading} variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <p className="text-lg text-gray-700 leading-relaxed">{feesContent.intro}</p>

          <div className="mt-12 space-y-8">
            {feesContent.sections.map((section) => (
              <div key={section.heading} className="rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900">{section.heading}</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-bold text-gray-900">Discounts & Flexible Pricing</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {feesContent.discounts.map((discount) => (
              <div key={discount.heading} className="rounded-lg bg-itd-50 p-5">
                <h3 className="font-semibold text-itd-700">{discount.heading}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{discount.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection heading="Discuss Fees with ITD" subheading="We never let fees get in the way of offering you the right training. Let's talk." />
    </>
  );
}
