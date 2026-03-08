import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import { COMPANY_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Supplier Code of Conduct Compliance Policy',
  description: `${COMPANY_NAME} supplier code of conduct and compliance policy for all partners and suppliers.`,
};

const breadcrumbs = [
  { name: 'Supplier Code of Conduct', href: '/supplier-code-of-conduct-compliance-policy' },
];

export default function SupplierCodePage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Supplier Code of Conduct Compliance Policy
          </h1>
          <div className="mt-8 space-y-6 text-gray-600 leading-relaxed">
            <p>
              {COMPANY_NAME} is committed to operating ethically and responsibly. We expect our
              suppliers and partners to share our commitment to high standards of business conduct.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">Standards We Expect</h2>
            <p>
              All suppliers working with {COMPANY_NAME} are expected to comply with all applicable
              laws and regulations, maintain ethical business practices, respect human rights, and
              support fair labour practices.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">Environmental Responsibility</h2>
            <p>
              We encourage our suppliers to operate in an environmentally responsible manner and to
              minimise the environmental impact of their operations.
            </p>
            <h2 className="text-xl font-semibold text-gray-900 pt-4">Compliance</h2>
            <p>
              Suppliers must comply with this code as a condition of doing business with{' '}
              {COMPANY_NAME}. We reserve the right to audit compliance and to terminate relationships
              where this code is not upheld.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
