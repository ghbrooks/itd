'use client';

import { useState } from 'react';
import Link from 'next/link';
import { mainNavigation } from '@/lib/navigation';
import { PHONE_FREEPHONE, PHONE_FREEPHONE_TEL } from '@/lib/constants';
import { MobileNav } from './MobileNav';

export function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar */}
      <div className="border-b border-gray-100 bg-itd-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-end px-4 py-1.5 text-sm">
          <a href={PHONE_FREEPHONE_TEL} className="hover:text-itd-200 transition-colors">
            Call: {PHONE_FREEPHONE}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className="mx-auto max-w-7xl px-4" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-itd-600">ITD</span>
            <span className="hidden text-sm text-gray-500 sm:block">
              International Training & Development
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {mainNavigation.map((section) => (
              <div
                key={section.label}
                className="relative"
                onMouseEnter={() => section.columns && setOpenMenu(section.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {section.href && !section.columns ? (
                  <Link
                    href={section.href}
                    className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-itd-50 hover:text-itd-600"
                  >
                    {section.label}
                  </Link>
                ) : (
                  <button
                    className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-itd-50 hover:text-itd-600"
                    aria-expanded={openMenu === section.label}
                  >
                    {section.label}
                    <svg
                      className={`h-4 w-4 transition-transform ${openMenu === section.label ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}

                {/* Mega menu dropdown */}
                {section.columns && openMenu === section.label && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-2">
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-xl">
                      <div className="flex gap-8">
                        {section.columns.map((col, i) => (
                          <div key={i} className="min-w-[200px]">
                            {col.heading && (
                              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-itd-600">
                                {col.heading}
                              </h3>
                            )}
                            <ul className="space-y-1">
                              {col.items.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    className="block rounded px-2 py-1.5 text-sm text-gray-600 transition-colors hover:bg-itd-50 hover:text-itd-600"
                                    onClick={() => setOpenMenu(null)}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-md bg-itd-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-itd-700 sm:block"
            >
              Get in Touch
            </Link>
            <button
              className="rounded-md p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
