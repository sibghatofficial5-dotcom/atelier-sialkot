import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { GalleryItem } from '@/src/data/gallery';
import { EditorialImage } from '@/src/components/EditorialImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activeItem.title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171717]/95"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl flex flex-col gap-4"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between text-[#F7F6F2]">
              <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase">
                <span className="text-[#A68A64]">{activeItem.category}</span>
                <span aria-hidden="true" className="text-[#F7F6F2]/40">
                  /
                </span>
                <span className="tabular-figures text-[#F7F6F2]/70">
                  {activeIndex + 1} of {items.length}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="w-11 h-11 flex items-center justify-center border border-[#F7F6F2]/20 text-[#F7F6F2] hover:border-[#A68A64] hover:text-[#A68A64] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Frame */}
            <div className="relative bg-[#171717] border border-[#F7F6F2]/10 flex items-center justify-center max-h-[72vh] overflow-hidden">
              <EditorialImage
                src={activeItem.src}
                alt={activeItem.alt}
                loading="eager"
                className="w-full max-h-[72vh]"
                imgClassName="max-h-[72vh] w-full object-contain bg-[#171717]"
                fallbackLabel={activeItem.title}
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#171717]/80 border border-[#F7F6F2]/20 text-[#F7F6F2] hover:border-[#A68A64] hover:text-[#A68A64] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#171717]/80 border border-[#F7F6F2]/20 text-[#F7F6F2] hover:border-[#A68A64] hover:text-[#A68A64] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[#F7F6F2]">
              <h3 className="font-editorial text-2xl font-medium">{activeItem.title}</h3>
              <p className="text-sm text-[#F7F6F2]/70">{activeItem.caption}</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
