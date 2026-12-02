import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { businessConfig } from '@/src/config/business.js';
import { useBooking } from '@/src/context/BookingContext';
import { galleryItems, HERO_IMAGE, LOUNGE_IMAGE } from '@/src/data/gallery';
import { EditorialImage } from '@/src/components/EditorialImage';
import { GalleryLightbox } from '@/src/components/GalleryLightbox';
import { Reveal } from '@/src/components/Reveal';
import { SeoHead } from '@/src/components/SeoHead';

const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Attention to Detail',
    description:
      'Every section, taper, and hairline is checked for balance under natural light before you leave the chair.',
  },
  {
    index: '02',
    title: 'Personalized Grooming',
    description:
      'Consultations begin by assessing hair texture, crown growth, and facial proportions rather than rushing into a preset cut.',
  },
  {
    index: '03',
    title: 'Comfortable Environment',
    description:
      'A calm, uncluttered interior designed to feel measured and restorative instead of loud or hurried.',
  },
  {
    index: '04',
    title: 'Professional Service',
    description:
      'Sanitized tools, consistent chair etiquette, and clear communication from appointment request to finish.',
  },
];

export function HomePage() {
  const { openBooking } = useBooking();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredServices = businessConfig.services.filter((s) => s.featuredOnHome);

  return (
    <>
      <SeoHead
        title={`${businessConfig.brandName} — The Art of Men's Grooming | Sialkot`}
        description="Minimalist men's barbershop in Sialkot, Pakistan. Precision haircuts, skin fades, beard styling, and WhatsApp appointment requests."
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#171717] text-[#F7F6F2] min-h-[84vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={HERO_IMAGE}
            alt="Minimalist luxury men's barbershop interior in warm charcoal and muted bronze"
            loading="eager"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            fallbackLabel={businessConfig.brandName}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#171717]/95 via-[#171717]/60 to-[#171717]/30"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#A68A64]">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sialkot, Pakistan</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[4rem] leading-[1.04] tracking-tight font-medium text-[#F7F6F2] text-balance">
              THE ART OF MEN&apos;S GROOMING.
            </h1>

            <p className="text-base sm:text-lg text-[#F7F6F2]/80 max-w-xl leading-relaxed">
              Precision cuts. Timeless style. A better grooming experience.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase bg-[#A68A64] text-[#171717] hover:bg-[#F7F6F2] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Book Your Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/services"
                className="inline-flex items-center justify-center px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase border border-[#F7F6F2]/35 text-[#F7F6F2] hover:border-[#F7F6F2] hover:bg-[#F7F6F2]/10 transition-colors duration-200 whitespace-nowrap"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION */}
      <section className="py-20 lg:py-28 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                  Philosophy
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.1] font-medium text-[#171717] text-balance">
                  MORE THAN JUST A HAIRCUT.
                </h2>
                <div className="space-y-4 text-base text-[#222222]/85 leading-relaxed max-w-xl">
                  <p>
                    Thoughtful grooming begins with careful observation. Every client carries distinct hair density, natural growth patterns, and facial geometry that deserve deliberate attention rather than rushed, one-size-fits-all clipper work.
                  </p>
                  <p>
                    Our studio approach balances classic barbering discipline with clean contemporary silhouettes—creating haircuts and beard styles that settle naturally and hold their shape between visits.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#171717]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs tracking-[0.14em] uppercase text-[#777777]">
                  Consultation · Craft · Atmosphere
                </span>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171717] hover:text-[#A68A64] transition-colors"
                >
                  <span>Read About Our Approach</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <EditorialImage
                src={LOUNGE_IMAGE}
                alt="Minimalist grooming atelier lounge with travertine stone shelf, amber bottles, horn combs, and linen towels"
                className="w-full h-full min-h-[340px] lg:min-h-[460px]"
                imgClassName="w-full h-full object-cover"
                fallbackLabel="Quiet Lounge & Preparation"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PREVIEW */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#171717]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                Curated Menu
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171717] text-balance">
                Signature Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171717] hover:text-[#A68A64] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Full Services &amp; Pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#171717]/10 border border-[#171717]/10">
            {featuredServices.map((service, index) => (
              <Reveal
                key={service.id}
                delay={index * 0.04}
                className="bg-[#F7F6F2] p-7 sm:p-8 flex flex-col justify-between gap-8"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#777777] tracking-wide">
                    <span>{service.category}</span>
                    <span className="tabular-figures">{service.duration}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-[#171717]">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#171717]/10 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#171717] tabular-figures">
                    {service.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => openBooking(service.name)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#171717] hover:text-[#A68A64] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 lg:py-28 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
              Standards
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171717] text-balance">
              Built Around Discipline &amp; Calm
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {WHY_CHOOSE_US.map((item, index) => (
              <Reveal
                key={item.index}
                delay={index * 0.05}
                className="pt-6 border-t border-[#171717]/15 space-y-3"
              >
                <span className="text-xs font-medium tracking-[0.16em] text-[#A68A64] tabular-figures block">
                  {item.index}
                </span>
                <h3 className="font-editorial text-2xl font-medium text-[#171717]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#171717]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                Visual Portfolio
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171717] text-balance">
                Craft, Fades &amp; Interior
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#171717] hover:text-[#A68A64] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {galleryItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04} className={item.layoutSpan}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A68A64]"
                >
                  <div className={`relative w-full ${item.aspectClass} overflow-hidden bg-[#171717]`}>
                    <EditorialImage
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackLabel={item.title}
                    />
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-xl font-medium text-[#171717] group-hover:text-[#A68A64] transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-xs tracking-[0.12em] uppercase text-[#777777] shrink-0">
                      {item.category}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOOKING CTA */}
      <section className="py-20 lg:py-28 bg-[#171717] text-[#F7F6F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-6">
          <Reveal className="space-y-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A68A64]">
              Appointments
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F7F6F2] text-balance">
              READY FOR YOUR NEXT LOOK?
            </h2>
            <p className="text-base sm:text-lg text-[#F7F6F2]/75 max-w-xl mx-auto leading-relaxed">
              Get in touch and arrange your next grooming appointment.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase bg-[#A68A64] text-[#171717] hover:bg-[#F7F6F2] transition-colors duration-200 cursor-pointer"
              >
                <span>BOOK VIA WHATSAPP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <GalleryLightbox
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </>
  );
}
