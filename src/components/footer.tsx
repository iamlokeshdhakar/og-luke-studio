"use client";

import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { BrandMonogram } from "@/components/brand/graphics";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/90 pt-16 pb-12 transition-colors">
      <div className="page-shell">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-border/80">
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <BrandMonogram className="w-9 h-9 text-accent shrink-0" />
                <span className="font-heading font-bold text-2xl tracking-wider text-foreground">
                  OG’S LUXE STUDIOS.
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm mb-6">
                A premium design-led creative studio rental space. Pre-lit
                architectural sets crafted for fashion, video, product
                campaigns, and modern content creation.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 text-muted-foreground">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:text-foreground hover:border-accent transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:text-foreground hover:border-accent transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <polygon
                    points="10 15 15 12 10 9 10 15"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter / X"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:text-foreground hover:border-accent transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:text-foreground hover:border-accent transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Visual Sets (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-xs uppercase font-mono font-semibold tracking-wider text-accent-text mb-4">
              Curated Sets
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
              <li>
                <a
                  href="#sets"
                  className="hover:text-foreground transition-colors"
                >
                  01 / The Arch Room (Warm Arches & Oak)
                </a>
              </li>
              <li>
                <a
                  href="#sets"
                  className="hover:text-foreground transition-colors"
                >
                  02 / Luxe Bouclé Lounge (Living & Lifestyle)
                </a>
              </li>
              <li>
                <a
                  href="#sets"
                  className="hover:text-foreground transition-colors"
                >
                  03 / Natural Light Bay (16ft Daylight Loft)
                </a>
              </li>
              <li>
                <a
                  href="#sets"
                  className="hover:text-foreground transition-colors"
                >
                  04 / The Infinity Cyke (Seamless 180° Stage)
                </a>
              </li>
              <li>
                <a
                  href="#sets"
                  className="hover:text-foreground transition-colors"
                >
                  05 / Editorial Velvet Salon (Moody Jewel)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links & Services (2 cols) */}
          <div className="lg:col-span-2">
            <p className="text-xs uppercase font-mono font-semibold tracking-wider text-accent-text mb-4">
              Studio Quicklinks
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
              <li>
                <a
                  href="#services"
                  className="hover:text-foreground transition-colors"
                >
                  Fashion Shoots
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-foreground transition-colors"
                >
                  D2C Campaigns
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-foreground transition-colors"
                >
                  Hourly & Day Rates
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-foreground transition-colors"
                >
                  Studio Inclusions
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="hover:text-foreground transition-colors"
                >
                  Client Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Contact (3 cols) */}
          <div className="lg:col-span-3">
            <p className="text-xs uppercase font-mono font-semibold tracking-wider text-accent-text mb-4">
              Studio Location & Hours
            </p>
            <div className="space-y-3 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent-text shrink-0 mt-0.5" />
                <span>
                  Plot 42, Creative Arts Quarter, Industrial Loft District,
                  Phase II
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-accent-text shrink-0" />
                <span>Open 7 Days • 7:00 AM – 11:00 PM (24/7 on request)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent-text shrink-0" />
                <a href="tel:+919876543210" className="hover:text-foreground">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent-text shrink-0" />
                <a
                  href="mailto:bookings@ogsluxe.studio"
                  className="hover:text-foreground"
                >
                  bookings@ogsluxe.studio
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} OG’S LUXE STUDIOS. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-foreground cursor-pointer">
              Studio Rules & Conduct
            </span>
            <span className="hover:text-foreground cursor-pointer">
              Cancellation Policy
            </span>
            <span className="hover:text-foreground cursor-pointer">
              Privacy Notice
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
