"use client";

import {
  Armchair,
  Box,
  Camera,
  CheckCircle2,
  Coffee,
  Cpu,
  Layers,
  Lightbulb,
  Radio,
  Shield,
  Truck,
  Wifi,
  Wind,
  Zap,
} from "lucide-react";
import { useState } from "react";

const GEAR_CATEGORIES = [
  {
    id: "lighting",
    label: "Continuous & Strobes",
    icon: Lightbulb,
    items: [
      {
        name: "Profoto D2 1000Ws AirTTL",
        desc: "High-speed sync strobe lights capable of 20 flashes per second.",
        tag: "Strobes",
      },
      {
        name: "Aputure 600d Pro Daylight",
        desc: "Cinema-grade continuous keylight with motorized FX and wireless Sidus Link control.",
        tag: "Cinema Continuous",
      },
      {
        name: "Nanlite Pavotube II 30X RGB",
        desc: "Pixel-addressable saturated color tubes for atmospheric backlight accents.",
        tag: "RGB Ambient",
      },
      {
        name: "Aputure Light Dome 150 & Lantern",
        desc: "Massive 5ft octagonal diffusion modifiers for ultra-soft portrait skin tones.",
        tag: "Modifiers",
      },
    ],
  },
  {
    id: "grip",
    label: "Grip & Rigging",
    icon: Layers,
    items: [
      {
        name: "Avenger 40'' Heavy C-Stands",
        desc: "Chrome turtle base grip stands with 2.5'' grip heads and extension arms.",
        tag: "Support",
      },
      {
        name: "Matthews 8x8 V-Flats",
        desc: "Dual-sided black & white polyboards for negative fill and bounce diffusion.",
        tag: "Diffusion",
      },
      {
        name: "Matthews Hollywood Studio Boom",
        desc: "Heavy-duty counterweighted overhead boom for top-down product and model shots.",
        tag: "Rigging",
      },
      {
        name: "Bite-Grip Clamps & Apple Boxes",
        desc: "Full family nesting apple boxes (Pancake to Full) and safety sandbags.",
        tag: "Accessories",
      },
    ],
  },
  {
    id: "vanity",
    label: "HMU & Wardrobe",
    icon: Armchair,
    items: [
      {
        name: "Dual Hollywood Vanity Stations",
        desc: "Daylight 5000K CRI 98+ dimmable vanity mirrors for precise makeup application.",
        tag: "HMU Suite",
      },
      {
        name: "Commercial Jiffy Garment Steamers",
        desc: "High-power continuous steam irons for delicate silks and campaign garments.",
        tag: "Wardrobe",
      },
      {
        name: "Heavy-Duty Rolling Clothes Racks",
        desc: "Four 6ft commercial garment racks with 100+ velvet wooden hangers.",
        tag: "Wardrobe",
      },
      {
        name: "Private Changing Cabins",
        desc: "Curtained dressing rooms with full-length arched Venetian mirrors.",
        tag: "Privacy",
      },
    ],
  },
  {
    id: "facility",
    label: "Logistics & Crew Comfort",
    icon: Coffee,
    items: [
      {
        name: "1 Gbps Dedicated Fiber Wi-Fi",
        desc: "Ultra-low latency symmetrical connection for instant 4K raw cloud upload.",
        tag: "Connectivity",
      },
      {
        name: "Ground Floor Roll-In Load Bay",
        desc: "Direct street-level vehicle access with zero stairs or elevator bottlenecks.",
        tag: "Accessibility",
      },
      {
        name: "Artisan Nespresso & Refreshment Bar",
        desc: "Complimentary espresso, sparkling water, herbal teas, and snack fridge.",
        tag: "Hospitality",
      },
      {
        name: "Silent AC & Sound Damping",
        desc: "Whisper-quiet inverter climate control engineered for clean live mic audio.",
        tag: "Soundproof",
      },
    ],
  },
];

export function GearLockerSection() {
  const [activeTab, setActiveTab] = useState("lighting");
  const currentCategory =
    GEAR_CATEGORIES.find((c) => c.id === activeTab) || GEAR_CATEGORIES[0];

  return (
    <section className="section-block relative bg-secondary/30 border-y border-border">
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card text-accent-text text-xs font-heading font-bold uppercase tracking-[0.2em] mb-2 border border-border">
              <Zap className="w-3.5 h-3.5" />
              <span>Production Infrastructure</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-foreground uppercase">
              Pre-Loaded{" "}
              <span className="font-serif italic font-normal text-accent-text lowercase">
                gear locker
              </span>
              .
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mt-2 leading-relaxed">
              Never haul heavy equipment across town again. Every booking grants
              full access to our commercial grip, strobe, continuous light, and
              styling suites.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {GEAR_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeTab;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 border ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs"
                      : "bg-card border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gear Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentCategory.items.map((item) => (
            <div
              key={item.name}
              className="p-5 rounded-3xl bg-card border border-border shadow-xs hover:border-accent/40 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary text-accent-text font-semibold">
                    {item.tag}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-success opacity-80" />
                </div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-foreground mb-1 group-hover:text-accent-text transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                <span>Status: In-Studio</span>
                <span className="text-success font-semibold">
                  Complimentary
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
