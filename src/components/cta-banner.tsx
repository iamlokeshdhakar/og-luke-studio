"use client";

import { ArrowRight, MessageSquare } from "lucide-react";

interface CtaBannerProps {
  onOpenBooking?: () => void;
}

export function CtaBanner({ onOpenBooking }: CtaBannerProps) {
  return (
    <section className="py-12 sm:py-16">
      <div className="page-shell">
        <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-[#c3b6d9] dark:bg-[#1f372e] p-8 sm:p-12 md:p-16 shadow-elevated overflow-hidden text-[#163b33] dark:text-[#f3e7d7]">
          {/* Decorative Sparkle Accents */}
          <div className="absolute top-6 right-8 text-2xl sm:text-3xl opacity-70">
            ✦
          </div>
          <div className="absolute bottom-6 left-8 text-xl sm:text-2xl opacity-70">
            ✦
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/40 dark:bg-black/20 text-xs uppercase tracking-widest font-semibold mb-4">
                Now Scheduling Next Month Slots
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight uppercase">
                Shoot With OG’S LUXE.
              </h2>
              <p className="mt-3 text-sm sm:text-base opacity-90 max-w-xl">
                Elevate your lookbooks, campaigns, and creator content. Reserve
                your set online or talk directly with our studio concierge.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="px-6 py-3.5 rounded-full bg-[#163b33] text-[#f3e7d7] dark:bg-[#f3e7d7] dark:text-[#163b33] text-xs sm:text-sm font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-md hover:scale-102"
              >
                <span>Reserve A Set Online</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full bg-white/70 dark:bg-black/30 border border-current text-xs sm:text-sm font-semibold hover:bg-white dark:hover:bg-black/50 transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Studio Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
