import { Phone, ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section id="top" className="pt-8 sm:pt-12 lg:pt-14 pb-12 lg:pb-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5C534E] mb-5">
                <span className="font-devanagari text-[#6D283B] font-medium">
                  {STUDIO_INFO.hindiName}
                </span>
                <span aria-hidden="true">·</span>
                <span>Jaipuria Sunrise Greens, Ghaziabad</span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_INFO.hoursSummary}</span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-[#1A1614] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.4rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Unhurried makeup artistry and calm salon care.
              </h1>

              <p className="text-base sm:text-lg text-[#5C534E] leading-relaxed max-w-xl mb-8">
                Welcome to {STUDIO_INFO.name} in Shahpur Bamheta—a neighbourhood health and beauty
                studio known for attentive makeup looks, precision haircuts, and deeply relaxing
                skin treatments in a warm, welcoming space.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#6D283B] hover:bg-[#561D2D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D283B]"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#1A1614] border border-[#1A1614]/15 hover:border-[#1A1614]/35 hover:bg-[#F2EEE9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D283B]"
                >
                  <Phone className="w-4 h-4 text-[#6D283B]" aria-hidden="true" />
                  <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#1A1614]/10">
              <p className="text-sm text-[#5C534E] leading-relaxed">
                “The staff is super friendly, and the owner makes you feel completely at home.”
              </p>
              <p className="text-xs text-[#5C534E]/80 mt-1.5">
                Malni Srivastav · Verified Google Review
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[420px] sm:h-[520px] lg:h-full lg:min-h-[540px] rounded-xl overflow-hidden bg-[#F2EEE9]">
              <StudioImage
                src={STUDIO_IMAGES.hero}
                alt="Editorial beauty portrait showcasing luminous soft-glam makeup at Dazzle Beauty Studio"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 border-y border-[#1A1614]/10 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1A1614]/10">
          <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1A1614] tabular-nums">
              5.0 / 5.0
            </div>
            <div className="text-xs sm:text-sm text-[#5C534E] mt-1 tabular-nums">
              46 verified Google reviews
            </div>
          </div>

          <div className="py-5 pl-4 sm:px-6">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1A1614] tabular-nums">
              Until 8:00 PM
            </div>
            <div className="text-xs sm:text-sm text-[#5C534E] mt-1">
              Open daily for salon &amp; makeup
            </div>
          </div>

          <div className="py-5 pr-4 sm:px-6">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1A1614]">
              Shahpur Bamheta
            </div>
            <div className="text-xs sm:text-sm text-[#5C534E] mt-1">
              Jaipuria Sunrise Greens, 201002
            </div>
          </div>

          <div className="py-5 pl-4 sm:px-6 lg:last:pr-0">
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#1A1614] tabular-nums">
              {STUDIO_INFO.phoneDisplay}
            </div>
            <div className="text-xs sm:text-sm text-[#5C534E] mt-1">
              Direct appointment &amp; inquiry line
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
