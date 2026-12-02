import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Calendar, Check, Clock, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { businessConfig } from '@/src/config/business.js';
import { buildBookingMessage, buildWhatsAppUrl, isWhatsAppConfigured } from '@/src/utils/whatsapp';

export const APPOINTMENT_TIME_SLOTS = [
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
];

interface WhatsAppBookingFormProps {
  initialService?: string;
  onCancel?: () => void;
  showCancel?: boolean;
  idPrefix?: string;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '[Selected Date]';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function WhatsAppBookingForm({
  initialService,
  onCancel,
  showCancel = false,
  idPrefix = 'booking',
}: WhatsAppBookingFormProps) {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const defaultService = initialService || businessConfig.services[0]?.name || 'Classic Haircut';

  const [customerName, setCustomerName] = useState('');
  const [serviceName, setServiceName] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState(APPOINTMENT_TIME_SLOTS[3]); // 2:00 PM
  const [errors, setErrors] = useState<{ name?: string; date?: string; time?: string }>({});
  const [copied, setCopied] = useState(false);

  const configured = isWhatsAppConfigured();

  useEffect(() => {
    if (initialService) {
      setServiceName(initialService);
    }
  }, [initialService]);

  const formattedMessage = useMemo(
    () =>
      buildBookingMessage({
        customerName,
        serviceName,
        preferredDate: formatReadableDate(preferredDate),
        preferredTime: preferredTime || '[Selected Time]',
      }),
    [customerName, serviceName, preferredDate, preferredTime]
  );

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const validateFields = () => {
    const nextErrors: { name?: string; date?: string; time?: string } = {};
    if (customerName.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!preferredDate) {
      nextErrors.date = 'Please select a preferred date.';
    }
    if (!preferredTime) {
      nextErrors.time = 'Please select a preferred time.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be restricted in sandboxed frames
    }
  };

  const handleWhatsAppAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      e.preventDefault();
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
          >
            Customer Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Enter your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/20 text-[#171717] placeholder:text-[#777777]/70 focus:outline-none focus:border-[#171717]"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${idPrefix}-service`}
            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
          >
            Select Service
          </label>
          <select
            id={`${idPrefix}-service`}
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/20 text-[#171717] focus:outline-none focus:border-[#171717]"
          >
            {businessConfig.services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name} — {service.price}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
          >
            <Calendar className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
            <span>Preferred Date *</span>
          </label>
          <input
            id={`${idPrefix}-date`}
            type="date"
            min={todayIso}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/20 text-[#171717] focus:outline-none focus:border-[#171717] tabular-figures"
          />
          {errors.date && (
            <p className="mt-1.5 text-xs text-red-700" role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-time`}
            className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
          >
            <Clock className="w-3.5 h-3.5 text-[#A68A64]" aria-hidden="true" />
            <span>Preferred Time *</span>
          </label>
          <select
            id={`${idPrefix}-time`}
            value={preferredTime}
            onChange={(e) => {
              setPreferredTime(e.target.value);
              if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#171717]/20 text-[#171717] focus:outline-none focus:border-[#171717] tabular-figures"
          >
            {APPOINTMENT_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="mt-1.5 text-xs text-red-700" role="alert">
              {errors.time}
            </p>
          )}
        </div>
      </div>

      {/* Live Generated WhatsApp Message */}
      <div className="bg-white border border-[#171717]/12 p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#777777] font-medium">
            Generated WhatsApp Message
          </span>
          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center gap-1.5 text-xs text-[#555555] hover:text-[#171717] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#A68A64]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="text-xs font-sans whitespace-pre-wrap text-[#222222] leading-relaxed">
          {formattedMessage}
        </pre>
      </div>

      {/* Request Disclaimer */}
      <p className="text-xs text-[#777777] leading-relaxed">
        WhatsApp messages are booking requests, not confirmed appointments. Studio availability will be confirmed directly via WhatsApp.
      </p>

      {/* Setup Guidance when WhatsApp Number is Unconfigured */}
      {!configured && (
        <div className="bg-[#171717] text-[#F7F6F2] p-4 border border-[#A68A64]/40 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#A68A64] shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed space-y-1">
            <p className="font-medium text-[#F7F6F2]">WhatsApp number not configured</p>
            <p className="text-[#F7F6F2]/75">
              Set <code className="text-[#A68A64]">whatsappNumber</code> in{' '}
              <code className="text-[#A68A64]">src/config/business.js</code> (e.g.,{' '}
              <code className="text-[#A68A64]">&quot;923001234567&quot;</code>) to enable live{' '}
              <code className="text-[#A68A64]">wa.me</code> links. You can copy the live formatted message above at any time.
            </p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-1">
        {showCancel && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[#171717]/20 text-[#222222] hover:border-[#171717] transition-colors cursor-pointer"
          >
            Cancel
          </button>
        )}

        {configured && whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppAnchorClick}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#171717] text-[#F7F6F2] hover:bg-[#A68A64] hover:text-[#171717] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Book via WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (validateFields()) {
                handleCopyMessage();
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#171717] text-[#F7F6F2] hover:bg-[#A68A64] hover:text-[#171717] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Message Copied' : 'Copy Booking Message'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
