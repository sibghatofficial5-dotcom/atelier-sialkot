import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { businessConfig } from '@/src/config/business.js';
import { GALLERY_CATEGORIES, galleryItems, type GalleryCategory } from '@/src/data/gallery';
import { EditorialImage } from '@/src/components/EditorialImage';
import { GalleryLightbox } from '@/src/components/GalleryLightbox';
import { SeoHead } from '@/src/components/SeoHead';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <SeoHead
        title={`Gallery — ${businessConfig.brandName}`}
        description="Browse haircuts, skin fades, beard styling, and interior atmosphere photography from Atelier Sialkot."
      />

      {/* Page Header */}
      <section className="bg-[#171717] text-[#F7F6F2] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A68A64]">
              Lookbook &amp; Space
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-balance">
              Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#F7F6F2]/75 leading-relaxed">
              Selected studies of classic tailoring, clean skin fades, beard detailing, and the studio interior. Select any photograph to view full frame.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Masonry Gallery */}
      <section className="py-14 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#171717]/15"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#171717] text-[#F7F6F2]'
                      : 'bg-transparent text-[#555555] border border-[#171717]/15 hover:border-[#171717] hover:text-[#171717]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="break-inside-avoid mb-6 bg-white border border-[#171717]/10"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Expand ${item.title}`}
                    className="group relative w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A64]"
                  >
                    <div className={`relative w-full ${item.aspectClass} overflow-hidden bg-[#171717]`}>
                      <EditorialImage
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        fallbackLabel={item.title}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-[#171717]/75 text-[#F7F6F2] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-5 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-editorial text-xl font-medium text-[#171717] group-hover:text-[#A68A64] transition-colors">
                          {item.title}
                        </h2>
                        <span className="text-[11px] uppercase tracking-[0.14em] text-[#777777] shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#555555] leading-relaxed">{item.caption}</p>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </>
  );
}
