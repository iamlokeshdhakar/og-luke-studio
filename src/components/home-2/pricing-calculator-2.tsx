"use client";

import {
  ArrowRight,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";

interface PricingCalculator2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function PricingCalculator2({ onOpenBooking }: PricingCalculator2Props) {
  const [selectedSet, setSelectedSet] = useState("arch-room");
  const [duration, setDuration] = useState<number>(4);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const sets = [
    {
      id: "arch-room",
      name: "The Arch Room",
      rate: 2799,
      badge: "High Fashion & Editorial",
    },
    {
      id: "natural-light-bay",
      name: "Natural Light Bay",
      rate: 2599,
      badge: "Beauty & Skincare",
    },
    {
      id: "luxe-lounge",
      name: "Luxe Bouclé Lounge",
      rate: 2499,
      badge: "Podcasts & Dialogue",
    },
    {
      id: "infinity-cyke",
      name: "The Infinity Cyke",
      rate: 3299,
      badge: "Commercials & Soundstage",
    },
  ];

  const addons = [
    {
      id: "lighting-tech",
      name: "On-Site Lighting & Gaffer Tech",
      price: 1500,
      desc: "Dedicated assistant to adjust Profoto heads, beauty dishes & diffusion.",
    },
    {
      id: "seamless-paper",
      name: "Fresh Savage Paper Backdrop Pull",
      price: 800,
      desc: "Full seamless roll (Fashion Grey, Super White, Mocha, or Chroma Green).",
    },
    {
      id: "teleprompter",
      name: '17" Studio Presidential Teleprompter',
      price: 1200,
      desc: "Mounted with iPad operator controller for talking-head & interview scripts.",
    },
  ];

  const currentSetObj = sets.find((s) => s.id === selectedSet) || sets[0];

  // Duration discounts
  const discountRate = duration >= 8 ? 0.12 : duration >= 4 ? 0.05 : 0;
  const basePrice = currentSetObj.rate * duration;
  const discountAmount = Math.round(basePrice * discountRate);
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const item = addons.find((a) => a.id === id);
    return sum + (item ? item.price : 0);
  }, 0);
  const finalPrice = basePrice - discountAmount + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 bg-[#FAFBFD] border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-[#5145CD] text-xs font-bold tracking-wider uppercase border border-indigo-100 mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Rate Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Transparent Production Budget Calculator
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            No surprise invoices. Calculate your dry hire rate, duration
            discounts, and optional technical add-ons in real time.
          </p>
        </div>

        {/* 2-Column Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Set Selection & Options */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-md space-y-8">
            {/* Step 1: Select Stage */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
                1. Select Camera-Ready Stage
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {sets.map((set) => (
                  <button
                    key={set.id}
                    type="button"
                    onClick={() => setSelectedSet(set.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedSet === set.id
                        ? "bg-indigo-50/70 border-[#5145CD] ring-2 ring-[#5145CD]/20 shadow-xs"
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-slate-900">
                        {set.name}
                      </span>
                      <span className="text-xs font-extrabold text-[#5145CD]">
                        ₹{set.rate.toLocaleString()}/hr
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-700 font-medium">
                      {set.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Duration */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                  2. Booking Duration
                </span>
                {discountRate > 0 && (
                  <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {Math.round(discountRate * 100)}% Package Discount Applied
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { hours: 2, label: "2 Hours", sub: "Quick Creator Shoot" },
                  { hours: 4, label: "4 Hours (Half-Day)", sub: "5% Discount" },
                  {
                    hours: 8,
                    label: "8 Hours (Full-Day)",
                    sub: "12% Discount",
                  },
                ].map((item) => (
                  <button
                    key={item.hours}
                    type="button"
                    onClick={() => setDuration(item.hours)}
                    className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                      duration === item.hours
                        ? "bg-[#5145CD] text-white border-[#5145CD] shadow-md shadow-[#5145CD]/20 scale-102"
                        : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <span className="font-bold text-sm block">
                      {item.label}
                    </span>
                    <span
                      className={`text-[10px] block mt-0.5 ${
                        duration === item.hours
                          ? "text-indigo-200"
                          : "text-slate-700"
                      }`}
                    >
                      {item.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Optional Add-Ons */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
                3. Optional Production Add-Ons
              </span>
              <div className="space-y-2.5">
                {addons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between gap-3 transition-all cursor-pointer ${
                        isChecked
                          ? "bg-indigo-50/60 border-[#5145CD]/60"
                          : "bg-white border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 border ${
                            isChecked
                              ? "bg-[#5145CD] border-[#5145CD] text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <span className="font-bold text-sm text-slate-900 block">
                            {addon.name}
                          </span>
                          <span className="text-xs text-slate-700 font-normal">
                            {addon.desc}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-700 shrink-0">
                        +₹{addon.price.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Instant Live Quote Summary Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#07091A] to-[#121838] text-white p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Live Production Quote
              </span>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-md border border-emerald-500/30">
                Instant Confirmation
              </span>
            </div>

            {/* Selected Breakdown */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center text-slate-300">
                <span>Stage: {currentSetObj.name}</span>
                <span className="font-medium text-white">
                  ₹{currentSetObj.rate.toLocaleString()} × {duration} hrs
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between items-center text-emerald-400 font-semibold">
                  <span>
                    Package Savings ({Math.round(discountRate * 100)}%)
                  </span>
                  <span>-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}

              {selectedAddons.length > 0 && (
                <div className="flex justify-between items-center text-indigo-300">
                  <span>Production Add-Ons ({selectedAddons.length})</span>
                  <span>+₹{addonsTotal.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-slate-400 text-xs">
                <span>Pre-Rigged Lighting &amp; HMU Suite</span>
                <span className="text-emerald-400 font-bold uppercase">
                  FREE
                </span>
              </div>
            </div>

            {/* Total Price */}
            <div className="pt-6 border-t border-white/10">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-1">
                Estimated Total (Excl. Taxes)
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                  ₹{finalPrice.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400">
                  / {duration} Hours
                </span>
              </div>
            </div>

            {/* Inclusions Checkmarks */}
            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>
                  Zero setup friction • Walk in &amp; shoot immediately
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Profoto D2 strobes &amp; C-stands pre-rigged</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Free rescheduling up to 48 hours prior</span>
              </div>
            </div>

            {/* Book Now Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenBooking?.(selectedSet)}
                className="w-full py-4 rounded-full bg-[#5145CD] hover:bg-[#4338CA] text-white font-extrabold text-sm tracking-wide shadow-xl shadow-[#5145CD]/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve {currentSetObj.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
