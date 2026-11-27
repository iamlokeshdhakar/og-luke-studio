"use client";

import { ArrowUpRight, Check, Sparkles } from "lucide-react";

interface PricingSectionProps {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function PricingSection({ onOpenBooking }: PricingSectionProps) {
  const tiers = [
    {
      name: "Hourly Set Hire",
      badge: "Flexible & Quick",
      price: "₹2,499",
      period: "per hour (2-hr min)",
      description:
        "Ideal for creator reels, model tests, quick lookbooks, and solo photographer sessions.",
      features: [
        "Access to 1 booked curated set",
        "Included standard lighting package (Profoto or Nanlite)",
        "Private changing area and rolling rack",
        "High-speed fiber Wi-Fi access",
        "Standard set reset before arrival",
      ],
      popular: false,
      cta: "Book Hourly Slot",
    },
    {
      name: "Half-Day Multi-Set",
      badge: "Most Popular",
      price: "₹8,999",
      period: "4 hours (2 sets)",
      description:
        "Perfect for fashion campaigns, D2C product batches, and commercial video shoots requiring variety.",
      features: [
        "Access to 2 curated sets of your choice",
        "Dual strobe & continuous Aputure fixtures",
        "Full private hair, makeup & green room vanity",
        "Steamer, c-stands, reflectors, and polyboards",
        "Studio assistant support on arrival",
      ],
      popular: true,
      cta: "Book Half-Day Package",
    },
    {
      name: "Full-Day Studio Buyout",
      badge: "Production Teams",
      price: "₹16,999",
      period: "8 hours (all 5 sets)",
      description:
        "Exclusive full-studio privacy for commercial agencies, brand launches, and large film crews.",
      features: [
        "Complete private access to all 5 visual sets",
        "Full overhead motorized DMX grid & cyclorama",
        "Dedicated 3-phase 63A power panels",
        "Private VIP crew lounge & kitchen amenities",
        "Dedicated studio technician on standby",
        "Ground-floor load-in & free parking",
      ],
      popular: false,
      cta: "Reserve Full Buyout",
    },
  ];

  return (
    <section id="pricing" className="section-block relative scroll-mt-20">
      <div className="page-shell">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.2em] text-accent-text mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Rental Rates</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground uppercase mb-4">
            Studio Rates & Packages
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Transparent pricing with zero hidden surcharges. All bookings
            include standard in-house lighting, high-speed Wi-Fi, and clean
            camera-ready sets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 border ${
                tier.popular
                  ? "bg-card border-accent shadow-elevated scale-102 ring-1 ring-accent/30"
                  : "bg-card/60 border-border shadow-soft hover:border-border"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                      tier.popular
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {tier.badge}
                  </span>
                  {tier.popular && (
                    <span className="text-xs text-accent-text font-serif italic">
                      Curated Favorite
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                  {tier.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  {tier.description}
                </p>

                <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-border/80">
                  <span className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
                    {tier.price}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {tier.period}
                  </span>
                </div>

                <div className="space-y-3 mb-8">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-foreground">
                    Inclusions:
                  </p>
                  {tier.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className={`w-full py-3 px-5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  tier.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary-hover shadow-xs"
                    : "border border-border text-foreground hover:bg-secondary"
                }`}
              >
                <span>{tier.cta}</span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
