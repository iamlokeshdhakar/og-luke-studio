"use client";

import { Calendar, Menu, MessageSquare, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Navbar2Props {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function Navbar2({ onOpenBooking }: Navbar2Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Curated Sets", href: "#sets" },
    { label: "Studio Amenities", href: "#amenities" },
    { label: "Recent Shoots", href: "#projects" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Client Brands", href: "#clients" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs py-3.5"
          : "bg-white/70 backdrop-blur-xs py-4 sm:py-5 border-b border-slate-100/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo - OG'S LUXE */}
        <Link
          href="/home-2"
          className="group flex items-center gap-3 focus:outline-hidden"
          aria-label="OG'S LUXE Studios Home"
        >
          <div className="w-10 h-10 rounded-full bg-linear-to-tr from-[#5145CD] to-[#7B68EE] flex items-center justify-center text-white shadow-md shadow-[#5145CD]/25 group-hover:scale-105 transition-transform">
            <span className="font-extrabold text-sm tracking-tighter">OG</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-wider text-base text-slate-900 group-hover:text-[#5145CD] transition-colors">
                OG&apos;S LUXE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#5145CD]" />
            </div>
            <span className="text-[10px] tracking-widest text-slate-500 font-semibold uppercase -mt-0.5">
              Architectural Studios
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#5145CD] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#5145CD] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Switcher & Book Stage CTA */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Quick WhatsApp Concierge */}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 transition-colors border border-slate-200/80"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp</span>
          </a>

          {/* Primary CTA Book Stage Button */}
          <button
            type="button"
            onClick={() => onOpenBooking?.("arch-room")}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#5145CD] hover:bg-[#4338CA] text-white text-sm font-bold tracking-wide transition-all duration-200 shadow-md shadow-[#5145CD]/25 hover:shadow-lg hover:shadow-[#5145CD]/35 hover:scale-[1.02] cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book A Stage</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => onOpenBooking?.("arch-room")}
            className="text-xs px-3 py-1.5 rounded-full bg-[#5145CD] text-white font-bold"
          >
            Book
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-3 pb-6 bg-white border-b border-slate-200 shadow-xl space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-[#5145CD]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking?.("arch-room");
              }}
              className="w-full py-3 rounded-full bg-[#5145CD] text-white font-bold text-center shadow-md shadow-[#5145CD]/20 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book A Stage</span>
            </button>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-center text-xs flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
