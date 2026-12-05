import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  STUDIO_SERVICES,
  type ServiceCategory,
  type StudioService,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'makeup', label: 'Makeup Artistry' },
  { id: 'hair', label: 'Hair & Cuts' },
  { id: 'skin', label: 'Skin & Salon' },
];

export function ServicesSection({
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [previewService, setPreviewService] = useState<StudioService>(STUDIO_SERVICES[0]);

  const visibleServices =
    activeCategory === 'all'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((service) => service.category === activeCategory);

  const handleCategoryChange = (cat: ServiceCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === 'all' ? STUDIO_SERVICES : STUDIO_SERVICES.filter((s) => s.category === cat);
    if (nextList.length > 0 && !nextList.some((s) => s.id === previewService.id)) {
      setPreviewService(nextList[0]);
    }
  };

  return (
    <section id="services" className="py-16 lg:py-24 border-b border-[#1A1614]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <p className="text-xs sm:text-sm text-[#6D283B] font-medium mb-2">
              Curated Studio Menu
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1A1614] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Services delivered with patience and precision.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EEE9] rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D283B] ${
                    isActive
                      ? 'bg-white text-[#1A1614] shadow-xs'
                      : 'text-[#5C534E] hover:text-[#1A1614]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-[#1A1614]/10 border-t border-b border-[#1A1614]/10">
            {visibleServices.map((service) => {
              const isSelected = selectedServiceId === service.id;
              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setPreviewService(service)}
                  className="py-6 sm:py-7 transition-colors duration-150"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-xl">
                      <div className="flex items-center gap-2 text-xs text-[#5C534E] tabular-nums">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.duration}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#1A1614] leading-snug">
                        <span className="tabular-nums text-[#6D283B] mr-2.5">{service.number}.</span>
                        {service.name}
                      </h3>

                      <p className="text-sm sm:text-base text-[#5C534E] leading-relaxed">
                        {service.summary}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C534E]">
                        {service.highlights.map((highlight, idx) => (
                          <span key={highlight} className="inline-flex items-center gap-3">
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <span>{highlight}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewService(service);
                          onSelectService(service.id);
                        }}
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D283B] ${
                          isSelected
                            ? 'bg-[#6D283B] text-white'
                            : 'bg-[#F2EEE9] text-[#1A1614] hover:bg-[#1A1614] hover:text-white'
                        }`}
                      >
                        <span>{isSelected ? 'Selected for Booking' : 'Select Service'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#F2EEE9] rounded-xl p-4 sm:p-5 border border-[#1A1614]/8">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EAE3DB] mb-4">
                <StudioImage
                  src={previewService.image}
                  alt={previewService.imageAlt}
                  fallbackTitle={previewService.name}
                  className="w-full h-full object-cover transition-transform duration-300"
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-xs text-[#5C534E] mb-1.5 tabular-nums">
                <span>
                  {previewService.number}. {previewService.categoryLabel}
                </span>
                <span>{previewService.duration}</span>
              </div>

              <h4 className="font-display text-2xl font-semibold text-[#1A1614]">
                {previewService.name}
              </h4>

              <p className="text-sm text-[#5C534E] leading-relaxed mt-2 mb-5">
                Every appointment begins with a brief personal consultation so the shade, cut, or
                treatment fits your comfort and occasion.
              </p>

              <button
                type="button"
                onClick={() => onSelectService(previewService.id)}
                className="w-full py-3 px-5 min-h-[44px] text-sm font-medium text-white bg-[#6D283B] hover:bg-[#561D2D] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D283B]"
              >
                Book {previewService.name}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
