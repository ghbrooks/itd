import { ContactForm } from '@/components/ui/ContactForm';
import { PHONE_FREEPHONE, PHONE_FREEPHONE_TEL } from '@/lib/constants';

interface EnquirySectionProps {
  heading?: string;
  subheading?: string;
}

export function EnquirySection({
  heading = 'Start a Conversation',
  subheading = 'Tell us about your training needs and we\'ll send you a tailored proposal.',
}: EnquirySectionProps) {
  return (
    <section className="bg-gradient-to-br from-itd-900 to-itd-700 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* Left */}
          <div className="text-white">
            <h2 className="text-3xl font-bold sm:text-4xl">{heading}</h2>
            <p className="mt-4 text-lg text-itd-100 leading-relaxed">{subheading}</p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <svg className="mt-0.5 h-5 w-5 text-itd-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-itd-100">Tailored training designed for your specific challenges</p>
              </div>
              <div className="flex items-start gap-3">
                <svg className="mt-0.5 h-5 w-5 text-itd-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-itd-100">25+ years of experience in 30+ countries</p>
              </div>
              <div className="flex items-start gap-3">
                <svg className="mt-0.5 h-5 w-5 text-itd-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-itd-100">Competitive fees with flexible pricing options</p>
              </div>
            </div>

            <div className="mt-8 rounded-lg bg-itd-800/50 p-4">
              <p className="text-sm text-itd-200">Prefer to speak directly?</p>
              <a href={PHONE_FREEPHONE_TEL} className="mt-1 block text-lg font-semibold text-white hover:text-itd-200">
                {PHONE_FREEPHONE}
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <div className="rounded-xl bg-white p-6 sm:p-8 shadow-xl">
            <ContactForm heading="Tell Us About Your Challenge" compact />
          </div>
        </div>
      </div>
    </section>
  );
}
