"use client";

import { Clock, Sparkles, SunMedium, Zap } from "lucide-react";
import { ArchMotif } from "@/components/brand/graphics";

export function AboutSection() {
  const stats = [
    { value: "5,000+", label: "Square Feet", sub: "Production Floor Space" },
    { value: "5", label: "Curated Sets", sub: "Camera-Ready Environments" },
    {
      value: "1,500+",
      label: "Shoots Hosted",
      sub: "Fashion, D2C & Creator Campaigns",
    },
    { value: "0 Min", label: "Setup Friction", sub: "Pre-Lit & Pre-Styled" },
  ];

  const highlights = [
    {
      icon: SunMedium,
      title: "Diffused Daylight & Pro Flash",
      description:
        "Every set is acoustically planned and balanced with natural east-to-south window daylight plus included Profoto and Aputure fixtures.",
    },
    {
      icon: Zap,
      title: "Commercial Heavy Power",
      description:
        "Equipped with dedicated 3-phase 63A distribution panels, overhead cable grids, and backup generator support for zero power interruption.",
    },
    {
      icon: Sparkles,
      title: "Hair, Makeup & Dressing Suites",
      description:
        "Dedicated private vanities with 5400K daylight LED mirrors, dual styling chairs, heavy-duty garment steamers, and privacy curtains.",
    },
    {
      icon: Clock,
      title: "24/7 Flexible Creator Slots",
      description:
        "Early morning sunrise shoots, midday fashion batches, or overnight music video productions — book hourly or full-day buyouts.",
    },
  ];

  return (
    <section id="about" className="section-block relative scroll-mt-20">
      <div className="page-shell">
        <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-card border border-border p-6 sm:p-10 md:p-14 shadow-soft overflow-hidden">
          {/* Subtle Decorative Arch Graphic Background */}
          <ArchMotif className="absolute -right-16 -bottom-16 w-80 h-96 opacity-10 pointer-events-none text-accent" />

          {/* Heading Row */}
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-[0.2em] text-accent-text mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Who We Are</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground uppercase mb-6">
              About Us
            </h2>
            <p className="text-base sm:text-lg text-foreground font-sans leading-relaxed mb-4">
              <strong>OG’S LUXE Studios</strong> is a cutting-edge creative
              rental studio that seamlessly blends architectural design,
              high-end production lighting, and effortless creator convenience.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              We built this studio around one simple belief: creators and brands
              shouldn’t spend two hours moving furniture and styling a blank
              hall. We merchandise five distinct, camera-ready visual
              environments under one roof — so you can walk in with your camera,
              flip the switch, and start producing immediately.
            </p>
          </div>

          {/* Metrics / Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-secondary/50 border border-border/80 flex flex-col justify-between"
              >
                <p className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-2">
                  {stat.value}
                </p>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-foreground uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {stat.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Core Feature Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 flex items-start gap-4 hover:border-accent/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0 text-accent-text">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
