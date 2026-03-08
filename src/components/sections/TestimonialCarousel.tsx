'use client';

import { useState } from 'react';
import { StarRating } from '@/components/ui/StarRating';
import type { Review } from '@/lib/types';

interface TestimonialCarouselProps {
  heading?: string;
  reviews: Review[];
}

export function TestimonialCarousel({ heading = 'What Our Clients Say', reviews }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;
  const maxIndex = Math.max(0, reviews.length - visibleCount);

  function next() {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  }

  function prev() {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }

  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{heading}</h2>
            <p className="mt-2 text-gray-600">
              See what participants say about ITD training
            </p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="rounded-full border border-gray-300 p-2 text-gray-600 hover:bg-white hover:border-itd-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous reviews"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={currentIndex >= maxIndex}
              className="rounded-full border border-gray-300 p-2 text-gray-600 hover:bg-white hover:border-itd-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next reviews"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-300"
            style={{ transform: `translateX(-${currentIndex * (100 / visibleCount)}%)` }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="w-full flex-shrink-0 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="h-full rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                  <StarRating rating={review.rating} />
                  <p className="mt-4 text-sm text-gray-700 leading-relaxed line-clamp-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-gray-100 pt-4">
                    <p className="text-sm font-semibold text-gray-900">{review.author}</p>
                    {review.company && (
                      <p className="text-xs text-gray-500">{review.company}</p>
                    )}
                    {review.course && (
                      <p className="mt-1 text-xs text-itd-600">{review.course}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
