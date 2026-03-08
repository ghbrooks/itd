import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Accordion } from '@/components/ui/Accordion';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd';
import { faqsContent } from '@/content/pages/about';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Find answers to common questions about ITD soft skills training, fees, virtual delivery, and more.',
  openGraph: {
    title: 'FAQs | ITD Training',
    description: 'Common questions about ITD soft skills training, fees, virtual delivery, and more.',
  },
};

const breadcrumbs = [{ name: 'FAQs', href: '/faqs' }];

export default function FAQsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <FAQJsonLd faqs={faqsContent} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero heading="Frequently Asked Questions" subheading="Everything you need to know about ITD training." variant="compact" />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <Accordion
            items={faqsContent.map((faq) => ({
              title: faq.question,
              content: faq.answer,
            }))}
          />
        </div>
      </section>

      <EnquirySection heading="Still Have Questions?" subheading="Get in touch and we'll be happy to help." />
    </>
  );
}
