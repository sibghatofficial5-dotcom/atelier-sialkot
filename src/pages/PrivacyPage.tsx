import { Link } from 'react-router-dom';
import { businessConfig } from '@/src/config/business.js';
import { SeoHead } from '@/src/components/SeoHead';

export function PrivacyPage() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <SeoHead
        title={`Privacy Policy — ${businessConfig.brandName}`}
        description="Privacy Policy explaining how booking requests and contact inquiries are handled."
      />

      <section className="bg-[#171717] text-[#F7F6F2] py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-3">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A68A64]">
            Legal Notice
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#F7F6F2]/65">
            Last updated: {currentYear} &middot; Editable Template Policy
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10 text-sm sm:text-base text-[#222222]/85 leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
              1. Overview
            </h2>
            <p>
              This website for {businessConfig.brandName} is structured as a minimalist portfolio and appointment-request showcase. We respect visitor privacy and avoid unnecessary data collection.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
              2. Appointment &amp; Contact Information
            </h2>
            <p>
              When you fill out the appointment request drawer or contact inquiry form, your entries (such as your name, phone number, selected service, and preferred timing) are formatted locally in your browser so you can send them directly via WhatsApp. This static website does not store your form submissions in a background database.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
              3. Third-Party Services (WhatsApp &amp; Maps)
            </h2>
            <p>
              When you choose to open a booking or inquiry link via WhatsApp (<code className="text-xs bg-white px-1.5 py-0.5 border border-[#171717]/10">wa.me</code>), your communication is governed by WhatsApp&apos;s own privacy policy and terms of service. If an interactive Google Maps embed is configured by the site owner, Google Maps may process standard browser telemetry when loaded.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
              4. Studio Contact Placeholder
            </h2>
            <p>
              Questions regarding privacy or appointment records can be directed to the studio contact details listed in{' '}
              <code className="text-xs bg-white px-1.5 py-0.5 border border-[#171717]/10">
                src/config/business.js
              </code>
              : {businessConfig.contact.email} &middot; {businessConfig.address.city},{' '}
              {businessConfig.address.country}.
            </p>
          </div>

          <div className="pt-6 border-t border-[#171717]/15">
            <Link
              to="/contact"
              className="text-xs font-medium tracking-[0.14em] uppercase text-[#171717] hover:text-[#A68A64] transition-colors"
            >
              &larr; Return to Contact &amp; Location
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
