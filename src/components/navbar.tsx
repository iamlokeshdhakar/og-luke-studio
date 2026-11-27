"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Menu,
  Moon,
  PhoneCall,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenBooking?: (defaultSetId?: string) => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    setIsDark(document.documentElement.classList.contains("dark"));
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    setIsDark(nextDark);
    try {
      localStorage.setItem("og_theme", nextDark ? "dark" : "light");
    } catch {
      // ignore
    }
  };

  const navLinks = [
    { label: "Home", href: "#top" },
    { label: "Curated Sets", href: "#sets" },
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Reviews", href: "#reviews" },
  ];

  return (
    <header className="sticky top-3 sm:top-5 z-50 w-full px-3 sm:px-6 transition-all duration-300">
      <div
        className={`mx-auto max-w-6xl rounded-full px-3.5 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 flex items-center justify-between border ${
          scrolled
            ? "bg-card/90 backdrop-blur-xl border-border shadow-elevated"
            : "bg-card/75 backdrop-blur-md border-border/80 shadow-soft"
        }`}
      >
        {/* Brand Logo Pill */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label="OG'S LUXE Studios - Home"
        >
          <div className="flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary text-primary-foreground font-heading tracking-wider text-xs sm:text-sm font-bold transition-transform duration-200 group-hover:scale-105 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>OG’S LUXE.</span>
          </div>
          {/* <span className="hidden md:inline-block text-[11px] font-sans uppercase tracking-[0.2em] text-muted-foreground font-semibold">
            Rental Studio
          </span> */}
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs uppercase tracking-wider font-medium text-muted-foreground"
        >
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-3 py-1.5 rounded-full transition-all duration-200 hover:text-foreground hover:bg-secondary/70 ${
                idx === 0 ? "text-foreground font-semibold" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Link to Home 2 */}
          <Link
            href="/home-2"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-linear-to-r from-indigo-500/10 to-purple-500/15 text-indigo-700 dark:text-indigo-300 hover:from-indigo-500/20 hover:to-purple-500/25 border border-indigo-200/60 dark:border-indigo-500/30 transition-all shadow-xs"
            title="Explore Home 2 Design"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5145CD]" />
            <span className="hidden sm:inline">Home 2 (New)</span>
            <span className="sm:hidden">H2</span>
          </Link>

          {/* Quick Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark/light theme"
            className="p-2 sm:p-2.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-accent" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Quick Phone / WhatsApp Direct */}
          <a
            href="tel:+919876543210"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-border text-xs text-foreground hover:bg-secondary/70 transition-colors font-medium"
          >
            <PhoneCall className="w-3.5 h-3.5 text-accent-text" />
            <span>Inquiries</span>
          </a>

          {/* Primary CTA Book Set */}
          <button
            type="button"
            onClick={() => onOpenBooking?.()}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-medium transition-all duration-200 hover:bg-primary-hover shadow-xs active:scale-95"
          >
            <span>Book A Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-full border border-border text-foreground hover:bg-secondary transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mx-auto max-w-6xl mt-2 p-4 rounded-3xl bg-card/95 backdrop-blur-xl border border-border shadow-elevated transition-all animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-border flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking?.();
                }}
                className="w-full py-3 rounded-2xl bg-primary text-primary-foreground font-medium text-sm text-center flex items-center justify-center gap-2"
              >
                <span>Book A Studio Set Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+919876543210"
                className="w-full py-2.5 rounded-2xl border border-border text-foreground font-medium text-xs text-center flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-accent-text" />
                <span>Call Studio Concierge: +91 98765 43210</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
