"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";

interface HeroSection2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function HeroSection2({ onOpenBooking }: HeroSection2Props) {
  return (
    <section className="relative pt-6 pb-20 sm:pt-10 sm:pb-28 bg-[#FFFFFF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Eyebrow Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/60 text-xs font-bold text-[#5145CD] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#5145CD] animate-pulse" />
            <span className="tracking-wider uppercase">
              BENGALURU • 6 CAMERA-READY ARCHITECTURAL STAGES
            </span>
          </div>
        </div>

        {/* Massive Bold Headline matching Reference Design */}
        <div className="text-center mb-12 sm:mb-16">
          {/* Row 1: CURATED [Holographic Head] ARCHITECTURAL */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 uppercase">
            <span>CURATED</span>

            {/* Glowing 3D Bust Avatar Badge */}
            <div className="relative inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-full bg-slate-950 p-1 border-2 border-indigo-400 shadow-xl shadow-indigo-500/25 overflow-hidden group">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/images/home-2/hero-digital-head.jpg"
                  alt="OG'S LUXE Creative Vision"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>
              {/* Outer pulsing ring */}
              <div className="absolute -inset-1 rounded-full border border-indigo-400/40 animate-ping pointer-events-none" />
            </div>

            <span>ARCHITECTURAL</span>
          </div>

          {/* Row 2: OG'S LUXE STUDIOS */}
          <div className="mt-2 sm:mt-3">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[0.16em] sm:tracking-[0.22em] text-slate-800 uppercase">
              OG&apos;S LUXE STUDIOS
            </h1>
          </div>
        </div>

        {/* 3-Column Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Zero Friction & Studio Story */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-6 sm:space-y-8 order-2 lg:order-1">
            {/* Top decorative creator avatar badge */}
            <div className="flex items-center gap-3">
              <div className="relative flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-100 overflow-hidden relative shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                    alt="Creative Director"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-purple-100 overflow-hidden relative shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
                    alt="Lead Cinematographer"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="w-8 h-8 rounded-full border border-dashed border-indigo-300 flex items-center justify-center text-indigo-600 animate-spin-slow">
                <Sparkles className="w-4 h-4 text-indigo-500" />
              </div>
            </div>

            {/* Zero Friction Copy */}
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest uppercase text-[#5145CD] block">
                ZERO SETUP FRICTION
              </span>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Stop wasting 2 hours of your booking building backdrops and
                styling blank rooms. Walk directly into camera-ready
                architectural sets with pre-rigged Profoto cinema lighting —
                ready to shoot the second you step inside.
              </p>
            </div>

            {/* Arrow Action Button */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking?.("arch-room")}
                className="w-12 h-12 rounded-full bg-[#5145CD] hover:bg-[#4338CA] text-white flex items-center justify-center shadow-lg shadow-[#5145CD]/30 hover:scale-110 transition-all cursor-pointer group"
                aria-label="Book studio stage"
              >
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Instant Availability
              </span>
            </div>
          </div>

          {/* Center Column: Iconic Organic Purple Container with Skincare / Beauty Staging */}
          <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-lg">
              {/* Asymmetrical Curved Container */}
              <div className="relative bg-gradient-to-tr from-[#5145CD] via-[#6355E4] to-[#8A7CFA] p-3 sm:p-4 rounded-3xl rounded-tr-[70px] sm:rounded-tr-[90px] rounded-bl-[70px] sm:rounded-bl-[90px] shadow-2xl shadow-indigo-500/25">
                {/* Product image container */}
                <div className="relative w-full h-[280px] sm:h-[360px] md:h-[400px] rounded-2xl rounded-tr-[58px] sm:rounded-tr-[76px] rounded-bl-[58px] sm:rounded-bl-[76px] overflow-hidden bg-slate-900">
                  <Image
                    src="/images/home-2/hero-bottles.jpg"
                    alt="Stage 03 Natural Light Bay Skincare Staging"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  {/* Subtle lighting gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Set Tag */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md text-slate-900 text-xs font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>SET 03 • NATURAL LIGHT BAY</span>
                  </div>
                </div>

                {/* Overlaid Floating Action Pill Button */}
                <div className="absolute -bottom-4 right-6 sm:right-10 z-10">
                  <a
                    href="#sets"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#5145CD] font-bold text-sm tracking-wide shadow-xl shadow-slate-900/10 hover:bg-slate-50 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-indigo-100 cursor-pointer"
                  >
                    <span>Explore All 6 Sets</span>
                    <ArrowUpRight className="w-4 h-4 text-[#5145CD]" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key Studio Operational Metrics */}
          <div className="lg:col-span-3 flex flex-col justify-center space-y-8 sm:space-y-10 pl-0 lg:pl-6 order-3">
            {/* Stat 1 */}
            <div className="group border-b border-slate-100 pb-5">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight group-hover:text-[#5145CD] transition-colors">
                  06
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-[#5145CD]">
                  +
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                Camera-Ready Stages
              </p>
            </div>

            {/* Stat 2 */}
            <div className="group border-b border-slate-100 pb-5">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight group-hover:text-[#5145CD] transition-colors">
                  180
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-[#5145CD]">
                  +
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                Brand Shoots Completed
              </p>
            </div>

            {/* Stat 3 */}
            <div className="group pb-2">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight group-hover:text-[#5145CD] transition-colors">
                  0
                </span>
                <span className="text-base sm:text-xl font-bold text-[#5145CD] ml-1">
                  MIN
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 uppercase tracking-wider mt-1">
                Setup Friction (Pre-Rigged)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
