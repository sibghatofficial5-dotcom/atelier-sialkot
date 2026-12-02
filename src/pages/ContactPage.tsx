import { useState } from 'react';
import { AlertCircle, Check, Clock, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { businessConfig } from '@/src/config/business.js';
import { useBooking } from '@/src/context/BookingContext';
import {
  buildContactInquiryMessage,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
} from '@/src/utils/whatsapp';
import { Reveal } from '@/src/components/Reveal';
import { SeoHead } from '@/src/components/SeoHead';

interface FormValues {
  name: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactPage() {
  const { openBooking } = useBooking();
  const configured = isWhatsAppConfigured();

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    service: businessConfig.services[0]?.name || 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const phoneDigits = values.phone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedMessage(null);
      return;
    }

    const formatted = buildContactInquiryMessage({
      customerName: values.name,
      phoneNumber: values.phone,
      serviceName: values.service,
      message: values.message,
    });
    setSubmittedMessage(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const inquiryWhatsAppUrl = submittedMessage ? buildWhatsAppUrl(submittedMessage) : null;

  return (
    <>
      <SeoHead
        title={`Contact & Location — ${businessConfig.brandName}`}
        description="View studio address placeholders, opening hours, map setup, and send grooming inquiries via WhatsApp in Sialkot, Pakistan."
      />

      {/* Page Header */}
      <section className="bg-[#171717] text-[#F7F6F2] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A68A64]">
              Sialkot, Pakistan
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-balance">
              Contact &amp; Location
            </h1>
            <p className="text-sm sm:text-base text-[#F7F6F2]/75 leading-relaxed">
              Reach out to check appointment availability or send a general inquiry. All studio coordinates and contact fields below are centralized in <code className="text-[#A68A64]">src/config/business.js</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Studio Placeholders & Map */}
            <Reveal className="lg:col-span-5 space-y-10">
              {/* Address & Direct Contact */}
              <div className="space-y-6">
                <h2 className="font-editorial text-3xl font-medium text-[#171717]">
                  Studio Information
                </h2>

                <div className="space-y-5 text-sm text-[#222222] border-t border-[#171717]/15 pt-6">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#A68A64] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#777777]">Address</p>
                      <p className="leading-relaxed">
                        {businessConfig.address.street}
                        <br />
                        {businessConfig.address.area}
                        <br />
                        {businessConfig.address.city}, {businessConfig.address.region},{' '}
                        {businessConfig.address.country}
                        <br />
                        <span className="text-[#777777]">{businessConfig.address.landmark}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#A68A64] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#777777]">Phone</p>
                      <p>{businessConfig.contact.phoneDisplay}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#A68A64] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#777777]">Email</p>
                      <p>{businessConfig.contact.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#A68A64] shrink-0 mt-1" aria-hidden="true" />
                    <div className="space-y-2 w-full">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#777777]">
                        Opening Hours
                      </p>
                      <dl className="space-y-1.5">
                        {businessConfig.openingHours.map((slot) => (
                          <div
                            key={slot.days}
                            className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm"
                          >
                            <dt className="font-medium text-[#171717]">{slot.days}</dt>
                            <dd className="text-[#555555] tabular-figures">{slot.hours}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>

                {/* Direct Actions */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#171717] text-[#F7F6F2] hover:bg-[#A68A64] hover:text-[#171717] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Booking</span>
                  </button>

                  {businessConfig.social.instagramUrl ? (
                    <a
                      href={businessConfig.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase border border-[#171717]/20 text-[#171717] hover:border-[#171717] transition-colors"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="inline-flex items-center justify-center px-5 py-3.5 text-xs text-[#777777] border border-[#171717]/15 bg-white">
                      IG: {businessConfig.social.instagramHandle}
                    </div>
                  )}
                </div>
              </div>

              {/* Google Maps Embed Placeholder */}
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#777777]">
                  Location Map
                </p>
                {businessConfig.mapsEmbedUrl ? (
                  <div className="w-full aspect-[4/3] border border-[#171717]/15 overflow-hidden bg-white">
                    <iframe
                      src={businessConfig.mapsEmbedUrl}
                      title={`${businessConfig.brandName} Sialkot Location Map`}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[4/3] border border-[#171717]/15 bg-white p-6 flex flex-col items-center justify-center text-center space-y-3">
                    <MapPin className="w-6 h-6 text-[#A68A64]" strokeWidth={1.5} aria-hidden="true" />
                    <div className="space-y-1 max-w-xs">
                      <p className="font-editorial text-xl text-[#171717]">
                        Sialkot, Punjab — Map Placeholder
                      </p>
                      <p className="text-xs text-[#777777] leading-relaxed">
                        Paste a verified Google Maps embed URL into <code className="text-[#171717]">mapsEmbedUrl</code> inside <code className="text-[#171717]">src/config/business.js</code> to display an interactive map pin.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>

            {/* Right Column: Contact / Inquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-white border border-[#171717]/12 p-7 sm:p-10 space-y-6">
                <div className="space-y-2 border-b border-[#171717]/10 pb-5">
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A68A64]">
                    Direct Inquiry
                  </p>
                  <h2 className="font-editorial text-3xl font-medium text-[#171717]">
                    Send a Message
                  </h2>
                  <p className="text-sm text-[#555555]">
                    Complete the fields below to validate your inquiry and prepare a direct WhatsApp message for the studio.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-[#F7F6F2] border border-[#171717]/20 text-[#171717] placeholder:text-[#777777]/70 focus:outline-none focus:border-[#171717]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="e.g. 0300 0000000"
                        className="w-full px-4 py-3 text-sm bg-[#F7F6F2] border border-[#171717]/20 text-[#171717] placeholder:text-[#777777]/70 focus:outline-none focus:border-[#171717]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={(e) => setValues({ ...values, service: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#F7F6F2] border border-[#171717]/20 text-[#171717] focus:outline-none focus:border-[#171717]"
                    >
                      {businessConfig.services.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-[0.12em] text-[#555555] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues({ ...values, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Share your preferred timing, styling questions, or inquiry..."
                      className="w-full px-4 py-3 text-sm bg-[#F7F6F2] border border-[#171717]/20 text-[#171717] placeholder:text-[#777777]/70 focus:outline-none focus:border-[#171717] resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase bg-[#171717] text-[#F7F6F2] hover:bg-[#A68A64] hover:text-[#171717] transition-colors cursor-pointer"
                  >
                    Prepare WhatsApp Inquiry
                  </button>
                </form>

                {/* Post-validation WhatsApp Handoff */}
                {submittedMessage && (
                  <div className="mt-6 p-6 bg-[#F7F6F2] border border-[#A68A64]/45 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#171717]">
                        Inquiry Ready
                      </p>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#555555] hover:text-[#171717] cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-[#A68A64]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy text'}</span>
                      </button>
                    </div>

                    <pre className="text-xs font-sans whitespace-pre-wrap text-[#222222] bg-white p-4 border border-[#171717]/10 leading-relaxed">
                      {submittedMessage}
                    </pre>

                    {configured && inquiryWhatsAppUrl ? (
                      <a
                        href={inquiryWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#171717] text-[#F7F6F2] hover:bg-[#A68A64] hover:text-[#171717] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open in WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <div className="flex items-start gap-3 p-4 bg-[#171717] text-[#F7F6F2] text-xs leading-relaxed">
                        <AlertCircle className="w-4 h-4 text-[#A68A64] shrink-0 mt-0.5" />
                        <p>
                          WhatsApp destination number is not yet set in{' '}
                          <code className="text-[#A68A64]">src/config/business.js</code>. Configure{' '}
                          <code className="text-[#A68A64]">whatsappNumber</code> to enable one-click WhatsApp dispatch, or copy the message above.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
