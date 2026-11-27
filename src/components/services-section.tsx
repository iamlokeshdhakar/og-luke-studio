"use client";

import { ArrowUpRight, Camera, Check } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ServicesSectionProps {
  onOpenBooking?: (defaultSetId?: string) => void;
}

const SERVICES_LIST = [
  {
    id: "fashion",
    number: "01",
    title: "Fashion & Lookbook Shoots",
    tagline: "High-end editorial aesthetics with fast look changes.",
    recommendedSet: "The Arch Room / Velvet Salon",
    features: [
      "Continuous and strobe lighting included",
      "Hair, makeup, and changing suite with dual vanities",
      "Rolling clothing racks and professional garment steamers",
      "High ceilings for dynamic angles and model movement",
    ],
  },
  {
    id: "portrait",
    number: "02",
    title: "Portrait & Editorial Photography",
    tagline: "Magazine-grade beauty, celebrity, and executive headshots.",
    recommendedSet: "The Arch Room / Natural Light Bay",
    features: [
      "Natural diffused light and beauty dish modifiers",
      "Curated textured backdrops and architectural corners",
      "Private audio-quiet environment for relaxed sessions",
      "Tethered display monitors for real-time client approval",
    ],
  },
  {
    id: "commercial",
    number: "03",
    title: "Commercial & D2C Campaigns",
    tagline: "Scalable productions for brands, e-commerce, and agencies.",
    recommendedSet: "The Infinity Cyke / Content Bay",
    features: [
      "180° seamless cyclorama with overhead lighting grid",
      "Heavy 3-phase power for cinema lights and video rigs",
      "Product plinths, travertine risers, and styling props",
      "Ground-floor loading bay with zero staircase friction",
    ],
  },
  {
    id: "creator",
    number: "04",
    title: "Creator Reels & Short-Form Video",
    tagline:
      "Walk-in camera-ready sets to batch a month of content in 3 hours.",
    recommendedSet: "Luxe Bouclé Lounge / Arch Room",
    features: [
      "Zero set-building time wasted during your booking",
      "Nanlite Pavotube RGB accent lights & softbox fill ready",
      "High-speed fiber Wi-Fi for live streams or rapid cloud sync",
      "Flexible hourly booking packages tailored for creators",
    ],
  },
  {
    id: "fine-art",
    number: "05",
    title: "Fine Art & Music Video Shoots",
    tagline: "Atmospheric, cinematic settings for bold creative visions.",
    recommendedSet: "Editorial Velvet Salon / Cyke",
    features: [
      "Hazer and atmospheric effect friendly policies",
      "Acoustic damping for clean on-set dialogue or guide tracks",
      "Antique props, mirrors, and deep textured velvet drapes",
      "24/7 round-the-clock booking availability upon request",
    ],
  },
];

export function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState("fashion");
  const activeService =
    SERVICES_LIST.find((s) => s.id === activeServiceId) || SERVICES_LIST[0];

  return (
    <section id="services" className="section-block relative scroll-mt-20">
      <div className="page-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* =========================================================================
              LEFT COLUMN: "OUR SERVICES" HEADING & INTERACTIVE SERVICE LIST
              (Matches the exact layout of the reference design)
          ========================================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-[0.2em] text-accent-text mb-3">
                <Camera className="w-3.5 h-3.5" />
                <span>What We Cater To</span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6 uppercase">
                Our Services
              </h2>

              <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                Whether you need a solo 2-hour reel batch or a 25-person
                commercial agency campaign, our curated sets and studio
                infrastructure deliver effortless camera readiness.
              </p>

              {/* Interactive Services List */}
              <div className="flex flex-col gap-2">
                {SERVICES_LIST.map((service) => {
                  const isSelected = service.id === activeServiceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveServiceId(service.id)}
                      className={`group w-full text-left p-3.5 sm:p-4 rounded-2xl transition-all duration-200 border flex items-center justify-between ${
                        isSelected
                          ? "bg-secondary/70 border-accent/40 shadow-xs translate-x-1"
                          : "bg-card/40 border-border/60 hover:bg-secondary/40 hover:border-border"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-accent-text font-semibold">
                          {service.number}
                        </span>
                        <span
                          className={`text-sm sm:text-base font-medium ${isSelected ? "text-foreground font-semibold" : "text-muted-foreground group-hover:text-foreground"}`}
                        >
                          {service.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected
                            ? "text-accent-text translate-x-0.5 -translate-y-0.5"
                            : "text-muted-foreground/50 group-hover:text-foreground"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Service Inclusions Card */}
            <div className="mt-8 p-5 sm:p-6 rounded-3xl bg-card border border-border shadow-soft">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-accent-text font-semibold">
                  Recommended For This Use-Case
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary text-[11px] font-medium text-foreground">
                  {activeService.recommendedSet}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                {activeService.tagline}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                {activeService.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-1.5 text-xs text-foreground/80"
                  >
                    <Check className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="w-full py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:bg-primary-hover transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Book For {activeService.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: ASYMMETRICAL MODERN BENTO GRID OF 4 PHOTO CARDS
              (Faithfully matching the exact composition of the uploaded design)
          ========================================================================= */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5">
              {/* Card 1: Top-Left Model in Pink Sweater with Glasses (7 cols) */}
              <div className="sm:col-span-7 relative h-64 sm:h-72 rounded-[2.5rem] overflow-hidden bg-[#bfaed1] p-3 shadow-soft group">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=85"
                    alt="Creative Portrait and Fashion Studio Session"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[10px] uppercase font-sans font-medium tracking-wider opacity-80">
                      Fashion & Editorial
                    </p>
                    <p className="font-heading text-sm font-bold">
                      Effortless Visual Charisma
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Top-Right Boots with Flowers on Warm Ochre (5 cols) */}
              <div className="sm:col-span-5 relative h-64 sm:h-72 rounded-[2.5rem] overflow-hidden bg-[#e5a650] p-3 shadow-soft group">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85"
                    alt="Footwear and Product Campaign Shoot"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[10px] uppercase font-sans font-medium tracking-wider opacity-80">
                      Product & D2C
                    </p>
                    <p className="font-heading text-sm font-bold">
                      Styled Detail Shots
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3: Bottom-Left Hand Holding Vintage Camera (4 cols) */}
              <div className="sm:col-span-4 relative h-64 sm:h-72 rounded-[2.5rem] overflow-hidden bg-[#dfbb82] p-3 shadow-soft group">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=85"
                    alt="Classic Camera Equipment in Studio"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[10px] uppercase font-sans font-medium tracking-wider opacity-80">
                      Pro Gear
                    </p>
                    <p className="font-heading text-xs font-bold">
                      Tether Ready
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4: Bottom-Right Model in Beret & Yellow Glasses on Pink (8 cols) */}
              <div className="sm:col-span-8 relative h-64 sm:h-72 rounded-[2.5rem] overflow-hidden bg-[#d98b9b] p-3 shadow-soft group">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85"
                    alt="Vibrant Editorial Beauty & Fashion Studio Session"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[10px] uppercase font-sans font-medium tracking-wider opacity-80">
                      Campaigns & Portfolios
                    </p>
                    <p className="font-heading text-base font-bold">
                      Bold, Camera-Ready Lighting
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
