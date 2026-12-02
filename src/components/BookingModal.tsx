import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useBooking } from '@/src/context/BookingContext';
import { WhatsAppBookingForm } from '@/src/components/WhatsAppBookingForm';

export function BookingModal() {
  const { isOpen, selectedService, closeBooking } = useBooking();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeBooking]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={closeBooking}
            className="fixed inset-0 bg-[#171717]/75"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-[#F7F6F2] text-[#222222] border border-[#171717]/15 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-[#171717]/10">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#A68A64] font-medium">
                  WhatsApp Appointment Request
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717] mt-1"
                >
                  Request a Chair
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close booking modal"
                className="w-10 h-10 flex items-center justify-center text-[#555555] hover:text-[#171717] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <WhatsAppBookingForm
                initialService={selectedService}
                onCancel={closeBooking}
                showCancel
                idPrefix="modal-booking"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
