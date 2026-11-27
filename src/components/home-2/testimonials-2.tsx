"use client";

import { ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function Testimonials2() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: "pablo-evans",
      name: "Pablo Evans",
      role: "Creative Director, Solas Apparel",
      quote:
        "We shot 14 campaign looks across 3 different sets in a single 4-hour booking. Zero time lost building backdrops or moving furniture. OG'S LUXE is built for real production speed.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      stageUsed: "Set 01 • The Arch Room",
    },
    {
      id: "marcus-vance",
      name: "Marcus Vance",
      role: "E-Commerce Head, Nura Skincare",
      quote:
        "The all-day diffused daylight in Natural Light Bay combined with the pre-rigged Profoto strobes cut our post-production color grading time in half. Our product launch sales jumped 220%.",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      stageUsed: "Set 03 • Natural Light Bay",
    },
    {
      id: "elena-rostova",
      name: "Elena Rostova",
      role: "Fashion & Editorial Photographer",
      quote:
        "The Venetian plaster arches and fluted oak slats give an ultra-premium editorial texture you cannot fake with paper backdrops. The light fall-off is exquisite.",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      stageUsed: "Set 01 & Set 04 Cyke",
    },
    {
      id: "devon-lane",
      name: "Devon Lane",
      role: "Founder, Horizon D2C Media",
      quote:
        "The STC 48dB sound isolation in the Bouclé Lounge delivered broadcast-clean audio without any street noise. Having the private HMU suite right next door kept our shoot completely stress-free.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      rating: 5,
      stageUsed: "Set 02 • Luxe Bouclé Lounge",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 2 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= testimonials.length - 2 ? 0 : prev + 1));
  };

  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
  ];

  return (
    <section
      id="testimonials"
      className="py-24 sm:py-32 bg-[#FAFBFD] border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row with Tag & Navigation Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 sm:mb-16 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-[#5145CD] text-xs font-bold tracking-wider uppercase border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Creator Reviews</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Our Creators&apos; Kind Words
            </h2>
          </div>

          {/* Carousel Prev/Next Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="w-12 h-12 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center transition-all shadow-xs hover:scale-105 cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-12 h-12 rounded-xl bg-[#5145CD] text-white hover:bg-[#4338CA] flex items-center justify-center transition-all shadow-md shadow-[#5145CD]/20 hover:scale-105 cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2 Side-by-Side Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg shadow-slate-900/5 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 group"
            >
              {/* Client Cutout Photo */}
              <div className="relative w-36 h-44 sm:w-44 sm:h-52 rounded-2xl overflow-hidden bg-slate-100 shrink-0 shadow-inner">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Client Quote & Metadata */}
              <div className="flex-1 flex flex-col justify-between space-y-4 text-center sm:text-left">
                {/* 5-star rating */}
                <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={`star-${item.id}-${i}`}
                      className="w-4 h-4 fill-amber-400"
                    />
                  ))}
                  <span className="text-xs font-bold text-slate-700 ml-1.5">
                    5.0 • {item.stageUsed}
                  </span>
                </div>

                <p className="text-slate-600 text-sm sm:text-base font-normal leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="pt-2 border-t border-slate-100">
                  <h3 className="font-bold text-slate-900 text-base">
                    {item.name}
                  </h3>
                  <span className="text-xs font-semibold text-slate-700 tracking-wider">
                    {item.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
