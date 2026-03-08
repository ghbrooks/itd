'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { mainNavigation } from '@/lib/navigation';
import { PHONE_FREEPHONE, PHONE_FREEPHONE_TEL } from '@/lib/constants';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30" onClick={onClose} aria-hidden="true" />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">
            <span className="text-lg font-bold text-itd-600">Menu</span>
            <button
              onClick={onClose}
              className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Close menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav items */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1">
              {mainNavigation.map((section) => (
                <li key={section.label}>
                  {section.href && !section.columns ? (
                    <Link
                      href={section.href}
                      className="block rounded-md px-3 py-2.5 text-base font-medium text-gray-700 hover:bg-itd-50 hover:text-itd-600"
                      onClick={onClose}
                    >
                      {section.label}
                    </Link>
                  ) : (
                    <>
                      <button
                        className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-gray-700 hover:bg-itd-50"
                        onClick={() =>
                          setExpandedSection(expandedSection === section.label ? null : section.label)
                        }
                      >
                        {section.label}
                        <svg
                          className={`h-5 w-5 transition-transform ${expandedSection === section.label ? 'rotate-180' : ''}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {expandedSection === section.label && section.columns && (
                        <div className="ml-4 mt-1 space-y-4 border-l-2 border-itd-100 pl-4">
                          {section.columns.map((col, i) => (
                            <div key={i}>
                              {col.heading && (
                                <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-itd-500">
                                  {col.heading}
                                </h4>
                              )}
                              <ul className="space-y-0.5">
                                {col.items.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      className="block rounded px-2 py-1.5 text-sm text-gray-600 hover:text-itd-600"
                                      onClick={onClose}
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-4 py-4">
            <Link
              href="/contact"
              className="mb-3 block rounded-md bg-itd-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-itd-700"
              onClick={onClose}
            >
              Get in Touch
            </Link>
            <a
              href={PHONE_FREEPHONE_TEL}
              className="block text-center text-sm text-gray-500 hover:text-itd-600"
            >
              Call: {PHONE_FREEPHONE}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
