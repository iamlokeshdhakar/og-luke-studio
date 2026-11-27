"use client";

import { ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProjectsShowcase2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function ProjectsShowcase2({ onOpenBooking }: ProjectsShowcase2Props) {
  const [activeCategory, setActiveCategory] = useState("All Shoots");

  const categories = [
    "All Shoots",
    "Fashion & Apparel",
    "Beauty & Skincare",
    "Creator Podcasts",
    "D2C Campaigns",
  ];

  const projects = [
    {
      id: "aether-skincare",
      title: "Aether Botanicals Launch",
      subtitle: "Stage 03 • Natural Light Bay",
      category: "Beauty & Skincare",
      image:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
      aspect: "col-span-1 lg:col-span-4",
      deliverable: "42 E-comm Assets + 6 Macro Reels",
      stageId: "natural-light-bay",
    },
    {
      id: "kinfolk-fashion",
      title: "Kinfolk Editorial Autumn Lookbook",
      subtitle: "Stage 01 • The Arch Room",
      category: "Fashion & Apparel",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      aspect: "col-span-1 lg:col-span-4",
      deliverable: "18 Lookbook Outfits in 4 Hours",
      stageId: "arch-room",
    },
    {
      id: "manify-podcast",
      title: "MANIFY Architectural Dialogue",
      subtitle: "Stage 02 • Luxe Bouclé Lounge",
      category: "Creator Podcasts",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      aspect: "col-span-1 lg:col-span-4",
      deliverable: "Broadcast 4K 3-Camera Dialogue",
      stageId: "luxe-lounge",
    },
  ];

  const filteredProjects =
    activeCategory === "All Shoots"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[#5145CD] text-white relative overflow-hidden"
    >
      {/* Decorative Dial Compass Geometry */}
      <div className="absolute top-10 right-10 opacity-15 pointer-events-none">
        <svg
          width="240"
          height="240"
          viewBox="0 0 240 240"
          fill="none"
          stroke="currentColor"
          className="text-white"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="120"
            r="100"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle cx="120" cy="120" r="60" strokeWidth="1" />
          <circle cx="120" cy="120" r="20" strokeWidth="1" />
          <line x1="120" y1="10" x2="120" y2="230" strokeWidth="1" />
          <line x1="10" y1="120" x2="230" y2="120" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-semibold mb-3 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Proven In-Studio Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Recent Studio Productions
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-white text-[#5145CD] shadow-lg shadow-black/10 scale-105"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Asymmetrical Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 sm:mb-32">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`${project.aspect} group bg-white text-slate-900 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300`}
            >
              {/* Card Header & Arrow */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#5145CD] block mb-1">
                    {project.subtitle}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {project.title}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium block mt-1">
                    {project.deliverable}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking?.(project.stageId)}
                  className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#5145CD] group-hover:text-white transition-colors shrink-0 cursor-pointer"
                  title="Book this stage"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Project Image Preview */}
              <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden bg-slate-100 mt-2">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Strategic Partnership & Studio Guarantee Banner */}
        <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl sm:rounded-4xl p-8 sm:p-12 border border-white/20 overflow-hidden">
          {/* Orbital vector background graphics */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[380px] h-[380px] pointer-events-none opacity-40">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full text-indigo-200 animate-spin-slow"
              aria-hidden="true"
            >
              <ellipse
                cx="100"
                cy="100"
                rx="90"
                ry="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
                transform="rotate(-25 100 100)"
              />
              <ellipse
                cx="100"
                cy="100"
                rx="90"
                ry="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
                transform="rotate(35 100 100)"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Statement */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Production Guarantee</span>
              </div>

              <blockquote className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                “ Elevate Your Brand&apos;s Perceived Value With Our Sets ”
              </blockquote>

              <p className="text-indigo-100 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                Whether you need a 2-hour creator shoot or a multi-day
                commercial buyout, our dedicated on-site stage manager ensures
                your lighting modifiers, steamers, and power drops are ready
                before call time.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.("arch-room")}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#5145CD] font-bold text-sm tracking-wide shadow-xl shadow-black/20 hover:bg-indigo-50 hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#5145CD]" />
                  <span>Check Availability &amp; Rates</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-white/80 font-medium">
                  • 0 Min Setup Friction • Transparent Hourly Pricing
                </span>
              </div>
            </div>

            {/* Right Cutout Portrait of Creative Director / Studio Lead */}
            <div className="lg:col-span-4 flex justify-center relative">
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-3xl overflow-hidden border-2 border-white/30 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                  alt="OG'S LUXE Lead Studio Manager"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs uppercase font-bold tracking-widest text-indigo-300 block">
                    Lead Stage Director
                  </span>
                  <span className="text-base font-bold">Lukas Vance</span>
                </div>
              </div>

              {/* Twinkling star decorations */}
              <div className="absolute -top-3 -right-3 text-amber-300 animate-pulse">
                ✦
              </div>
              <div className="absolute -bottom-2 -left-2 text-indigo-200 animate-pulse delay-300">
                ★
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
