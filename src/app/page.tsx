"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AboutSection } from "@/components/about-section";
import { BookingModal } from "@/components/booking-modal";
import { CtaBanner } from "@/components/cta-banner";
import { Footer } from "@/components/footer";
import { GearLockerSection } from "@/components/gear-locker-section";
import { HeroSection } from "@/components/hero-section";
import { MarqueeTicker } from "@/components/marquee-ticker";
import { Navbar } from "@/components/navbar";
import { PricingSection } from "@/components/pricing-section";
import { ServicesSection } from "@/components/services-section";
import { SetsSliderSection } from "@/components/sets-slider-section";
import { StudioCalculator } from "@/components/studio-calculator";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function Home() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedSetForBooking, setSelectedSetForBooking] = useState<
    string | undefined
  >(undefined);

  const handleOpenBooking = (defaultSetId?: string) => {
    setSelectedSetForBooking(defaultSetId);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-accent selection:text-accent-foreground">
      {/* Floating Modern Capsule Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        {/* 1. Hero Section with High-Fashion Editorial Typography & Quick Set Jump */}
        <HeroSection onOpenBooking={handleOpenBooking} />

        {/* 2. Marquee Ticker Ribbons */}
        <MarqueeTicker />

        {/* 3. The All-Sets Master Showcase Slider with Real-time Lighting Simulator & Angle Previews */}
        {/* <SetsSliderSection onOpenBooking={handleOpenBooking} /> */}

        {/* 4. Interactive Studio Production Budget & Package Calculator */}
        {/* <StudioCalculator onOpenBooking={handleOpenBooking} /> */}

        {/* 5. Services & Curated Use-Cases with Asymmetrical Bento Grid */}
        {/* <ServicesSection onOpenBooking={handleOpenBooking} /> */}

        {/* 6. Production Infrastructure & Complimentary Gear Locker */}
        {/* <GearLockerSection /> */}

        {/* 7. About Us & Studio Operational Stats */}
        {/* <AboutSection /> */}

        {/* 8. Studio Rates & Pricing Packages */}
        {/* <PricingSection onOpenBooking={handleOpenBooking} /> */}

        {/* 9. Testimonials & Verified Creator Reviews */}
        {/* <TestimonialsSection onOpenBooking={handleOpenBooking} /> */}

        {/* 10. Big Bottom Action / Partnership Banner */}
        {/* <CtaBanner onOpenBooking={() => handleOpenBooking()} /> */}
      </main>

      {/* Floating Design Variation Switcher Pill */}
      <aside
        aria-label="Design Variation Switcher"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#163b33] text-[#faf6ef] px-3.5 py-2 rounded-full shadow-2xl text-xs font-semibold border border-amber-500/30 backdrop-blur-md"
      >
        <span className="text-amber-400 font-bold">Home 1</span>
        <span className="opacity-30">|</span>
        <Link
          href="/home-2"
          className="text-[#faf6ef]/70 hover:text-white transition-colors"
          title="View Home 2 (Agency 3D Design)"
        >
          Home 2
        </Link>
        <span className="opacity-30">|</span>
        <Link
          href="/home-3"
          className="text-emerald-300 hover:text-white transition-colors flex items-center gap-1"
          title="View Home 3 (Pastel Studio Minimalist)"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          Home 3 (New)
        </Link>
      </aside>

      {/* Modern Editorial Brand Footer */}
      <Footer />

      {/* Interactive Studio Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        initialSetId={selectedSetForBooking}
      />
    </div>
  );
}
