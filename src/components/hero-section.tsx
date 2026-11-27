"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Maximize2,
  Sparkles,
  SunMedium,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { STUDIO_SETS, type StudioSet } from "@/lib/studio-sets";

export { STUDIO_SETS, type StudioSet };

interface HeroSectionProps {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [currentSetIdx, setCurrentSetIdx] = useState(0);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Parallax & Glare Coordinates
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });
  const cardRef = useRef<HTMLDivElement>(null);

  const activeSet = STUDIO_SETS[currentSetIdx];
  const currentImage =
    activeSet.galleryImages[activeAngleIdx] || activeSet.image;

  // Gentle auto-rotation when user is not interacting
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentSetIdx((prev) => (prev + 1) % STUDIO_SETS.length);
      setActiveAngleIdx(0);
    }, 6500);
    return () => clearInterval(interval);
  }, [isHovered]);

  // Smooth 3D mouse parallax tracking
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D tilt angles (-6deg to +6deg for smooth cinematic control)
    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ rotateX, rotateY, glareX, glareY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleNextSet = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSetIdx((prev) => (prev + 1) % STUDIO_SETS.length);
    setActiveAngleIdx(0);
  };

  const handlePrevSet = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSetIdx(
      (prev) => (prev - 1 + STUDIO_SETS.length) % STUDIO_SETS.length,
    );
    setActiveAngleIdx(0);
  };

  return (
    <section
      id="top"
      className="relative w-full pt-10 sm:pt-16 lg:pt-20 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Background Ambient Gradient Pulses spanning full viewport */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-accent/10 via-background/40 to-background pointer-events-none -z-10" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] rounded-full blur-[160px] pointer-events-none opacity-25 -z-10 transition-colors duration-1000"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--accent) 0%, transparent 70%)",
        }}
      />

      {/* =========================================================================
          FULL-WIDTH MODERN HERO CONTAINER (Edge-to-Edge with generous padding)
      ========================================================================= */}
      <div className="w-full px-3 sm:px-6 lg:px-10 xl:px-14">
        {/* =========================================================================
            FULL-WIDTH EDITORIAL HEADLINE: SYNE + INSTRUMENT SERIF
        ========================================================================= */}
        <div className="pb-8 sm:pb-12 lg:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs sm:text-sm font-heading tracking-[0.22em] uppercase text-accent-text font-bold mb-3 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>The 2026 Production Stage Collection</span>
              </p>
              <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight text-foreground uppercase leading-[0.92]">
                Crafted{" "}
                <span className="font-serif italic font-normal lowercase tracking-normal text-accent-text">
                  for
                </span>{" "}
                Vision.
              </h1>
            </div>

            {/* Right Side: Clean Minimalist Mission & Primary Action */}
            <div className="max-w-md lg:pb-2">
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light mb-5">
                Precision-engineered architectural spaces for film directors,
                high-fashion lookbooks, and visionary creators. Walk in and
                shoot with pre-rigged Profoto strobes and continuous cinema
                fixtures.
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.(activeSet.id)}
                  className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold tracking-wide hover:bg-primary-hover transition-all flex items-center gap-2 shadow-soft hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Reserve Stage {activeSet.number}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="#sets"
                  className="px-5 py-3 rounded-full border border-border bg-card hover:bg-secondary text-foreground text-xs sm:text-sm font-medium transition-all flex items-center gap-2"
                >
                  <span>Explore All 6 Sets</span>
                  <ArrowDown className="w-3.5 h-3.5 text-accent-text" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FULL-WIDTH 3D INTERACTIVE PERSPECTIVE STAGE CANVAS
            Features:
            - Full viewport width expansion
            - True 3D depth on mouse move (perspective(1400px), rotateX, rotateY)
            - Specular light glare follows cursor in 3D
            - High-tech cinema viewfinder HUD telemetry (16:9, 4K Raw, 5600K)
            - Angle perspective switcher (01 Front, 02 Detail, 03 Ambient)
            - 3D floating glass tags
        ========================================================================= */}
        <div className="relative w-full" style={{ perspective: "1400px" }}>
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative w-full rounded-3xl sm:rounded-[2.75rem] overflow-hidden border border-border/80 bg-card shadow-elevated transition-transform duration-200 ease-out cursor-grab active:cursor-grabbing select-none"
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Main Stage Visual Container (Widescreen 16:9 / 21:9 Aspect Ratio) */}
            <div className="relative w-full h-[480px] sm:h-[620px] md:h-[720px] lg:h-[780px] overflow-hidden bg-black">
              {/* High-Resolution Active Set Visual */}
              <Image
                key={currentImage}
                src={currentImage}
                alt={`${activeSet.name} - ${activeSet.tagline}`}
                fill
                priority
                className="object-cover transition-all duration-700 scale-[1.02] hover:scale-105"
                sizes="100vw"
              />

              {/* Cinematic Vignette Shadows */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 pointer-events-none" />

              {/* Dynamic 3D Glare Lighting Sheen (Moves smoothly across the 3D canvas) */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 0.35 : 0.08,
                  background: `radial-gradient(circle 600px at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 70%)`,
                  mixBlendMode: "overlay",
                }}
              />

              {/* 3D Depth Layer 1: Cinema Viewfinder HUD Reticle */}
              <div
                className="absolute inset-0 pointer-events-none p-5 sm:p-10 lg:p-14 flex flex-col justify-between transition-transform duration-300"
                style={{ transform: "translateZ(40px)" }}
              >
                {/* Top Viewfinder Telemetry */}
                <div className="flex items-center justify-between text-[11px] font-sans font-medium text-white/80 uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span>REC // 4K CINEMA DCI</span>
                    <span className="opacity-40">•</span>
                    <span className="hidden sm:inline">24.000 FPS</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden md:inline">
                      COLOR: 5600K DAYLIGHT
                    </span>
                    <span className="opacity-40 hidden md:inline">•</span>
                    <span className="text-accent font-semibold">
                      {activeSet.dimensions}
                    </span>
                  </div>
                </div>

                {/* Center Cinema Crosshair Target */}
                <div className="self-center flex items-center justify-center pointer-events-none opacity-60">
                  <div className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                </div>

                {/* Bottom Viewfinder Frame Marks */}
                <div className="flex items-center justify-between text-[10px] font-sans font-medium text-white/70 tracking-wider">
                  <span>16:9 CINEMA SAFE AREA</span>
                  <span>ISO 100 • 1/250s • f/2.8</span>
                </div>
              </div>

              {/* 3D Depth Layer 2: Top Floating Identity Pills */}
              <div
                className="absolute top-5 left-5 right-5 sm:top-8 sm:left-8 sm:right-8 flex items-center justify-between gap-3 pointer-events-auto transition-transform duration-300"
                style={{ transform: "translateZ(70px)" }}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="px-4 py-2 rounded-full bg-black/60 backdrop-blur-xl border border-white/15 text-white text-xs font-heading font-bold tracking-wider uppercase shadow-soft">
                    STAGE {activeSet.number} // {activeSet.name}
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-sans font-bold tracking-wide shadow-xs">
                    {activeSet.hourlyRate}
                  </span>
                </div>

                {/* Perspective Angle Switcher */}
                <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/15">
                  <span className="hidden sm:inline text-[10px] font-sans font-semibold text-white/70 px-2 uppercase">
                    Angle:
                  </span>
                  {activeSet.galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveAngleIdx(idx);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-bold transition-all flex items-center justify-center ${
                        activeAngleIdx === idx
                          ? "bg-white text-black shadow-xs scale-105"
                          : "text-white/70 hover:text-white hover:bg-white/20"
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Depth Layer 3: Left & Right Stage Carousel Arrows */}
              <div
                className="absolute inset-y-0 left-4 sm:left-8 flex items-center pointer-events-auto transition-transform duration-300"
                style={{ transform: "translateZ(65px)" }}
              >
                <button
                  type="button"
                  onClick={handlePrevSet}
                  aria-label="Previous set stage"
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/50 backdrop-blur-xl border border-white/20 text-white hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all flex items-center justify-center shadow-elevated"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              <div
                className="absolute inset-y-0 right-4 sm:right-8 flex items-center pointer-events-auto transition-transform duration-300"
                style={{ transform: "translateZ(65px)" }}
              >
                <button
                  type="button"
                  onClick={handleNextSet}
                  aria-label="Next set stage"
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/50 backdrop-blur-xl border border-white/20 text-white hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all flex items-center justify-center shadow-elevated"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* 3D Depth Layer 4: Bottom Floating Glass Architectural Bar */}
              <div
                className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 p-4 sm:p-6 rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/15 transition-transform duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4"
                style={{ transform: "translateZ(75px)" }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-heading font-bold text-accent tracking-widest uppercase">
                      ZONE {activeSet.number}
                    </span>
                    <span className="text-white/40 text-xs">•</span>
                    <span className="text-xs font-sans text-white/80 font-medium">
                      {activeSet.category}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl md:text-3xl text-white font-bold tracking-tight truncate">
                    {activeSet.name}
                  </h2>
                  <p className="text-xs text-white/70 font-light mt-0.5 max-w-xl truncate">
                    {activeSet.tagline}
                  </p>
                </div>

                {/* Right Specs Pills & Direct CTA */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="hidden lg:flex items-center gap-2 text-xs font-sans text-white/80">
                    <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10">
                      {activeSet.dimensions}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10">
                      {activeSet.ceiling}
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/10">
                      {activeSet.maxCrew}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenBooking?.(activeSet.id);
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-accent text-accent-foreground font-heading font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>Reserve Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FULL-WIDTH COMPLETE BOTTOM STAGE TRACK (All 6 Stages Edge-to-Edge)
        ========================================================================= */}
        <div className="mt-8 pt-6 border-t border-border/80">
          <div className="flex items-center justify-between mb-3 text-xs font-heading uppercase tracking-widest text-muted-foreground font-semibold">
            <span>Direct Stage Navigator ({STUDIO_SETS.length} Stages)</span>
            <span className="text-accent-text font-bold">
              Active: 0{currentSetIdx + 1} / 0{STUDIO_SETS.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {STUDIO_SETS.map((set, idx) => {
              const isSelected = idx === currentSetIdx;
              return (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => {
                    setCurrentSetIdx(idx);
                    setActiveAngleIdx(0);
                  }}
                  className={`group relative text-left rounded-2xl p-2.5 transition-all duration-300 border ${
                    isSelected
                      ? "bg-card border-accent shadow-soft ring-2 ring-accent/30 scale-[1.02]"
                      : "bg-card/50 border-border/60 hover:border-border hover:bg-card"
                  }`}
                >
                  <div className="relative h-20 w-full rounded-xl overflow-hidden mb-2">
                    <Image
                      src={set.image}
                      alt={set.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-black/70 text-[10px] font-sans font-bold text-white">
                      {set.number}
                    </span>
                    <span className="absolute bottom-1.5 right-1.5 text-[10px] font-sans font-bold text-accent-foreground px-1.5 py-0.2 rounded bg-accent">
                      {set.hourlyRate.split(" ")[0]}
                    </span>
                  </div>

                  <p className="font-heading font-bold text-xs text-foreground truncate">
                    {set.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-sans font-medium truncate">
                    {set.areaSqFt} SQ FT • {set.ceiling}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
