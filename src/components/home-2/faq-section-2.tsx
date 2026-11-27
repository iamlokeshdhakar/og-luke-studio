"use client";

import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { useState } from "react";

export function FaqSection2() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is included in the base studio dry hire rate?",
      a: "Every booking includes complete private access to your reserved stage, all curated furniture shown in the listing, pre-rigged Profoto D2 strobes or Aputure continuous LEDs, high-speed 500Mbps Wi-Fi, silent-chiller air conditioning, private hair & makeup dressing room, commercial Jiffy garment steamers, heavy-duty rolling racks, and clean power drops.",
    },
    {
      q: "Does setup and teardown happen within our booked hours?",
      a: "Yes. In accordance with professional studio industry standards, your booking window covers your total time on site — from initial load-in and equipment staging to final pack-up. We recommend reserving the final 15–20 minutes of your session for wrapping cables and gear.",
    },
    {
      q: "Can we move furniture and props between different sets?",
      a: "Yes! Small pedestals, acrylic blocks, accent chairs, and styling decor may be repositioned within your booked stage. Large statement pieces (such as the curved 8-seater bouclé sofa or solid travertine tables) can be moved with assistance from our on-site studio manager to prevent floor scuffs.",
    },
    {
      q: "Is the studio suitable for video production with clean live audio?",
      a: "Yes. Our facility is engineered with dual acoustic entry doors (STC 48dB rating), silent-duct chiller climate control, and clean sine-wave isolated power circuits for sensitive wireless audio receivers. The Luxe Bouclé Lounge is acoustically tuned specifically for podcasts and founder dialogue.",
    },
    {
      q: "What is the maximum crew and guest capacity per set?",
      a: "Depending on the stage, capacity ranges from 12 attendees (Luxe Bouclé Lounge) to 25 crew members (The Infinity Cyke). If you are planning an extended agency commercial or celebrity shoot with a larger entourage, please notify our concierge so we can arrange private hospitality staging.",
    },
    {
      q: "What is your rescheduling and cancellation policy?",
      a: "You may reschedule your shoot free of charge with at least 48 hours notice prior to your call time. Cancellations made 7+ days in advance receive a 100% refund. For custom multi-day brand campaign shoots, our concierge team coordinates flexible backup holding dates.",
    },
    {
      q: "Can we drive vehicles or load oversized props directly inside?",
      a: "Yes! The Infinity Cyke soundstage features a ground-floor roll-up shutter and double-width freight corridor, enabling direct drive-in access for automobiles, motorcycles, and oversized commercial set constructions.",
    },
    {
      q: "What electrical power is available for high-draw lighting fixtures?",
      a: "The Infinity Cyke is fitted with a 3-Phase 415V 63A industrial power distribution board plus 10x 16A domestic drops. All other stages provide standard 16A and 32A distribution drops with integrated cable floor channels to keep your set clutter-free and safe.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-24 sm:py-32 bg-white border-b border-slate-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-[#5145CD] text-xs font-bold tracking-wider uppercase border border-indigo-100 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Studio Operational Clarity</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            Transparent policies, inclusions, and technical specifications
            before you step onto stage.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl transition-all border ${
                  isOpen
                    ? "bg-slate-50/80 border-[#5145CD]/30 shadow-md ring-1 ring-[#5145CD]/10"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                >
                  <span
                    className={`font-bold text-base sm:text-lg transition-colors ${
                      isOpen ? "text-[#5145CD]" : "text-slate-900"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-[#5145CD] text-white rotate-180"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-200/60 mt-1">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Direct Help Box */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-indigo-50/70 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-bold text-slate-900 text-base">
              Have a specific equipment or load-in question?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Our studio concierge is active 7 days a week on WhatsApp to assist
              with custom call sheets.
            </p>
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all hover:scale-105 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
