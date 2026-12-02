import { ArrowRight } from 'lucide-react';
import { businessConfig } from '@/src/config/business.js';
import { useBooking } from '@/src/context/BookingContext';
import { BEARD_IMAGE, HERO_IMAGE, LOUNGE_IMAGE } from '@/src/data/gallery';
import { EditorialImage } from '@/src/components/EditorialImage';
import { Reveal } from '@/src/components/Reveal';
import { SeoHead } from '@/src/components/SeoHead';

export function AboutPage() {
  const { openBooking } = useBooking();

  return (
    <>
      <SeoHead
        title={`About Us — ${businessConfig.brandName}`}
        description="Discover the brand philosophy, calm grooming approach, and minimalist barbershop atmosphere behind Atelier Sialkot."
      />

      {/* Page Header */}
      <section className="bg-[#171717] text-[#F7F6F2] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A68A64]">
              Studio Profile
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-balance">
              Restraint, Precision &amp; Quiet Craft.
            </h1>
            <p className="text-base text-[#F7F6F2]/75 max-w-2xl leading-relaxed">
              An editorial grooming studio concept built for men in Sialkot who value unhurried service, clean spatial design, and tailored results.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-5 space-y-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                01. Brand Philosophy
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#171717] text-balance">
                Grooming Without the Noise
              </h2>
              <p className="text-sm sm:text-base text-[#222222]/85 leading-relaxed">
                Many modern barbershops compete on visual clutter and loud distraction. Our philosophy is intentionally quiet: stripped-back surfaces, natural light, and uninterrupted focus on the client in the chair.
              </p>
              <p className="text-sm sm:text-base text-[#222222]/85 leading-relaxed">
                A good haircut should not rely on heavy styling products to look balanced for a single afternoon—it should grow out cleanly and remain practical for daily routines.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <EditorialImage
                src={HERO_IMAGE}
                alt="Minimalist barbershop floor with dark matte walls, bronze-framed mirror, and leather chair"
                className="w-full h-full min-h-[320px] lg:min-h-[440px]"
                imgClassName="w-full h-full object-cover"
                fallbackLabel="Atelier Architecture"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Grooming Approach & The Experience */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#171717]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <EditorialImage
                src={BEARD_IMAGE}
                alt="Straight-razor beard shaping and warm towel preparation in muted bronze lighting"
                className="w-full h-full min-h-[340px] lg:min-h-[460px]"
                imgClassName="w-full h-full object-cover"
                fallbackLabel="Grooming Approach"
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                  02. Grooming Approach
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#171717]">
                  Consultative &amp; Deliberate
                </h2>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  Each session begins with a straightforward conversation about length, texture, maintenance effort, and facial proportion. Scissor structure, taper graduation, and razor detailing are adapted to the individual rather than copied from a generic chart.
                </p>
              </div>

              <div className="pt-8 border-t border-[#171717]/10 space-y-4">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                  03. The Experience
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#171717]">
                  Designed for Comfort
                </h2>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                  From arrival in the lounge to the final rinse and finish, pacing stays unhurried. Clean tools, fresh linen, and calm lighting turn a routine appointment into a grounded pause in your week.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Interior / Atmosphere + Editable Studio Note */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch pt-6 border-t border-[#171717]/10">
            <Reveal className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#A68A64]">
                04. Studio Story (Editable)
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#171717]">
                Sialkot Studio Identity
              </h2>
              <p className="text-sm sm:text-base text-[#222222]/85 leading-relaxed bg-[#F7F6F2] p-6 border border-[#171717]/10">
                {businessConfig.about.customStoryPlaceholder}
              </p>
              <p className="text-xs text-[#777777]">
                No fabricated team credentials, awards, or client statistics are included in this template.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <EditorialImage
                src={LOUNGE_IMAGE}
                alt="Barbershop waiting lounge with plaster walls, dark oak shelving, and apothecary glass bottles"
                className="w-full h-full min-h-[320px] lg:min-h-[400px]"
                imgClassName="w-full h-full object-cover"
                fallbackLabel="Studio Atmosphere"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="py-20 bg-[#171717] text-[#F7F6F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-6">
          <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-balance">
            Arrange Your Visit
          </h2>
          <p className="text-sm sm:text-base text-[#F7F6F2]/75 max-w-lg mx-auto leading-relaxed">
            Send your preferred service and time window directly via WhatsApp to check studio availability.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase bg-[#A68A64] text-[#171717] hover:bg-[#F7F6F2] transition-colors cursor-pointer"
            >
              <span>Request Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
