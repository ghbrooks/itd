'use client';

import { useState } from 'react';
import type { ContactFormData } from '@/lib/types';

interface ContactFormProps {
  heading?: string;
  compact?: boolean;
}

export function ContactForm({ heading = 'Get in Touch', compact = false }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  function validate(): boolean {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    console.log('Form submission:', formData);
    setSubmitted(true);
  }

  function handleChange(field: keyof ContactFormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg bg-itd-50 p-8 text-center">
        <svg className="mx-auto h-12 w-12 text-itd-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <h3 className="mt-4 text-lg font-semibold text-gray-900">Thank You!</h3>
        <p className="mt-2 text-sm text-gray-600">
          We&apos;ve received your message and will get back to you shortly.
        </p>
      </div>
    );
  }

  const inputClasses = 'w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-itd-500 focus:ring-1 focus:ring-itd-500 focus:outline-none';
  const labelClasses = 'block text-sm font-medium text-gray-700 mb-1';

  return (
    <div>
      {heading && <h3 className="mb-6 text-xl font-semibold text-gray-900">{heading}</h3>}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className={compact ? 'grid gap-4 sm:grid-cols-2' : 'space-y-4'}>
          <div>
            <label htmlFor="contact-name" className={labelClasses}>
              Name *
            </label>
            <input
              id="contact-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={inputClasses}
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClasses}>
              Email *
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={inputClasses}
              placeholder="you@company.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          {!compact && (
            <>
              <div>
                <label htmlFor="contact-phone" className={labelClasses}>
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className={inputClasses}
                  placeholder="+44 ..."
                />
              </div>

              <div>
                <label htmlFor="contact-company" className={labelClasses}>
                  Company
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className={inputClasses}
                  placeholder="Your organisation"
                />
              </div>
            </>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClasses}>
            {compact ? 'Tell us about your challenge *' : 'Message *'}
          </label>
          <textarea
            id="contact-message"
            rows={compact ? 3 : 5}
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            className={inputClasses}
            placeholder={compact ? 'Briefly describe your training needs...' : 'How can we help you?'}
          />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-itd-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-itd-700 sm:w-auto"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
