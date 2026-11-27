"use client";

import {
  ArrowRight,
  Calculator,
  Calendar,
  Check,
  Clock,
  HelpCircle,
  Percent,
  Sparkles,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { STUDIO_SETS } from "@/lib/studio-sets";

interface StudioCalculatorProps {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function StudioCalculator({ onOpenBooking }: StudioCalculatorProps) {
  const [selectedSetId, setSelectedSetId] = useState<string>("arch-room");
  const [hours, setHours] = useState<number>(4);
  const [includeAssistant, setIncludeAssistant] = useState<boolean>(true);
  const [includeExtraProfoto, setIncludeExtraProfoto] =
    useState<boolean>(false);
  const [includeVanitySuite, setIncludeVanitySuite] = useState<boolean>(true);

  const selectedSet =
    STUDIO_SETS.find((s) => s.id === selectedSetId) || STUDIO_SETS[0];

  // Pricing calculations
  const baseRate = selectedSet.hourlyRateNum;
  const rawBase = baseRate * hours;

  // Multi-hour discounts (e.g. 8+ hrs gets 10% discount)
  const discountMultiplier = hours >= 8 ? 0.9 : hours >= 4 ? 0.95 : 1.0;
  const discountedBase = Math.round(rawBase * discountMultiplier);

  const assistantCost = includeAssistant ? 1500 : 0;
  const extraLightCost = includeExtraProfoto ? 1800 : 0;
  const vanityCost = includeVanitySuite ? 1200 : 0;

  const totalEstimate =
    discountedBase + assistantCost + extraLightCost + vanityCost;

  return (
    <section className="section-block relative">
      <div className="page-shell">
        <div className="rounded-3xl sm:rounded-[2.5rem] bg-card border border-border p-6 sm:p-10 shadow-soft">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-accent-text text-xs font-heading font-bold uppercase tracking-[0.2em] mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Transparent Studio Rates</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground uppercase">
              Estimate Your{" "}
              <span className="font-serif italic font-normal text-accent-text lowercase">
                production budget
              </span>
              .
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Select your set, duration, and equipment add-ons to see real-time
              transparent pricing with automatic multi-hour volume discounts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Interactive Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Pick a Set */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-foreground mb-3">
                  1. Select Studio Stage:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {STUDIO_SETS.map((set) => {
                    const isSelected = set.id === selectedSetId;
                    return (
                      <button
                        key={set.id}
                        type="button"
                        onClick={() => setSelectedSetId(set.id)}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary shadow-xs"
                            : "bg-secondary/40 border-border text-foreground hover:bg-secondary hover:border-accent"
                        }`}
                      >
                        <p className="font-heading font-bold text-xs sm:text-sm truncate">
                          {set.name}
                        </p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            isSelected
                              ? "text-primary-foreground/80"
                              : "text-accent-text"
                          }`}
                        >
                          {set.hourlyRate}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Pick Hours (Slider / Buttons) */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-mono uppercase tracking-wider font-semibold text-foreground">
                    2. Duration (Hours):
                  </label>
                  <span className="text-xs font-mono font-semibold text-accent-text px-2.5 py-0.5 rounded-full bg-secondary">
                    {hours} Hours{" "}
                    {hours >= 8
                      ? "(10% Off Applied)"
                      : hours >= 4
                        ? "(5% Off Applied)"
                        : ""}
                  </span>
                </div>

                {/* Quick hour pills */}
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {[2, 4, 8, 12].map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHours(h)}
                      className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                        hours === h
                          ? "bg-accent text-accent-foreground border-accent font-semibold shadow-xs"
                          : "bg-card border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {h} Hours{" "}
                      {h === 4 ? "• Half Day" : h === 8 ? "• Full Day" : ""}
                    </button>
                  ))}
                </div>

                <input
                  type="range"
                  min="2"
                  max="14"
                  step="1"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-accent cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground font-mono mt-1">
                  <span>2h (Minimum)</span>
                  <span>4h (Half-Day)</span>
                  <span>8h (Full-Day)</span>
                  <span>14h (Overnight)</span>
                </div>
              </div>

              {/* 3. Optional Add-ons */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider font-semibold text-foreground mb-3">
                  3. Optional Production Add-ons:
                </label>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setIncludeAssistant(!includeAssistant)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      includeAssistant
                        ? "bg-secondary/70 border-accent/50"
                        : "bg-card border-border/70 text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          includeAssistant
                            ? "bg-accent text-accent-foreground border-accent"
                            : "border-border bg-card"
                        }`}
                      >
                        {includeAssistant && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          On-Set Lighting & Grip Assistant
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Dedicated technician to adjust flags, gels, and
                          C-stands
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-foreground font-mono">
                      +₹1,500 flat
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeExtraProfoto(!includeExtraProfoto)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      includeExtraProfoto
                        ? "bg-secondary/70 border-accent/50"
                        : "bg-card border-border/70 text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          includeExtraProfoto
                            ? "bg-accent text-accent-foreground border-accent"
                            : "border-border bg-card"
                        }`}
                      >
                        {includeExtraProfoto && (
                          <Check className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          Extra 2x Profoto D2 1000Ws Strobes + Modifiers
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Additional fill strobes, beauty dish & strip softboxes
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-foreground font-mono">
                      +₹1,800 flat
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIncludeVanitySuite(!includeVanitySuite)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      includeVanitySuite
                        ? "bg-secondary/70 border-accent/50"
                        : "bg-card border-border/70 text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                          includeVanitySuite
                            ? "bg-accent text-accent-foreground border-accent"
                            : "border-border bg-card"
                        }`}
                      >
                        {includeVanitySuite && (
                          <Check className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          Private Dual Hair & Makeup Suite Access
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          Illuminated Hollywood mirrors, steamer & private
                          lounge
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-foreground font-mono">
                      +₹1,200 flat
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Dynamic Summary Card */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-secondary/50 border border-border shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-accent-text font-semibold">
                  Estimate Summary
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-card border border-border text-muted-foreground">
                  Instant Quote
                </span>
              </div>

              {/* Set Preview */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-card border border-border mb-4">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={selectedSet.image}
                    alt={selectedSet.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-foreground text-sm truncate">
                    {selectedSet.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {selectedSet.dimensions} • {selectedSet.category}
                  </p>
                </div>
              </div>

              {/* Breakdown Table */}
              <div className="space-y-2 text-xs divide-y divide-border/60 pb-3 mb-4">
                <div className="flex justify-between pt-1">
                  <span className="text-muted-foreground">
                    Stage Base Rate ({hours} hrs @ ₹{baseRate}/hr):
                  </span>
                  <span className="font-mono text-foreground">
                    ₹{rawBase.toLocaleString()}
                  </span>
                </div>

                {discountMultiplier < 1.0 && (
                  <div className="flex justify-between pt-2 text-emerald-600 dark:text-emerald-400">
                    <span>Multi-hour duration discount:</span>
                    <span className="font-mono font-semibold">
                      -₹{(rawBase - discountedBase).toLocaleString()}
                    </span>
                  </div>
                )}

                {includeAssistant && (
                  <div className="flex justify-between pt-2">
                    <span className="text-muted-foreground">
                      Lighting & Grip Assistant:
                    </span>
                    <span className="font-mono text-foreground">₹1,500</span>
                  </div>
                )}

                {includeExtraProfoto && (
                  <div className="flex justify-between pt-2">
                    <span className="text-muted-foreground">
                      Extra 2x Profoto Strobe Kit:
                    </span>
                    <span className="font-mono text-foreground">₹1,800</span>
                  </div>
                )}

                {includeVanitySuite && (
                  <div className="flex justify-between pt-2">
                    <span className="text-muted-foreground">
                      Private Hair & Makeup Suite:
                    </span>
                    <span className="font-mono text-foreground">₹1,200</span>
                  </div>
                )}
              </div>

              {/* Grand Total */}
              <div className="pt-3 border-t border-border flex items-baseline justify-between mb-6">
                <div>
                  <p className="text-xs uppercase font-mono font-semibold text-muted-foreground">
                    Estimated Total
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Taxes & basic cleaning included
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-heading text-3xl font-bold text-foreground">
                    ₹{totalEstimate.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => onOpenBooking?.(selectedSet.id)}
                className="w-full py-3.5 px-6 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 shadow-xs group"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve {selectedSet.name}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-center text-[10px] text-muted-foreground mt-3 font-mono">
                No upfront charge required to request slot hold.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
