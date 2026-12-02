import { Link } from 'react-router-dom';
import { businessConfig } from '@/src/config/business.js';
import { useBooking } from '@/src/context/BookingContext';

export function Footer() {
  const { openBooking } = useBooking();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#F7F6F2] border-t border-[#F7F6F2]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[#F7F6F2] inline-block"
            >
              {businessConfig.brandName}
            </Link>
            <p className="text-sm text-[#F7F6F2]/70 max-w-xs leading-relaxed">
              Minimalist men&apos;s grooming studio concept designed for Sialkot, Pakistan. Precision haircuts, beard work, and calm hospitality.
            </p>
            <p className="text-xs text-[#A68A64] tracking-wide">
              Portfolio demonstration — all business details use editable placeholders.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[#A68A64]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F6F2]/75">
              <li>
                <Link to="/" className="hover:text-[#F7F6F2] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F7F6F2] transition-colors">
                  Services &amp; Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F7F6F2] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#F7F6F2] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F7F6F2] transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#F7F6F2] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[#A68A64]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F6F2]/75">
              {businessConfig.services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => openBooking(service.name)}
                    className="text-left hover:text-[#F7F6F2] transition-colors cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-medium tracking-[0.16em] uppercase text-[#A68A64]">
              Studio Details
            </h2>
            <div className="space-y-2.5 text-sm text-[#F7F6F2]/75">
              <p>
                {businessConfig.address.street}
                <br />
                {businessConfig.address.area}
                <br />
                {businessConfig.address.city}, {businessConfig.address.country}
              </p>
              <p>{businessConfig.contact.phoneDisplay}</p>
              <p>{businessConfig.contact.email}</p>
              <div className="pt-2 flex flex-col gap-1.5">
                {businessConfig.social.instagramUrl ? (
                  <a
                    href={businessConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F7F6F2]/85 hover:text-[#A68A64] transition-colors"
                  >
                    Instagram: {businessConfig.social.instagramHandle}
                  </a>
                ) : (
                  <span className="text-[#F7F6F2]/55">
                    Instagram: {businessConfig.social.instagramHandle}
                  </span>
                )}
                {businessConfig.social.facebookUrl ? (
                  <a
                    href={businessConfig.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F7F6F2]/85 hover:text-[#A68A64] transition-colors"
                  >
                    Facebook: {businessConfig.social.facebookLabel}
                  </a>
                ) : (
                  <span className="text-[#F7F6F2]/55">
                    Facebook: {businessConfig.social.facebookLabel}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-[#F7F6F2]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F6F2]/55">
          <p>
            &copy; {currentYear} {businessConfig.brandName}. Sialkot, Pakistan.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#F7F6F2] transition-colors">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={() => openBooking()}
              className="text-[#A68A64] hover:text-[#F7F6F2] transition-colors cursor-pointer"
            >
              WhatsApp Booking Request
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
