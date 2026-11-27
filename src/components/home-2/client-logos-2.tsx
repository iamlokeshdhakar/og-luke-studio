"use client";

export function ClientLogos2() {
  const logos = [
    { name: "Nykaa", category: "Beauty & Wellness" },
    { name: "Myntra", category: "Fashion & Apparel" },
    { name: "Cult.fit", category: "Fitness & Lifestyle" },
    { name: "Minimalist", category: "D2C Skincare" },
    { name: "Wakefit", category: "Home & Living" },
    { name: "Supertails", category: "Petcare Brand" },
    { name: "Bombay Shaving Co", category: "Grooming" },
    { name: "Sugar Cosmetics", category: "Color Cosmetics" },
    { name: "Licious", category: "D2C Gourmet" },
    { name: "Mokobara", category: "Travel & Apparel" },
  ];

  return (
    <section
      id="clients"
      className="py-20 sm:py-24 bg-white overflow-hidden border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm font-bold text-slate-700 uppercase tracking-[0.2em]">
            Trusted by 180+ D2C Brands, Production Houses &amp; Creator Agencies
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10 items-center justify-items-center opacity-85">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2.5 text-slate-700 hover:text-[#5145CD] transition-colors duration-200 cursor-pointer group"
            >
              {/* Geometric Brand Emblem Icon */}
              <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-[#5145CD] group-hover:text-white transition-all flex items-center justify-center text-xs font-black shadow-2xs">
                {logo.name.charAt(0)}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#5145CD] transition-colors">
                  {logo.name}
                </span>
                <span className="text-[10px] text-slate-700 font-medium -mt-0.5">
                  {logo.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
