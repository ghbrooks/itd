import { Hero } from '@/components/sections/Hero';
import { ServiceGrid } from '@/components/sections/ServiceGrid';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';
import { ClientLogoBar } from '@/components/sections/ClientLogoBar';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { homeContent } from '@/content/pages/home';
import { reviews } from '@/content/reviews/reviews';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero
        heading={homeContent.hero.heading}
        subheading={homeContent.hero.subheading}
        ctaText={homeContent.hero.ctaText}
        ctaHref={homeContent.hero.ctaHref}
        secondaryCtaText={homeContent.hero.secondaryCtaText}
        secondaryCtaHref={homeContent.hero.secondaryCtaHref}
      />

      {/* Stats */}
      <section className="border-b border-gray-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {homeContent.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-itd-600 sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <ServiceGrid
        heading="Solving Your Challenges with Training"
        subheading="We cover a wide range of soft skills training subjects, all tailored to your specific needs."
        services={homeContent.services}
      />

      {/* Value props */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Why Choose ITD?
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {homeContent.valueProps.map((prop) => (
              <div key={prop.heading} className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">{prop.heading}</h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{prop.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client logos */}
      <ClientLogoBar />

      {/* Testimonials */}
      <TestimonialCarousel reviews={reviews} />

      {/* Enquiry section */}
      <EnquirySection />
    </>
  );
}
