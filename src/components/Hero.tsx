import { ArrowDownRight } from 'lucide-react';
import { DISCIPLINE_RIBBON, PORTFOLIO_PROFILE } from '../data/portfolio';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  return (
    <section className="w-full border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-light-primary shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-light-primary">
                {PORTFOLIO_PROFILE.kicker}
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] lg:leading-[1.09] tracking-[-0.025em] font-bold text-light-on-surface text-balance">
              {PORTFOLIO_PROFILE.headline}
            </h1>

            <p className="font-body text-base md:text-[18px] md:leading-[1.6] text-light-on-surface-variant max-w-prose text-pretty">
              {PORTFOLIO_PROFILE.bio}
            </p>
          </div>

          <div className="flex flex-col gap-8 pt-2">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#selected-work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#curriculum-vitae"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-light-outline bg-transparent text-light-on-surface text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150 hover:bg-light-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                View Curriculum Vitae
              </a>
            </div>

            <div className="pt-6 border-t border-light-outline-variant flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.1em] text-light-on-surface-variant">
              <span className="font-semibold text-light-on-surface">{PORTFOLIO_PROFILE.locationLine}</span>
              {DISCIPLINE_RIBBON.map((item) => (
                <span key={item} className="inline-flex items-center gap-4">
                  <span aria-hidden="true" className="text-light-outline">
                    ·
                  </span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          <figure className="w-full flex flex-col justify-between rounded-sm border border-light-outline-variant bg-light-surface-container-lowest p-4">
            <div className="aspect-[4/5] w-full overflow-hidden bg-light-surface-container-low">
              <EditorialImage
                src={PORTFOLIO_PROFILE.heroImage}
                alt={PORTFOLIO_PROFILE.heroImageAlt}
                fallbackLabel="Luxury Storytelling & Strategy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="pt-4 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-light-on-surface-variant uppercase tracking-[0.08em]">
                {PORTFOLIO_PROFILE.heroCaptionLeft}
              </span>
              <span className="text-xs font-medium text-light-primary uppercase tracking-[0.08em] tabular-nums">
                {PORTFOLIO_PROFILE.heroCaptionRight}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
