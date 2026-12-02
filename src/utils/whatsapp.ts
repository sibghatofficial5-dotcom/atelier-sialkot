import { businessConfig } from '@/src/config/business.js';

export interface BookingMessageParams {
  customerName: string;
  serviceName: string;
  preferredDate?: string;
  preferredTime?: string;
}

export interface ContactMessageParams {
  customerName: string;
  phoneNumber: string;
  serviceName: string;
  message: string;
}

export function sanitizeWhatsAppNumber(rawNumber: string | undefined | null): string {
  if (!rawNumber) return '';
  return rawNumber.replace(/[^\d]/g, '');
}

export function isWhatsAppConfigured(rawNumber: string = businessConfig.whatsappNumber): boolean {
  const digits = sanitizeWhatsAppNumber(rawNumber);
  return digits.length >= 10 && digits.length <= 15;
}

export function buildBookingMessage({
  customerName,
  serviceName,
  preferredDate,
  preferredTime,
}: BookingMessageParams): string {
  const cleanName = customerName.trim() || '[Your Name]';
  const cleanService = serviceName.trim() || 'General Grooming Consultation';
  const cleanDate = preferredDate?.trim() || '[Preferred Date]';
  const cleanTime = preferredTime?.trim() || '[Preferred Time]';

  return [
    'Hello! I would like to book an appointment.',
    '',
    `Name: ${cleanName}`,
    `Service: ${cleanService}`,
    `Preferred Date: ${cleanDate}`,
    `Preferred Time: ${cleanTime}`,
    '',
    'Please let me know about availability.',
  ].join('\n');
}

export function buildContactInquiryMessage({
  customerName,
  phoneNumber,
  serviceName,
  message,
}: ContactMessageParams): string {
  return [
    'Hello! I have an inquiry regarding grooming services.',
    '',
    `Name: ${customerName.trim()}`,
    `Phone: ${phoneNumber.trim()}`,
    `Service Interested In: ${serviceName.trim() || 'General Inquiry'}`,
    `Message: ${message.trim()}`,
    '',
    'Please let me know when convenient.',
  ].join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  rawNumber: string = businessConfig.whatsappNumber
): string | null {
  if (!isWhatsAppConfigured(rawNumber)) {
    return null;
  }
  const digits = sanitizeWhatsAppNumber(rawNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
