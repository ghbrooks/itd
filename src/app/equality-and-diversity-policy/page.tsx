import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { COMPANY_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Equality and Diversity Policy',
  description: `${COMPANY_NAME} equality and diversity policy. We are committed to providing equal opportunities in all aspects of our work.`,
};

const breadcrumbs = [{ name: 'Equality & Diversity Policy', href: '/equality-and-diversity-policy' }];

export default function EqualityDiversityPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">Equality and Diversity Policy</h1>
          <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
            <p>
              {COMPANY_NAME} is committed to encouraging equality, diversity and inclusion among our
              workforce, and eliminating unlawful discrimination.
            </p>
            <p>
              The aim is for our workforce to be truly representative of all sections of society and
              our customers, and for each employee to feel respected and able to give their best.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">Our Commitment</h2>
            <p>
              We are committed to providing equality and fairness to all in our employment and not
              providing less favourable facilities or treatment on the grounds of age, disability,
              gender reassignment, marriage and civil partnership, pregnancy and maternity, race,
              ethnic origin, colour, nationality, national origin, religion or belief, or sex and
              sexual orientation.
            </p>
            <p>
              We are opposed to all forms of unlawful and unfair discrimination. All employees,
              training participants and third parties will be treated fairly and with respect.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">In Practice</h2>
            <p>
              All employees and those working on behalf of {COMPANY_NAME} will be made aware of the
              provisions of this policy. We will review this policy regularly and report on progress.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
