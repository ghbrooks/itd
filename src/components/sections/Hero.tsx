import { Button } from '@/components/ui/Button';

interface HeroProps {
  heading: string;
  subheading?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  variant?: 'primary' | 'compact';
}

export function Hero({
  heading,
  subheading,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  variant = 'primary',
}: HeroProps) {
  if (variant === 'compact') {
    return (
      <section className="bg-gradient-to-r from-itd-900 to-itd-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h1>
          {subheading && (
            <p className="mt-4 max-w-2xl text-lg text-itd-100">{subheading}</p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-gradient-to-br from-itd-950 via-itd-800 to-itd-700 text-white overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
            {heading}
          </h1>
          {subheading && (
            <p className="mt-6 text-lg text-itd-100 sm:text-xl leading-relaxed">
              {subheading}
            </p>
          )}
          {(ctaText || secondaryCtaText) && (
            <div className="mt-10 flex flex-wrap gap-4">
              {ctaText && ctaHref && (
                <Button href={ctaHref} size="lg" className="bg-white text-itd-900 hover:bg-itd-50">
                  {ctaText}
                </Button>
              )}
              {secondaryCtaText && secondaryCtaHref && (
                <Button href={secondaryCtaHref} variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  {secondaryCtaText}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
