"use client";

import { Sparkles } from "lucide-react";

const BRAND_ITEMS = [
  { id: "b1", text: "OG’S LUXE STUDIO" },
  { id: "b2", text: "THE ARCH ROOM" },
  { id: "b3", text: "LUXE BOUCLÉ LOUNGE" },
  { id: "b4", text: "NATURAL LIGHT BAY" },
  { id: "b5", text: "THE INFINITY CYKE" },
  { id: "b6", text: "EDITORIAL VELVET SALON" },
  { id: "b7", text: "OG’S LUXE STUDIO" },
  { id: "b8", text: "THE ARCH ROOM" },
  { id: "b9", text: "LUXE BOUCLÉ LOUNGE" },
  { id: "b10", text: "NATURAL LIGHT BAY" },
  { id: "b11", text: "THE INFINITY CYKE" },
  { id: "b12", text: "EDITORIAL VELVET SALON" },
];

const FEATURE_ITEMS = [
  { id: "f1", text: "Profoto & Aputure Lighting Grid Included" },
  { id: "f2", text: "14ft–18ft High Production Ceilings" },
  { id: "f3", text: "Dedicated Daylight Makeup & Hair Vanity" },
  { id: "f4", text: "Private Client Lounge & Changing Room" },
  { id: "f5", text: "100% Pre-Lit Camera-Ready Sets" },
  { id: "f6", text: "Heavy 3-Phase 63A Power Onsite" },
  { id: "f7", text: "High-Speed Gigabit Fiber Wi-Fi" },
  { id: "f8", text: "Free Ground-Floor Loading Bay & Parking" },
  { id: "f9", text: "Profoto & Aputure Lighting Grid Included" },
  { id: "f10", text: "14ft–18ft High Production Ceilings" },
  { id: "f11", text: "Dedicated Daylight Makeup & Hair Vanity" },
  { id: "f12", text: "Private Client Lounge & Changing Room" },
];

export function MarqueeTicker() {
  return (
    <div className="py-6 sm:py-8 border-y border-border/70 bg-card/40 overflow-hidden select-none">
      {/* Upper Bold Text Ribbon */}
      <div className="flex overflow-hidden py-1">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12 whitespace-nowrap text-muted-foreground/30 font-heading font-bold text-2xl sm:text-3xl md:text-4xl tracking-wider uppercase">
          {BRAND_ITEMS.map((item) => (
            <span key={item.id} className="flex items-center gap-6 sm:gap-10">
              <span className="hover:text-foreground/80 transition-colors">
                {item.text}
              </span>
              <span className="text-accent text-sm sm:text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Lower Refined Feature Badges Ribbon */}
      <div className="flex overflow-hidden pt-3 sm:pt-4">
        <div className="animate-marquee-reverse flex items-center gap-8 sm:gap-12 whitespace-nowrap text-xs sm:text-sm font-medium text-foreground tracking-wide">
          {FEATURE_ITEMS.map((item) => (
            <span key={item.id} className="flex items-center gap-6 sm:gap-10">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent-text" />
                <span>{item.text}</span>
              </span>
              <span className="text-border">|</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
