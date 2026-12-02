import { MessageCircle } from 'lucide-react';
import { useBooking } from '@/src/context/BookingContext';

export function WhatsAppFloat() {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking()}
      aria-label="Book appointment via WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#171717] text-[#F7F6F2] border border-[#A68A64]/60 shadow-lg hover:bg-[#A68A64] hover:text-[#171717] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68A64]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
      <span className="text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap">
        Book WhatsApp
      </span>
    </button>
  );
}
