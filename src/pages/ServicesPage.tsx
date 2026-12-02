import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { businessConfig } from '@/src/config/business.js';
import { useBooking } from '@/src/context/BookingContext';
import { Reveal } from '@/src/components/Reveal';
import { SeoHead } from '@/src/components/SeoHead';
import { WhatsAppBookingForm } from '@/src/components/WhatsAppBookingForm';

type CategoryFilter = 'ALL' | 'HAIRCUTS' | 'BEARD' | 'GROOMING';

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  ALL: 'All Services',
  HAIRCUTS: 'Haircuts',
  BEARD: 'Beard',
  GROOMING: 'Grooming',
};

export function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('ALL');
  const { openBooking } = useBooking();

  const visibleCategories =
    selectedCategory === 'ALL'
      ? businessConfig.serviceCategories
      : businessConfig.serviceCategories.filter((cat) => cat === selectedCategory);

  return (
    <>
      <SeoHead
        title={`Services & Pricing — ${businessConfig.brandName}`}
        description="Explore haircuts, skin fades, beard styling, and complete grooming packages. Customize pricing in business config and request appointments via WhatsApp."
      />

      {/* Page Header */}
      <section className="bg-[#171717] text-[#F7F6F2] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A68A64]">
              Service Menu
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-balance">
              Services &amp; Pricing
            </h1>
            <p className="text-sm sm:text-base text-[#F7F6F2]/75 leading-relaxed">
              Structured grooming sessions covering precision haircuts, beard shaping, and restorative treatments. Select any service below to request a time via WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Menu List */}
      <section className="py-14 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#171717]/15">
            {(['ALL', 'HAIRCUTS', 'BEARD', 'GROOMING'] as CategoryFilter[]).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#171717] text-[#F7F6F2]'
                      : 'bg-transparent text-[#555555] border border-[#171717]/15 hover:border-[#171717] hover:text-[#171717]'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          {/* Categorized Service Lists */}
          <div className="space-y-16">
            {visibleCategories.map((category) => {
              const items = businessConfig.services.filter((s) => s.category === category);

              return (
                <Reveal key={category} className="space-y-6">
                  <div className="flex items-baseline justify-between border-b border-[#171717] pb-3">
                    <h2 className="text-xs font-medium tracking-[0.22em] uppercase text-[#171717]">
                      {category}
                    </h2>
                    <span className="text-xs text-[#777777] tabular-figures">
                      {items.length} {items.length === 1 ? 'Service' : 'Services'}
                    </span>
                  </div>

                  <div className="divide-y divide-[#171717]/12">
                    {items.map((service) => (
                      <div
                        key={service.id}
                        className="py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
                      >
                        <div className="space-y-2 max-w-xl">
                          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-[#171717]">
                              {service.name}
                            </h3>
                            <span className="text-xs text-[#777777] tabular-figures">
                              {service.duration}
                            </span>
                          </div>
                          <p className="text-sm text-[#555555] leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                          <span className="text-base font-medium text-[#171717] tabular-figures">
                            {service.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => openBooking(service.name)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#171717] text-[#F7F6F2] hover:bg-[#A68A64] hover:text-[#171717] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>Book via WhatsApp</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Configuration Notice */}
          <div className="pt-8 border-t border-[#171717]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#777777]">
            <p>
              All service prices and estimated durations are editable from a single file: <code className="text-[#171717]">src/config/business.js</code>.
            </p>
            <p>WhatsApp bookings are appointment requests pending studio confirmation.</p>
          </div>
        </div>
      </section>

      {/* Inline Reusable Booking Request Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#171717]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
              Direct Request
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#171717]">
              Prepare Your Appointment Request
            </h2>
            <p className="text-sm text-[#555555]">
              Select your preferred service, date, and time window below to generate your WhatsApp booking message.
            </p>
          </div>
          <div className="bg-[#F7F6F2] border border-[#171717]/12 p-6 sm:p-8">
            <WhatsAppBookingForm idPrefix="services-inline" />
          </div>
        </div>
      </section>
    </>
  );
}
