/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BookingProvider } from '@/src/context/BookingContext';
import { BookingModal } from '@/src/components/BookingModal';
import { Footer } from '@/src/components/Footer';
import { Navbar } from '@/src/components/Navbar';
import { ScrollToTop } from '@/src/components/ScrollToTop';
import { WhatsAppFloat } from '@/src/components/WhatsAppFloat';
import { AboutPage } from '@/src/pages/AboutPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { GalleryPage } from '@/src/pages/GalleryPage';
import { HomePage } from '@/src/pages/HomePage';
import { PrivacyPage } from '@/src/pages/PrivacyPage';
import { ServicesPage } from '@/src/pages/ServicesPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <BookingProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#222222]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <BookingModal />
        <WhatsAppFloat />
      </BookingProvider>
    </BrowserRouter>
  );
}
