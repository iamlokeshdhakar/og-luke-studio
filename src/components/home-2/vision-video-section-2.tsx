"use client";

import { Camera, CheckCircle2, Play, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function VisionVideoSection2() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section
      id="amenities"
      className="relative py-20 sm:py-28 bg-[#07091A] text-white overflow-hidden"
    >
      {/* Background Decorative Ambient Glows & Grid */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-12 left-6 opacity-20 pointer-events-none">
        <svg
          width="120"
          height="80"
          viewBox="0 0 120 80"
          fill="none"
          stroke="currentColor"
          className="text-indigo-400"
          aria-hidden="true"
        >
          <path d="M0 20 Q 30 0, 60 20 T 120 20" strokeWidth="1.5" />
          <path d="M0 40 Q 30 20, 60 40 T 120 40" strokeWidth="1.5" />
          <path d="M0 60 Q 30 40, 60 60 T 120 60" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row: Title on Left, Description on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Designing For Tomorrow&apos;s
              <span className="block text-indigo-400 font-extrabold">
                Production Today
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              High perceived production value should not require a 15-person
              grip crew. OG&apos;S LUXE combines architect-designed physical
              sets, pre-rigged Profoto cinema strobes, and quiet acoustic zoning
              so you can capture 3+ distinct brand looks in a single session.
            </p>
          </div>
        </div>

        {/* Big Rounded Team Collaboration Showcase Card */}
        <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900 group">
          {/* Main Photo */}
          <div className="relative w-full h-[320px] sm:h-[460px] md:h-[560px] overflow-hidden">
            <Image
              src="/images/home-2/team-video.jpg"
              alt="Creative Production Crew at OG'S LUXE Studios"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
            />
            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07091A]/90 via-black/20 to-black/30 pointer-events-none" />
          </div>

          {/* Central Pulsing Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="relative w-18 h-18 sm:w-24 sm:h-24 rounded-full bg-white/95 text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 group/btn cursor-pointer backdrop-blur-md"
              aria-label="Play Studio Set Tour & Lighting Walkthrough"
            >
              {/* Outer Pulse Rings */}
              <div className="absolute -inset-2 rounded-full border border-white/50 animate-ping opacity-75" />
              <div className="absolute -inset-4 rounded-full border border-indigo-400/30" />
              <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-slate-950 translate-x-0.5 group-hover/btn:scale-110 transition-transform" />
            </button>
          </div>

          {/* Floating Circular Rotating Badge in Top Right */}
          <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-10 pointer-events-none">
            <div className="relative w-22 h-22 sm:w-28 sm:h-28 rounded-full bg-[#5145CD]/90 border border-indigo-300/40 backdrop-blur-md flex items-center justify-center shadow-xl">
              <svg
                className="w-full h-full animate-spin-slow"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <path
                  id="textPath"
                  d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                  fill="none"
                />
                <text className="text-[9.5px] font-bold tracking-[0.22em] fill-white uppercase">
                  <textPath href="#textPath" startOffset="0%">
                    • OG&apos;S LUXE • CAMERA READY • BENGALURU •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera className="w-6 h-6 text-indigo-200" />
              </div>
            </div>
          </div>

          {/* Bottom Specifications Bar Overlay */}
          <div className="absolute bottom-6 inset-x-6 sm:bottom-8 sm:inset-x-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs font-semibold text-white/90">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Pre-Rigged Profoto D2 1000W &amp; Aputure 600d</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>STC 48dB Sound-Treated Stage Acoustics</span>
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Complimentary Hair &amp; Makeup Dressing Suite</span>
              </span>
            </div>
            <div className="text-indigo-300 font-mono text-[11px] uppercase tracking-wider">
              24/7 Production Access
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-lg p-4">
          <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors cursor-pointer"
              aria-label="Close studio walkthrough video"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="OG'S LUXE Studios Set Lighting & Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
