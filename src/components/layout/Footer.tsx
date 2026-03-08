import Link from 'next/link';
import { footerNavigation } from '@/lib/navigation';
import {
  COMPANY_NAME,
  PHONE_FREEPHONE,
  PHONE_FREEPHONE_TEL,
  EMAIL,
  POSTAL_ADDRESS,
} from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-itd-950 text-white">
      {/* CTA band */}
      <div className="border-b border-itd-800 bg-itd-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
          <div>
            <h3 className="text-lg font-semibold">Ready to discuss your training needs?</h3>
            <p className="mt-1 text-sm text-itd-200">
              Call us on{' '}
              <a href={PHONE_FREEPHONE_TEL} className="underline hover:text-white">
                {PHONE_FREEPHONE}
              </a>{' '}
              or get in touch online
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-md bg-white px-6 py-2.5 text-sm font-semibold text-itd-900 transition-colors hover:bg-itd-50"
          >
            Contact ITD
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-itd-300">
              {footerNavigation.company.heading}
            </h4>
            <ul className="space-y-2">
              {footerNavigation.company.items.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith('http') ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-itd-200 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-itd-200 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 text-sm text-itd-300">
              <p>{POSTAL_ADDRESS.line1}</p>
              <p>{POSTAL_ADDRESS.line2}</p>
              <p>
                {POSTAL_ADDRESS.city}, {POSTAL_ADDRESS.region}
              </p>
              <p>{POSTAL_ADDRESS.postalCode}</p>
            </div>
            <p className="mt-3 text-sm text-itd-300">
              <a href={`mailto:${EMAIL}`} className="hover:text-white">
                {EMAIL}
              </a>
            </p>
          </div>

          {/* Training */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-itd-300">
              {footerNavigation.training.heading}
            </h4>
            <ul className="space-y-2">
              {footerNavigation.training.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-itd-200 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-itd-300">
              {footerNavigation.about.heading}
            </h4>
            <ul className="space-y-2">
              {footerNavigation.about.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-itd-200 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-itd-300">
              {footerNavigation.legal.heading}
            </h4>
            <ul className="space-y-2">
              {footerNavigation.legal.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-itd-200 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-itd-800">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <p className="text-center text-xs text-itd-400">
            &copy; {currentYear} {COMPANY_NAME}. All rights reserved. Est. 2002.
          </p>
        </div>
      </div>
    </footer>
  );
}
