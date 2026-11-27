"use client";

import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface TestimonialsSectionProps {
  onOpenBooking?: () => void;
}

const TESTIMONIALS = [
  {
    quote:
      "From the moment our crew walked in, the lighting was already dialed in. We saved at least two hours of grip setup on our fashion campaign and the client approved the selects on the spot.",
    author: "Austin B.",
    role: "Editorial Fashion Photographer",
    location: "Mumbai",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85",
    setUsed: "The Arch Room",
  },
  {
    quote:
      "OG’s LUXE exceeded my expectations. As a D2C founder, batching 40 product reels and lookbooks in one single half-day slot was a total gamechanger for our marketing cadence.",
    author: "Selina L.",
    role: "Founder, Velour Beauty & Skincare",
    location: "Bangalore",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=85",
    setUsed: "Natural Light Bay",
  },
  {
    quote:
      "The acoustic treatment and motorized RGB truss in the Infinity Cyke stage made our music video shoot effortless. Zero street noise bleed and ample power for our 1200D fixtures.",
    author: "Karan V.",
    role: "Director of Photography, NineFilms",
    location: "Delhi",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=85",
    setUsed: "The Infinity Cyke",
  },
  {
    quote:
      "The Luxe Lounge set gives our executive interviews a warm, Architectural Digest aesthetic that clients love. It feels like an authentic designer residence rather than a generic studio.",
    author: "Meera R.",
    role: "Senior Producer, Studio Kinetic",
    location: "Pune",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=85",
    setUsed: "Luxe Bouclé Lounge",
  },
];

export function TestimonialsSection({
  onOpenBooking,
}: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  return (
    <section id="reviews" className="section-block relative scroll-mt-20">
      <div className="page-shell">
        {/* Header with Circular Navigation Arrows (exact match to reference design) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.2em] text-accent-text mb-2">
              <Star className="w-3.5 h-3.5 fill-accent-text" />
              <span>Creator Experiences</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground uppercase">
              What Creators Say
            </h2>
          </div>

          {/* Navigation Arrows (Orange / Gold circular buttons from reference) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full bg-[#e5a650] text-[#163b33] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-sm font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full bg-[#e5a650] text-[#163b33] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-sm font-semibold"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1].map((offset) => {
            const index = (currentIndex + offset) % TESTIMONIALS.length;
            const item = TESTIMONIALS[index];
            return (
              <div
                key={item.author + index}
                className="relative rounded-3xl sm:rounded-[2rem] bg-card border border-border p-6 sm:p-8 shadow-soft flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  {/* Quote icon & set badge */}
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-8 h-8 text-accent/40" />
                    <span className="text-[11px] font-sans font-medium px-3 py-1 rounded-full bg-secondary text-foreground">
                      Shot at: {item.setUsed}
                    </span>
                  </div>

                  {/* Quote Text */}
                  <p className="font-serif text-lg sm:text-xl text-foreground italic leading-relaxed mb-6 font-normal">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Card Footer */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-border/80">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border">
                    <Image
                      src={item.avatar}
                      alt={item.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {item.author}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Booking Prompt */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenBooking?.()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card hover:bg-secondary text-xs sm:text-sm font-medium text-foreground transition-all shadow-xs"
          >
            <span>Ready to shoot your next campaign?</span>
            <span className="text-accent-text font-semibold">
              Reserve Your Set ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
