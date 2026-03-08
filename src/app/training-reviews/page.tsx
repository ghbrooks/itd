import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { StarRating } from '@/components/ui/StarRating';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BreadcrumbJsonLd, AggregateRatingJsonLd } from '@/components/seo/JsonLd';
import { reviews } from '@/content/reviews/reviews';

export const metadata: Metadata = {
  title: 'Training Reviews',
  description:
    'Read reviews from ITD training participants. Excellent feedback from clients worldwide across all our soft skills training programmes.',
  openGraph: {
    title: 'Training Reviews | ITD',
    description: 'Excellent participant reviews from ITD training programmes worldwide.',
  },
};

const breadcrumbs = [{ name: 'Training Reviews', href: '/training-reviews' }];

export default function TrainingReviewsPage() {
  const averageRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <AggregateRatingJsonLd ratingValue={averageRating} reviewCount={reviews.length} />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        heading="Training Reviews"
        subheading="Our results are excellent and speak for themselves. See what participants say about ITD training."
        variant="compact"
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          {/* Summary */}
          <div className="mb-12 rounded-xl bg-itd-50 p-6 text-center">
            <p className="text-4xl font-bold text-itd-600">{averageRating.toFixed(1)}/5</p>
            <div className="mt-2 flex justify-center">
              <StarRating rating={Math.round(averageRating)} size="lg" />
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Based on {reviews.length} participant reviews
            </p>
          </div>

          {/* Reviews */}
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{review.author}</p>
                    {review.company && (
                      <p className="text-sm text-gray-500">{review.company}</p>
                    )}
                  </div>
                  <StarRating rating={review.rating} size="sm" />
                </div>
                {review.course && (
                  <p className="mt-2 text-xs font-medium text-itd-600">{review.course}</p>
                )}
                <p className="mt-3 text-gray-600 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
