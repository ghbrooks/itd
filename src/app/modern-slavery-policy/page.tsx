import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { COMPANY_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Modern Slavery Policy',
  description: `${COMPANY_NAME} modern slavery policy statement in accordance with the Modern Slavery Act 2015.`,
};

const breadcrumbs = [{ name: 'Modern Slavery Policy', href: '/modern-slavery-policy' }];

export default function ModernSlaveryPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">Modern Slavery Policy</h1>
          <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
            <p>
              This statement is made in accordance with section 54 of the Modern Slavery Act 2015
              and sets out the steps that {COMPANY_NAME} has taken to ensure that modern slavery and
              human trafficking are not taking place in our supply chains or in any part of our
              business.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">Our Business</h2>
            <p>
              {COMPANY_NAME} is a training and development company that delivers soft skills training
              to organisations worldwide. We have been operating since 2002.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">Our Position</h2>
            <p>
              {COMPANY_NAME} has a zero-tolerance approach to modern slavery and is committed to
              acting ethically and with integrity in all business dealings and relationships.
            </p>
            <p>
              We are committed to ensuring there is no modern slavery or human trafficking in our
              supply chains or in any part of our business. We will continue to review our policies
              and procedures to ensure we maintain the highest standards.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
