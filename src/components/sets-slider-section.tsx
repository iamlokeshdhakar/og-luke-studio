"use client";

import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Expand,
  Eye,
  Filter,
  Flame,
  Info,
  Layers,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  SunMedium,
  Users,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  LIGHTING_MODES,
  type LightingMode,
  STUDIO_SETS,
  type StudioSet,
} from "@/lib/studio-sets";

interface SetsSliderSectionProps {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function SetsSliderSection({ onOpenBooking }: SetsSliderSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [activeLightingMode, setActiveLightingMode] =
    useState<string>("daylight");
  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);
  const [isAutoplay, setIsAutoplay] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<"slider" | "matrix">("slider");
  const [inspectingSet, setInspectingSet] = useState<StudioSet | null>(null);

  // Filtered sets based on category
  const filteredSets =
    activeCategory === "all"
      ? STUDIO_SETS
      : STUDIO_SETS.filter((s) => s.categoryTag === activeCategory);

  // Keep index within bounds when category filter changes
  useEffect(() => {
    setCurrentIndex(0);
    setActiveAngleIndex(0);
  }, [activeCategory]);

  const activeSet = filteredSets[currentIndex] || STUDIO_SETS[0];

  // Auto-play timer for slider
  useEffect(() => {
    if (!isAutoplay || viewMode !== "slider") return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredSets.length);
      setActiveAngleIndex(0);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoplay, viewMode, filteredSets.length]);

  const handleNext = () => {
    setIsAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % filteredSets.length);
    setActiveAngleIndex(0);
  };

  const handlePrev = () => {
    setIsAutoplay(false);
    setCurrentIndex(
      (prev) => (prev - 1 + filteredSets.length) % filteredSets.length,
    );
    setActiveAngleIndex(0);
  };

  const handleSelectSet = (idx: number) => {
    setIsAutoplay(false);
    setCurrentIndex(idx);
    setActiveAngleIndex(0);
  };

  const categories = [
    { id: "all", label: `All Sets (${STUDIO_SETS.length})` },
    { id: "fashion", label: "Fashion & Editorial" },
    { id: "creator", label: "Creator & Podcast" },
    { id: "daylight", label: "Natural Daylight" },
    { id: "cyclorama", label: "Commercial Cyke" },
    { id: "editorial", label: "Dramatic Salon" },
    { id: "loft", label: "Brutalist Concrete" },
  ];

  const currentLighting =
    LIGHTING_MODES.find((m) => m.id === activeLightingMode) ||
    LIGHTING_MODES[0];

  const currentSetImage =
    activeSet.galleryImages[activeAngleIndex] || activeSet.image;

  return (
    <section
      id="sets"
      className="section-block relative scroll-mt-20 overflow-hidden"
    >
      {/* Background Ambience Glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px] pointer-events-none opacity-20 transition-colors duration-1000 -z-10"
        style={{
          backgroundColor: currentLighting.glowColor,
        }}
      />

      <div className="page-shell">
        {/* =========================================================================
            SECTION HEADER: HIGH LUXURY EDITORIAL STYLE
        ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-accent-text text-xs font-heading font-bold uppercase tracking-[0.2em] mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Sets Showcase</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground uppercase">
              Explore Our{" "}
              <span className="font-serif italic font-normal text-accent-text lowercase">
                curated stages
              </span>
              .
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mt-2 leading-relaxed">
              Step directly into camera-ready architectural sets. Slide through
              all zones, preview custom lighting environments, and inspect
              included gear before you arrive.
            </p>
          </div>

          {/* View Mode Switcher + Autoplay Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 rounded-full bg-secondary/80 border border-border text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode("slider")}
                className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                  viewMode === "slider"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Slider View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("matrix")}
                className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
                  viewMode === "matrix"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Specs Matrix</span>
              </button>
            </div>

            {viewMode === "slider" && (
              <button
                type="button"
                onClick={() => setIsAutoplay(!isAutoplay)}
                aria-label={
                  isAutoplay ? "Pause auto-slide" : "Start auto-slide"
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {isAutoplay ? (
                  <>
                    <Pause className="w-3 h-3 text-accent" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-accent" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* =========================================================================
            CATEGORY FILTER TABS (Pills)
        ========================================================================= */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-6">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 border ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-card/70 border-border/80 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            VIEW 1: CINEMATIC MASTER SLIDER
        ========================================================================= */}
        {viewMode === "slider" && (
          <div className="space-y-6">
            {/* THUMBNAIL TRACK SLIDER: All Sets Visible Horizontally */}
            <div className="rounded-3xl bg-secondary/40 border border-border p-3 sm:p-4">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                  Select Set To Jump (Showing {filteredSets.length} Sets)
                </span>
                <span className="text-[11px] font-mono text-accent-text">
                  Set {activeSet.number} /{" "}
                  {STUDIO_SETS.length.toString().padStart(2, "0")}
                </span>
              </div>

              {/* Horizontal Scrollable Filmstrip of All Sets */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {filteredSets.map((set, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={set.id}
                      type="button"
                      onClick={() => handleSelectSet(idx)}
                      className={`group relative text-left rounded-2xl overflow-hidden p-2 transition-all duration-300 border ${
                        isActive
                          ? "bg-card border-accent shadow-soft ring-2 ring-accent/30 scale-[1.02]"
                          : "bg-card/60 border-border/70 hover:border-border hover:bg-card"
                      }`}
                    >
                      {/* Thumbnail Image */}
                      <div className="relative h-20 sm:h-24 w-full rounded-xl overflow-hidden mb-2">
                        <Image
                          src={set.image}
                          alt={set.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 640px) 50vw, 20vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[10px] font-mono text-white">
                          {set.number}
                        </span>
                        <span className="absolute bottom-1.5 right-1.5 text-[10px] font-semibold text-accent-foreground px-1.5 py-0.2 rounded bg-accent">
                          {set.hourlyRate.split(" ")[0]}
                        </span>
                      </div>

                      {/* Set Info */}
                      <p className="text-xs font-heading font-bold text-foreground truncate">
                        {set.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground truncate">
                        {set.areaSqFt} sq ft • {set.ceiling}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MAIN ACTIVE SET SHOWCASE CARD */}
            <div className="rounded-3xl sm:rounded-[2.5rem] bg-card border border-border shadow-elevated overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* -------------------------------------------------------------
                    LEFT / TOP: CINEMATIC PHOTO VIEW WITH LIGHTING SIMULATOR (7 cols)
                ------------------------------------------------------------- */}
                <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[620px] bg-black overflow-hidden flex flex-col justify-between p-4 sm:p-6">
                  {/* Active Set Image */}
                  <Image
                    key={`${activeSet.id}-${activeAngleIndex}-${activeLightingMode}`}
                    src={currentSetImage}
                    alt={`${activeSet.name} - ${activeSet.tagline}`}
                    fill
                    priority
                    className={`object-cover transition-all duration-700 ${currentLighting.overlayClass}`}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />

                  {/* Gradient vignettes */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

                  {/* Top Bar on Image: Badges & Inspector Trigger */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-card/90 backdrop-blur-md border border-border/80 text-foreground text-xs font-semibold uppercase tracking-wider">
                        Set {activeSet.number} // {activeSet.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold shadow-xs">
                        {activeSet.hourlyRate}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInspectingSet(activeSet)}
                      className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-card/80 backdrop-blur-md border border-border/80 text-foreground text-xs font-medium hover:bg-card transition-all flex items-center gap-1.5 shadow-xs"
                      title="Inspect full blueprint specs"
                    >
                      <Expand className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Blueprint Specs</span>
                    </button>
                  </div>

                  {/* Bottom Controls on Image: Lighting Simulation + Angle Switcher */}
                  <div className="relative z-10 space-y-3">
                    {/* Lighting Ambience Simulation Bar */}
                    <div className="p-2 sm:p-2.5 rounded-2xl bg-black/65 backdrop-blur-md border border-white/10">
                      <div className="flex items-center justify-between text-[11px] text-white/80 font-mono mb-2 px-1">
                        <span className="flex items-center gap-1.5">
                          <Sun className="w-3.5 h-3.5 text-accent" />
                          <span>Lighting Simulation</span>
                        </span>
                        <span className="text-white/60 truncate max-w-[200px] text-right">
                          {currentLighting.description}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {LIGHTING_MODES.map((mode) => {
                          const isModeActive = activeLightingMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setActiveLightingMode(mode.id)}
                              className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all text-center flex items-center justify-center gap-1.5 ${
                                isModeActive
                                  ? "bg-white text-black font-semibold shadow-sm"
                                  : "bg-white/10 text-white/90 hover:bg-white/20"
                              }`}
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: mode.glowColor }}
                              />
                              <span className="truncate">{mode.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Angle Switcher & Slider Navigation */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      {/* Angle Thumbnails */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] uppercase font-mono text-white/70 mr-1">
                          Angles:
                        </span>
                        {activeSet.galleryImages.map((img, aIdx) => (
                          <button
                            key={img}
                            type="button"
                            onClick={() => setActiveAngleIndex(aIdx)}
                            className={`relative w-9 h-9 rounded-lg overflow-hidden border-2 transition-all ${
                              activeAngleIndex === aIdx
                                ? "border-accent scale-105 shadow-xs"
                                : "border-white/30 opacity-70 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={img}
                              alt={`Angle ${aIdx + 1}`}
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </button>
                        ))}
                      </div>

                      {/* Slider Prev / Next Arrows */}
                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous studio set"
                          className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-md border border-border text-foreground hover:bg-card hover:scale-105 transition-all flex items-center justify-center shadow-xs"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-mono text-white px-2">
                          {currentIndex + 1} / {filteredSets.length}
                        </span>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next studio set"
                          className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-md border border-border text-foreground hover:bg-card hover:scale-105 transition-all flex items-center justify-center shadow-xs"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* -------------------------------------------------------------
                    RIGHT / BOTTOM: SET DETAILS, SPECS & INCLUSIONS (5 cols)
                ------------------------------------------------------------- */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-card">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-semibold text-accent-text tracking-widest uppercase">
                        Zone {activeSet.number} Specifications
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {activeSet.areaSqFt} SQ FT
                      </span>
                    </div>

                    <h3 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-2 uppercase">
                      {activeSet.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-accent-text font-serif italic mb-4">
                      "{activeSet.tagline}"
                    </p>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                      {activeSet.description}
                    </p>

                    {/* Quick Metric Grid */}
                    <div className="grid grid-cols-2 gap-2.5 mb-6">
                      <div className="p-3 rounded-2xl bg-secondary/40 border border-border/80">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] mb-1">
                          <Maximize2 className="w-3.5 h-3.5 text-accent-text" />
                          <span>Dimensions</span>
                        </div>
                        <p className="font-semibold text-foreground text-xs">
                          {activeSet.dimensions}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-secondary/40 border border-border/80">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] mb-1">
                          <Zap className="w-3.5 h-3.5 text-accent-text" />
                          <span>Clear Height</span>
                        </div>
                        <p className="font-semibold text-foreground text-xs">
                          {activeSet.ceiling}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-secondary/40 border border-border/80">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] mb-1">
                          <SunMedium className="w-3.5 h-3.5 text-accent-text" />
                          <span>Lighting Rig</span>
                        </div>
                        <p
                          className="font-semibold text-foreground text-xs truncate"
                          title={activeSet.lightingType}
                        >
                          {activeSet.lightingType}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-secondary/40 border border-border/80">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] mb-1">
                          <Users className="w-3.5 h-3.5 text-accent-text" />
                          <span>Crew Capacity</span>
                        </div>
                        <p className="font-semibold text-foreground text-xs">
                          {activeSet.maxCrew}
                        </p>
                      </div>
                    </div>

                    {/* Included Production Equipment Checklist */}
                    <div className="mb-6">
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-foreground mb-2 flex items-center justify-between">
                        <span>Pre-Rigged Set Inclusions:</span>
                        <span className="text-[10px] text-muted-foreground font-normal">
                          Zero Setup Delay
                        </span>
                      </p>
                      <ul className="space-y-1.5">
                        {activeSet.includedGear.slice(0, 4).map((gear) => (
                          <li
                            key={gear}
                            className="flex items-center gap-2 text-xs text-muted-foreground"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                            <span className="truncate">{gear}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Best Use Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {activeSet.bestUse.map((use) => (
                        <span
                          key={use}
                          className="px-2.5 py-1 rounded-full bg-secondary text-foreground text-[10px] font-medium"
                        >
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenBooking?.(activeSet.id)}
                      className="w-full sm:flex-1 py-3 px-5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:bg-primary-hover transition-all flex items-center justify-center gap-2 shadow-xs group"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Reserve {activeSet.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectingSet(activeSet)}
                      className="w-full sm:w-auto py-3 px-4 rounded-full border border-border text-foreground hover:bg-secondary text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Full Specs</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* SLIDER PROGRESS BAR */}
              <div className="px-6 py-3 border-t border-border bg-secondary/30 flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-3 w-full max-w-md">
                  <span className="font-mono text-[11px] whitespace-nowrap">
                    {currentIndex + 1} of {filteredSets.length}
                  </span>
                  <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all duration-500 ease-out"
                      style={{
                        width: `${((currentIndex + 1) / filteredSets.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-3 text-xs">
                  <span className="text-muted-foreground">
                    Swipe or use arrows to slide
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            VIEW 2: SIDE-BY-SIDE SET COMPARISON MATRIX
        ========================================================================= */}
        {viewMode === "matrix" && (
          <div className="rounded-3xl bg-card border border-border shadow-soft overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-border bg-secondary/30 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground uppercase">
                  Set Comparison Matrix
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Compare dimensions, lighting rigs, crew allowances, and hourly
                  rates side-by-side.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMode("slider")}
                className="px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:bg-primary-hover transition-colors"
              >
                Back To Slider
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50 text-muted-foreground uppercase font-mono text-[11px] tracking-wider">
                    <th className="py-3.5 px-4 sm:px-6">Set Name</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Dimensions / Area</th>
                    <th className="py-3.5 px-4">Ceiling Height</th>
                    <th className="py-3.5 px-4">Max Crew</th>
                    <th className="py-3.5 px-4">Hourly Rate</th>
                    <th className="py-3.5 px-4 sm:px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {STUDIO_SETS.map((s) => (
                    <tr
                      key={s.id}
                      className="hover:bg-secondary/30 transition-colors"
                    >
                      <td className="py-4 px-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0">
                            <Image
                              src={s.image}
                              alt={s.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div>
                            <p className="font-heading font-bold text-foreground text-sm sm:text-base">
                              {s.name}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {s.tagline}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-secondary text-[11px] font-medium text-foreground">
                          {s.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs">
                        {s.dimensions}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs">
                        {s.ceiling}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs">
                        {s.maxCrew}
                      </td>
                      <td className="py-4 px-4 font-semibold text-accent-text">
                        {s.hourlyRate}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenBooking?.(s.id)}
                          className="px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:bg-primary-hover transition-colors inline-flex items-center gap-1"
                        >
                          <span>Book</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================================
            EXPANDED ARCHITECTURAL BLUEPRINT MODAL
        ========================================================================= */}
        {inspectingSet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-3xl rounded-3xl bg-card border border-border shadow-elevated p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setInspectingSet(null)}
                aria-label="Close specifications drawer"
                className="absolute top-5 right-5 p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs uppercase font-mono font-semibold tracking-wider text-accent-text mb-2">
                  Architectural Specifications & Rigging
                </span>
                <h3 className="font-heading text-3xl font-bold text-foreground uppercase">
                  {inspectingSet.name}
                </h3>
                <p className="text-xs sm:text-sm text-accent-text font-serif italic mt-0.5">
                  "{inspectingSet.tagline}"
                </p>
              </div>

              {/* Photo Banner */}
              <div className="relative h-60 sm:h-72 w-full rounded-2xl overflow-hidden mb-6">
                <Image
                  src={inspectingSet.image}
                  alt={inspectingSet.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 800px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xs font-mono">
                    {inspectingSet.dimensions}
                  </p>
                  <p className="text-lg font-heading font-bold">
                    {inspectingSet.hourlyRate}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Description */}
                <div>
                  <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-muted-foreground mb-1">
                    Environment Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {inspectingSet.longDescription}
                  </p>
                </div>

                {/* Technical Specifications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                      Power Drops & Phase
                    </p>
                    <p className="text-xs font-semibold text-foreground">
                      {inspectingSet.powerSpecs}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                      Floor Plan & Ingress
                    </p>
                    <p className="text-xs font-semibold text-foreground">
                      {inspectingSet.floorPlanNote}
                    </p>
                  </div>
                </div>

                {/* Full Equipment List */}
                <div>
                  <h4 className="text-xs uppercase font-mono font-semibold tracking-wider text-muted-foreground mb-2">
                    Pre-Rigged Studio Equipment Included Free
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {inspectingSet.includedGear.map((gear) => (
                      <li
                        key={gear}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/30 border border-border/60 text-xs text-foreground"
                      >
                        <Check className="w-3.5 h-3.5 text-success shrink-0" />
                        <span>{gear}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Rental Rate</p>
                    <p className="text-lg font-heading font-bold text-foreground">
                      {inspectingSet.hourlyRate}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const id = inspectingSet.id;
                      setInspectingSet(null);
                      onOpenBooking?.(id);
                    }}
                    className="py-3 px-6 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:bg-primary-hover transition-colors flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Proceed To Reserve {inspectingSet.name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
