"use client";

import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Layers,
  Sparkles,
  Sun,
  Video,
} from "lucide-react";
import { useState } from "react";

interface ServicesList2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function ServicesList2({ onOpenBooking }: ServicesList2Props) {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      id: "arch-room",
      number: "01",
      title: "FASHION & EDITORIAL ARCHES",
      subtitle: "The Arch Room • Venetian Plaster & Oak Slats",
      icon: Camera,
      description:
        "Signature sculptured arches, hand-troweled warm lime plaster, and floor-to-ceiling fluted oak slats. Pre-rigged with Profoto D2 1000W heads and silver beauty dishes for high-fashion lookbooks and campaign stills.",
      deliverables: [
        "768 sq ft • 14ft Ceiling Clearance",
        "Profoto D2 1000W High-Speed Strobes",
        "Dedicated Hair & Makeup Station",
        "Movable Architectural Podiums",
      ],
      rate: "₹2,799 / hr",
      bestFor: "Fashion Lookbooks, Editorial, High-End Beauty",
    },
    {
      id: "natural-light-bay",
      number: "02",
      title: "D2C & BEAUTY PRODUCT BAYS",
      subtitle: "Natural Light Bay • 16ft South Daylight Loft",
      icon: Sun,
      description:
        "Floor-to-ceiling 16ft industrial steel-casement windows flooding all-day diffused natural light. Includes motorized silk diffusion panels, polished concrete floors, and dedicated cosmetic macro tables.",
      deliverables: [
        "936 sq ft • 16ft Natural Sun Bay",
        "Silk Diffusion & Blackout Curtains",
        "Acrylic Blocks & Still Life Props",
        "Color-Balanced Overhead LED Fills",
      ],
      rate: "₹2,599 / hr",
      bestFor: "Clean Skincare, Cosmetics, E-commerce Stills",
    },
    {
      id: "luxe-lounge",
      number: "03",
      title: "CREATOR & PODCAST LOUNGES",
      subtitle: "Luxe Bouclé Lounge • STC 48dB Acoustic Isolation",
      icon: Video,
      description:
        "Curved cream bouclé seating, fluted travertine coffee tables, and subtle architectural wall niches. Double-door acoustic STC 48dB baffling ensures clean, broadcast-ready dialogue audio without ambient street bleed.",
      deliverables: [
        "560 sq ft • Quiet Acoustic Treatment",
        "Nanlite Pavotube II 30X RGB Tubes",
        "Aputure Lantern 90 Soft Ambient Fill",
        "Private Monitor & Client Lounge",
      ],
      rate: "₹2,499 / hr",
      bestFor: "Founder Interviews, Video Podcasts, Social Talks",
    },
    {
      id: "infinity-cyke",
      number: "04",
      title: "COMMERCIAL CYCLORAMA COVE",
      subtitle: "The Infinity Cyke • 180° Seamless White Cove",
      icon: Layers,
      description:
        "1,200 sq ft floor with an 18ft overhead motorized lighting grid. Equipped with 3-Phase 415V 63A industrial power and ground-floor roll-up shutter access for large product staging, motorbikes, and heavy camera cranes.",
      deliverables: [
        "1,200 sq ft • 18ft Overhead DMX Rig",
        "180° Curved Corner Seamless Cove",
        "3-Phase 63A Power Distribution",
        "Ground-Floor Vehicle Roll-Up Access",
      ],
      rate: "₹3,299 / hr",
      bestFor: "TV Commercials, Music Videos, Large Sets",
    },
  ];

  return (
    <section
      id="sets"
      className="py-24 sm:py-32 bg-[#FFFFFF] border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Capsule Frame Badge */}
        <div className="flex justify-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-slate-300 bg-slate-50/80 shadow-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5145CD] text-white text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              The Stages
            </span>
            <span className="text-sm sm:text-base font-bold text-slate-800 tracking-wide">
              Camera-Ready Architectural Solutions
            </span>
          </div>
        </div>

        {/* Large Typographic Services Accordion List */}
        <div className="divide-y divide-slate-200">
          {stages.map((stage, index) => {
            const isActive = activeStage === index;
            const Icon = stage.icon;

            return (
              <div
                key={stage.id}
                className="group transition-colors duration-300"
              >
                {/* Main Row Bar */}
                <button
                  type="button"
                  onClick={() => setActiveStage(isActive ? -1 : index)}
                  className="w-full py-8 sm:py-12 flex items-center justify-between text-left cursor-pointer focus:outline-hidden"
                >
                  {/* Left: Icon & Title */}
                  <div className="flex items-center gap-4 sm:gap-8">
                    <div
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-[#5145CD] text-white shadow-lg shadow-[#5145CD]/25 scale-105"
                          : "bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-[#5145CD]"
                      }`}
                    >
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                    </div>

                    <div>
                      <h3
                        className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight transition-colors duration-300 ${
                          isActive
                            ? "text-[#5145CD]"
                            : "text-slate-400 group-hover:text-slate-800"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-slate-700 tracking-wider uppercase mt-1">
                        {stage.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right: Round/Pill Arrow Action Button */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-[#5145CD] text-white shadow-lg shadow-[#5145CD]/30 scale-105 rotate-45"
                          : "bg-slate-100 text-slate-400 group-hover:bg-[#5145CD] group-hover:text-white"
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>
                </button>

                {/* Expanded Details Drawer */}
                {isActive && (
                  <div className="pb-10 pt-2 px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-50/70 rounded-3xl p-6 sm:p-8 mb-6 border border-indigo-100/70 transition-all duration-300">
                    <div className="lg:col-span-6 space-y-4">
                      <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed">
                        {stage.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-xs">
                          <span className="text-xs text-slate-700 font-semibold uppercase block">
                            Dry Hire Rate
                          </span>
                          <span className="text-base font-extrabold text-[#5145CD]">
                            {stage.rate}
                          </span>
                        </div>
                        <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-xs">
                          <span className="text-xs text-slate-700 font-semibold uppercase block">
                            Best Suited For
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {stage.bestFor}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 block">
                          Stage Inclusions &amp; Architecture
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {stage.deliverables.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-2 text-sm font-medium text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#5145CD] shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenBooking?.(stage.id)}
                          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#5145CD] hover:bg-[#4338CA] text-white text-sm font-bold tracking-wide transition-all shadow-md shadow-[#5145CD]/20 cursor-pointer"
                        >
                          <span>Book This Stage</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                        <span className="text-xs text-slate-700 font-medium">
                          • Instant Booking Hold
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
