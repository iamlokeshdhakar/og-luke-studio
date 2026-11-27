"use client";

import {
  ArrowRight,
  Calendar,
  Clock,
  Maximize2,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { STUDIO_SETS } from "@/lib/studio-sets";

interface SetsShowcase2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function SetsShowcase2({ onOpenBooking }: SetsShowcase2Props) {
  const [activeSetId, setActiveSetId] = useState<string>("arch-room");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All 6 Sets" },
    { id: "fashion", label: "Fashion & Editorial" },
    { id: "daylight", label: "Natural Daylight" },
    { id: "creator", label: "Creator & Podcasts" },
    { id: "cyclorama", label: "Cyclorama Cove" },
  ];

  const filteredSets =
    selectedCategory === "all"
      ? STUDIO_SETS
      : STUDIO_SETS.filter((s) => s.categoryTag === selectedCategory);

  const currentSet =
    STUDIO_SETS.find((s) => s.id === activeSetId) || STUDIO_SETS[0];

  return (
    <section
      id="sets-gallery"
      className="py-24 sm:py-32 bg-[#FAFBFD] border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-[#5145CD] text-xs font-bold tracking-wider uppercase border border-indigo-100 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Camera-Ready Master Sets</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Explore All 6 Architectural Stages
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl font-normal">
              Each stage is a dedicated visual world with distinct architectural
              textures, ceiling clearances, and pre-rigged lighting.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#5145CD] text-white shadow-md shadow-[#5145CD]/20 scale-102"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Master Active Set Panoramic Hero Card */}
        <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden bg-slate-950 text-white shadow-2xl mb-12 border border-slate-800">
          <div className="relative w-full aspect-16/10 sm:aspect-21/9 min-h-[380px] sm:min-h-[480px]">
            <Image
              src={currentSet.image}
              alt={currentSet.name}
              fill
              className="object-cover brightness-90 hover:scale-102 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30 pointer-events-none" />

            {/* Top Left Set Badge */}
            <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex flex-wrap items-center gap-2">
              <span className="px-4 py-1.5 rounded-full bg-[#5145CD] text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                SET {currentSet.number} • {currentSet.category}
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-300" />
                <span>{currentSet.lightingType}</span>
              </span>
            </div>

            {/* Top Right Hourly Rate Badge */}
            <div className="absolute top-6 right-6 sm:top-8 sm:right-8 bg-white/95 text-slate-900 px-4 py-2 rounded-2xl shadow-xl backdrop-blur-md text-right border border-white/20">
              <span className="text-[10px] text-slate-700 font-bold uppercase tracking-wider block">
                Dry Hire Rate
              </span>
              <span className="text-lg sm:text-2xl font-black text-[#5145CD]">
                {currentSet.hourlyRate}
              </span>
            </div>

            {/* Bottom Details Content */}
            <div className="absolute bottom-6 inset-x-6 sm:bottom-8 sm:inset-x-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  {currentSet.name}
                </h3>
                <p className="text-xs sm:text-sm text-indigo-200 font-medium mt-1">
                  {currentSet.tagline}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 font-light mt-2 line-clamp-2 max-w-xl">
                  {currentSet.description}
                </p>

                {/* Specs Pill Strip */}
                <div className="flex flex-wrap items-center gap-2 mt-4 text-xs">
                  <span className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md flex items-center gap-1.5 font-medium">
                    <Maximize2 className="w-3.5 h-3.5 text-indigo-300" />
                    <span>{currentSet.dimensions}</span>
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-indigo-300" />
                    <span>{currentSet.ceiling} Height</span>
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md flex items-center gap-1.5 font-medium">
                    <Users className="w-3.5 h-3.5 text-indigo-300" />
                    <span>Up to {currentSet.maxCrew}</span>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.(currentSet.id)}
                  className="px-7 py-3.5 rounded-full bg-[#5145CD] hover:bg-[#4338CA] text-white text-xs font-bold tracking-wide transition-all shadow-xl hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book {currentSet.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Set Thumbnail Grid Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {filteredSets.map((set) => {
            const isSelected = activeSetId === set.id;
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => setActiveSetId(set.id)}
                className={`group relative rounded-2xl overflow-hidden p-2 text-left transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-white border-[#5145CD] shadow-lg ring-2 ring-[#5145CD]/20 scale-102"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-2xs hover:shadow-sm"
                }`}
              >
                <div className="relative w-full aspect-4/3 rounded-xl overflow-hidden mb-2">
                  <Image
                    src={set.image}
                    alt={set.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-black/70 text-[10px] font-bold text-white">
                    0{set.number}
                  </div>
                </div>
                <div className="px-1">
                  <h4 className="text-xs font-bold text-slate-900 truncate">
                    {set.name}
                  </h4>
                  <span className="text-[11px] font-extrabold text-[#5145CD] block">
                    {set.hourlyRate}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
