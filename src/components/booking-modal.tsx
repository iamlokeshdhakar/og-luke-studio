"use client";

import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { STUDIO_SETS } from "@/lib/studio-sets";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSetId?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  initialSetId,
}: BookingModalProps) {
  const [selectedSet, setSelectedSet] = useState(initialSetId || "arch-room");
  const [duration, setDuration] = useState<"2" | "4" | "8">("4");
  const [date, setDate] = useState("2026-10-24");
  const [slot, setSlot] = useState("morning");
  const [addons, setAddons] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update selectedSet if initialSetId changes when modal opens
  useEffect(() => {
    if (initialSetId) {
      setSelectedSet(initialSetId);
    }
  }, [initialSetId]);

  if (!isOpen) return null;

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // Base pricing logic
  const rates: Record<string, number> = {
    "arch-room": 2799,
    "luxe-lounge": 2499,
    "natural-light-bay": 2599,
    "infinity-cyke": 3299,
    "editorial-salon": 2699,
    "brutalist-loft": 2899,
    "full-buyout": 6000,
  };

  const hours = Number.parseInt(duration, 10);
  const hourlyRate = rates[selectedSet] || 2500;
  const baseCost = hourlyRate * hours;
  const addonsCost = addons.length * 1500;
  const totalCost = baseCost + addonsCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-3xl sm:rounded-[2.5rem] bg-card border border-border shadow-elevated p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs uppercase font-heading font-bold tracking-wider text-accent-text mb-2">
                Fast Online Reservation
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                Book Your Studio Session
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Select your set and duration to receive instant reservation
                confirmation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Set Selection */}
              <div>
                <p className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                  1. Choose Set / Zone
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {STUDIO_SETS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedSet(s.id)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        selectedSet === s.id
                          ? "bg-primary text-primary-foreground border-primary shadow-xs"
                          : "bg-secondary/40 border-border text-foreground hover:border-accent"
                      }`}
                    >
                      <p className="text-xs font-semibold">{s.name}</p>
                      <p
                        className={`text-[10px] mt-0.5 ${selectedSet === s.id ? "text-primary-foreground/75" : "text-muted-foreground"}`}
                      >
                        {s.hourlyRate}
                      </p>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedSet("full-buyout")}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedSet === "full-buyout"
                        ? "bg-primary text-primary-foreground border-primary shadow-xs"
                        : "bg-secondary/40 border-border text-foreground hover:border-accent"
                    }`}
                  >
                    <p className="text-xs font-semibold">Full Studio Buyout</p>
                    <p
                      className={`text-[10px] mt-0.5 ${selectedSet === "full-buyout" ? "text-primary-foreground/75" : "text-muted-foreground"}`}
                    >
                      All 5 Sets Exclusive
                    </p>
                  </button>
                </div>
              </div>

              {/* 2. Duration */}
              <div>
                <p className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                  2. Session Duration
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    {
                      id: "2" as const,
                      label: "2 Hours",
                      desc: "Creator Slot",
                    },
                    { id: "4" as const, label: "4 Hours", desc: "Half-Day" },
                    { id: "8" as const, label: "8 Hours", desc: "Full-Day" },
                  ].map((dur) => (
                    <button
                      key={dur.id}
                      type="button"
                      onClick={() => setDuration(dur.id)}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        duration === dur.id
                          ? "bg-primary text-primary-foreground border-primary shadow-xs"
                          : "bg-secondary/40 border-border text-foreground hover:border-accent"
                      }`}
                    >
                      <p className="text-xs font-semibold">{dur.label}</p>
                      <p
                        className={`text-[10px] mt-0.5 ${duration === dur.id ? "text-primary-foreground/75" : "text-muted-foreground"}`}
                      >
                        {dur.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5"
                  >
                    Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs focus:ring-1 focus:ring-accent"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-slot"
                    className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5"
                  >
                    Time Slot
                  </label>
                  <select
                    id="booking-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs focus:ring-1 focus:ring-accent"
                  >
                    <option value="morning">Morning (9:00 AM – 1:00 PM)</option>
                    <option value="afternoon">
                      Afternoon (2:00 PM – 6:00 PM)
                    </option>
                    <option value="golden">
                      Golden Hour / Evening (5:00 PM – 9:00 PM)
                    </option>
                    <option value="full">Full Day (9:00 AM – 6:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* 4. Production Add-Ons */}
              <div>
                <p className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-2">
                  Optional Production Add-Ons (+₹1,500 each)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    {
                      id: "assistant",
                      label: "Studio Assistant & Lighting Tech",
                    },
                    { id: "hazer", label: "Atmospheric Hazer & Wind Machine" },
                    {
                      id: "paper",
                      label: "Seamless Color Paper Backdrop (9ft)",
                    },
                    {
                      id: "teleprompter",
                      label: "17-inch Executive Teleprompter",
                    },
                  ].map((addon) => {
                    const isChecked = addons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition-colors ${
                          isChecked
                            ? "bg-secondary border-accent text-foreground font-medium"
                            : "bg-card border-border/70 text-muted-foreground hover:border-border"
                        }`}
                      >
                        <span>{addon.label}</span>
                        {isChecked && (
                          <Check className="w-3.5 h-3.5 text-accent-text" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <input
                  type="text"
                  placeholder="Your Name / Brand"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs focus:ring-1 focus:ring-accent"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp Number"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs focus:ring-1 focus:ring-accent"
                />
              </div>

              {/* Price Calculation Summary */}
              <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Estimated Studio Total ({hours} hrs):
                  </p>
                  <p className="text-xl sm:text-2xl font-heading font-bold text-foreground">
                    ₹{totalCost.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="text-right text-[11px] text-muted-foreground">
                  <p>✓ Zero security deposit</p>
                  <p>✓ 100% pre-lit camera ready</p>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Confirm & Request Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation Success Screen */
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-success/20 text-success mx-auto flex items-center justify-center mb-4">
              <Check className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
              Reservation Request Received!
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-6">
              Our studio manager will WhatsApp you within 15 minutes to confirm
              availability and unlock your production access passcode.
            </p>
            <div className="p-4 rounded-2xl bg-secondary/50 border border-border max-w-sm mx-auto text-left text-xs space-y-1.5 mb-6">
              <p>
                <strong>Set:</strong> {selectedSet.toUpperCase()}
              </p>
              <p>
                <strong>Date:</strong> {date}
              </p>
              <p>
                <strong>Duration:</strong> {duration} Hours ({slot})
              </p>
              <p>
                <strong>Estimate:</strong> ₹{totalCost.toLocaleString("en-IN")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium"
            >
              Done & Return to Studio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
