import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { ContactForm } from '@/components/ui/ContactForm';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd } from '@/components/seo/JsonLd';
import {
  PHONE_FREEPHONE,
  PHONE_FREEPHONE_TEL,
  PHONE_DIRECT,
  PHONE_DIRECT_TEL,
  EMAIL,
  POSTAL_ADDRESS,
  REGISTERED_ADDRESS,
} from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact ITD',
  description:
    'Get in touch with ITD for a tailored training proposal. Call +44 (0)800 804 8086 or complete our contact form.',
  openGraph: {
    title: 'Contact ITD | Get in Touch',
    description: 'Contact ITD for a tailored training proposal. Call us or complete our online form.',
  },
};

const breadcrumbs = [{ name: 'Contact', href: '/contact' }];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        heading="Contact ITD"
        subheading="Please make contact with us in whichever way works for you."
        variant="compact"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div>
              <ContactForm heading="Send Us a Message" />
            </div>

            {/* Contact details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Call Us</h3>
                <div className="mt-3 space-y-2">
                  <p className="text-gray-600">
                    Freephone:{' '}
                    <a href={PHONE_FREEPHONE_TEL} className="font-medium text-itd-600 hover:text-itd-700">
                      {PHONE_FREEPHONE}
                    </a>
                  </p>
                  <p className="text-gray-600">
                    Direct:{' '}
                    <a href={PHONE_DIRECT_TEL} className="font-medium text-itd-600 hover:text-itd-700">
                      {PHONE_DIRECT}
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                <p className="mt-2">
                  <a href={`mailto:${EMAIL}`} className="text-itd-600 hover:text-itd-700">
                    {EMAIL}
                  </a>
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">Postal Address</h3>
                <address className="mt-2 not-italic text-gray-600">
                  <p>{POSTAL_ADDRESS.line1}</p>
                  <p>{POSTAL_ADDRESS.line2}</p>
                  <p>{POSTAL_ADDRESS.city}, {POSTAL_ADDRESS.region}</p>
                  <p>{POSTAL_ADDRESS.postalCode}</p>
                  <p>{POSTAL_ADDRESS.country}</p>
                </address>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">Registered Address</h3>
                <address className="mt-2 not-italic text-gray-600">
                  <p>{REGISTERED_ADDRESS.line1}</p>
                  <p>{REGISTERED_ADDRESS.line2}</p>
                  <p>{REGISTERED_ADDRESS.city}</p>
                  <p>{REGISTERED_ADDRESS.postalCode}</p>
                </address>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
