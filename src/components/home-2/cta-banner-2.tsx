"use client";

import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Sparkles,
} from "lucide-react";

interface CtaBanner2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function CtaBanner2({ onOpenBooking }: CtaBanner2Props) {
  return (
    <section className="py-20 sm:py-28 bg-[#5145CD] text-white relative overflow-hidden">
      {/* Decorative vector curves */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 400"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            d="M-100 200 C 200 400, 400 0, 700 200 C 900 350, 1100 100, 1200 200"
            strokeWidth="2"
          />
          <path
            d="M-100 260 C 200 460, 400 60, 700 260 C 900 410, 1100 160, 1200 260"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold tracking-wider uppercase border border-white/20 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
          <span>Zero Setup Downtime</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
          Ready to Shoot Your Next Campaign at OG&apos;S LUXE?
        </h2>

        <p className="mt-4 sm:mt-6 text-indigo-100 text-sm sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
          Reserve your camera-ready architectural stage in under 60 seconds with
          instant confirmation, or chat directly with our on-site studio team on
          WhatsApp.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onOpenBooking?.("arch-room")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#5145CD] font-bold text-sm tracking-wide shadow-2xl hover:bg-indigo-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#5145CD]" />
            <span>Check Availability &amp; Book</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#07091A] hover:bg-black text-white text-sm font-bold border border-white/20 shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Concierge</span>
          </a>
        </div>

        {/* Value Trust Bar */}
        <div className="mt-10 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 text-xs text-indigo-200 font-medium">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>No Hidden Power or Generator Fees</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>Free Rescheduling up to 48h Prior</span>
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-emerald-300" />
            <span>Indiranagar / Koramangala Creative Corridor</span>
          </span>
        </div>
      </div>
    </section>
  );
}
