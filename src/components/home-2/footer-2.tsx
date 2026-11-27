"use client";

import { ArrowUp, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";

export function Footer2() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const setLinks = [
    { label: "The Arch Room (Fashion & Editorial)", href: "#sets" },
    { label: "Natural Light Bay (Skincare & Beauty)", href: "#sets" },
    { label: "Luxe Bouclé Lounge (Podcasts & Talks)", href: "#sets" },
    { label: "The Infinity Cyke (180° Cyclorama)", href: "#sets" },
  ];

  const infoLinks = [
    { label: "Studio Amenities & HMU", href: "#amenities" },
    { label: "Recent Productions", href: "#projects" },
    { label: "Creator Reviews", href: "#testimonials" },
    { label: "Client Brands", href: "#clients" },
  ];

  return (
    <footer className="bg-[#07091A] text-white border-t border-white/10 pt-16 sm:pt-20 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-tr from-[#5145CD] to-[#7B68EE] flex items-center justify-center text-white shadow-md">
                <span className="font-extrabold text-sm tracking-tighter">
                  OG
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold tracking-wider text-xl text-white">
                  OG&apos;S LUXE<span className="text-[#5145CD]">.</span>
                </span>
                <span className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase -mt-0.5">
                  Architectural Studios
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-sm font-light leading-relaxed">
              Bengaluru&apos;s premier camera-ready architectural studio rental
              space. Six curated visual environments, pre-rigged Profoto cinema
              lighting, and zero setup friction.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Inquiries</span>
              </a>
            </div>
          </div>

          {/* Sets Navigation */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block">
              Curated Stages
            </span>
            <div className="flex flex-col space-y-2">
              {setLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Studio Info & Back to Top */}
          <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block mb-2">
                Production Info
              </span>
              <div className="flex flex-col space-y-2">
                {infoLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Social Icons & Back to Top */}
            <div className="pt-4 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#5145CD] hover:text-white transition-all"
                aria-label="Instagram"
              >
                <span className="sr-only">Instagram</span>
                <svg
                  className="w-4 h-4 fill-none stroke-current"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#5145CD] hover:text-white transition-all"
                aria-label="X (Twitter)"
              >
                <span className="sr-only">X (Twitter)</span>
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-900 flex items-center justify-center transition-all ml-auto cursor-pointer"
                aria-label="Back to Top"
                title="Back to Top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between text-xs text-slate-400 gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-indigo-400" />
              <span>+91 98765 43210</span>
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span>booking@ogsluxe.studio</span>
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>
                Indiranagar / Koramangala Creative Corridor, Bengaluru
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-indigo-400 hover:underline font-semibold"
            >
              Home 1
            </Link>
            <span>•</span>
            <Link
              href="/home-3"
              className="text-emerald-400 hover:underline font-semibold"
            >
              Home 3
            </Link>
            <span>•</span>
            <span>© 2026 OG&apos;S LUXE Studios. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
