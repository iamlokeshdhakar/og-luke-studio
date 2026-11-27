"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BookingModal } from "@/components/booking-modal";
import { ClientLogos2 } from "@/components/home-2/client-logos-2";
import { CtaBanner2 } from "@/components/home-2/cta-banner-2";
import { FaqSection2 } from "@/components/home-2/faq-section-2";
import { Footer2 } from "@/components/home-2/footer-2";
import { GearLocker2 } from "@/components/home-2/gear-locker-2";
import { HeroSection2 } from "@/components/home-2/hero-section-2";
import { Navbar2 } from "@/components/home-2/navbar-2";
import { PricingCalculator2 } from "@/components/home-2/pricing-calculator-2";
import { ProjectsShowcase2 } from "@/components/home-2/projects-showcase-2";
import { ServicesList2 } from "@/components/home-2/services-list-2";
import { SetsShowcase2 } from "@/components/home-2/sets-showcase-2";
import { Testimonials2 } from "@/components/home-2/testimonials-2";
import { VisionVideoSection2 } from "@/components/home-2/vision-video-section-2";

export default function Home2Page() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedSetForBooking, setSelectedSetForBooking] = useState<
    string | undefined
  >("arch-room");

  const handleOpenBooking = (defaultSetId?: string) => {
    if (defaultSetId) {
      setSelectedSetForBooking(defaultSetId);
    }
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-[#5145CD] selection:text-white"
    >
      {/* 1. Clean Modern Navbar with WhatsApp & Book Stage CTA */}
      <Navbar2 onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        {/* 2. Hero Section with 3D Digital Head, Skincare Bottles & Studio Counters */}
        <HeroSection2 onOpenBooking={handleOpenBooking} />

        {/* 3. Midnight Navy Vision & Team Video Production Section */}
        <VisionVideoSection2 />

        {/* 4. The Master All-Sets Showcase & Panoramic Explorer */}
        <SetsShowcase2 onOpenBooking={handleOpenBooking} />

        {/* 5. Production Solutions - 4 Typographic Stage Accordion Rows */}
        <ServicesList2 onOpenBooking={handleOpenBooking} />

        {/* 6. Complimentary Studio Gear Locker & Technical Infrastructure */}
        <GearLocker2 />

        {/* 7. Interactive Studio Budget & Rate Calculator */}
        <PricingCalculator2 onOpenBooking={handleOpenBooking} />

        {/* 8. Vibrant Purple Recent Productions Showcase with Spokesperson Guarantee */}
        <ProjectsShowcase2 onOpenBooking={handleOpenBooking} />

        {/* 9. Verified Creator & Brand Reviews */}
        <Testimonials2 />

        {/* 10. Frequently Asked Questions (FAQ) Section */}
        <FaqSection2 />

        {/* 11. Trusted D2C & Agency Client Logos */}
        <ClientLogos2 />

        {/* 12. Bottom Conversion Call To Action Banner */}
        <CtaBanner2 onOpenBooking={handleOpenBooking} />
      </main>

      {/* Floating Design Variation Switcher Pill */}
      <aside
        aria-label="Design Variation Switcher"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#07091A] text-white px-3.5 py-2 rounded-full shadow-2xl text-xs font-semibold border border-indigo-400/30 backdrop-blur-md"
      >
        <Link
          href="/"
          className="text-white/70 hover:text-white transition-colors"
          title="Switch to Home 1 Architectural Dark Design"
        >
          Home 1
        </Link>
        <span className="opacity-30">|</span>
        <span className="text-indigo-300 font-bold flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          Home 2 (Active)
        </span>
        <span className="opacity-30">|</span>
        <Link
          href="/home-3"
          className="text-emerald-300 hover:text-white transition-colors"
          title="Switch to Home 3 Design"
        >
          Home 3
        </Link>
      </aside>

      {/* 13. Dark Midnight Footer */}
      <Footer2 />

      {/* Interactive Studio Booking / Consultation Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        initialSetId={selectedSetForBooking}
      />
    </div>
  );
}
