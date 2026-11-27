"use client";

import { CheckCircle2, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";

export function GearLocker2() {
  const gearCategories = [
    {
      title: "Pre-Rigged Cinema Lighting",
      badge: "Zero Rental Fee",
      icon: Zap,
      items: [
        {
          name: "Profoto D2 1000W AirTTL Strobes",
          desc: "1/63,000s freeze action with Air Remote for Sony, Canon & Nikon.",
        },
        {
          name: "Aputure LS 600d Pro Continuous LED",
          desc: "Bowens mount daylight cinema punch with Light Dome 150 & Lantern 90.",
        },
        {
          name: "Nanlite Pavotube II 30X RGB Tubes",
          desc: "Wireless DMX app-controlled creative color washes with honeycomb grids.",
        },
        {
          name: "Profoto 2x3ft & 3x4ft OCF Softboxes",
          desc: "Silver beauty dishes, 5-in-1 collapsible reflectors, and grid diffusers.",
        },
      ],
    },
    {
      title: "Heavy-Duty Grip & Support",
      badge: "In-Studio Standards",
      icon: Layers,
      items: [
        {
          name: 'Avenger & Kupo 40" C-Stands',
          desc: 'Chrome turtle-base C-stands equipped with 40" grip arms and 2.5" grip heads.',
        },
        {
          name: "Heavy Shotbags & Saddle Sandbags",
          desc: "15lb and 25lb safety weights for booms, overhead flags, and light stands.",
        },
        {
          name: "Cardellini & Super Clamps",
          desc: "Junior to baby stand adapters, safety cables, and Matthews Matthellini clamps.",
        },
        {
          name: "Solid Birch Apple Box Sets",
          desc: "Complete 4-piece nesting sets: Full, Half, Quarter, and Pancake heights.",
        },
      ],
    },
    {
      title: "Talent & Hospitality Amenities",
      badge: "All Included",
      icon: ShieldCheck,
      items: [
        {
          name: "Private HMU Suite & Vanity Mirrors",
          desc: "Daylight 5600K high-CRI vanity bulbs, adjustable styling chairs, and power.",
        },
        {
          name: "Commercial Jiffy J-2000 Steamers",
          desc: "Heavy-duty brass boiler garment steamers and heavy chrome rolling racks.",
        },
        {
          name: "Acoustically Silent Climate Control",
          desc: "Chiller-duct HVAC system with zero motor rumble during sound recording.",
        },
        {
          name: "500Mbps Fiber Wi-Fi & Espresso Bar",
          desc: "High-speed wireless tethering, client lounge, and complimentary Nespresso.",
        },
      ],
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#FFFFFF] border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-[#5145CD] text-xs font-bold tracking-wider uppercase border border-indigo-100 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complimentary Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            The Pre-Loaded Studio Gear Locker
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            No unexpected equipment rental line-items. Every booking includes
            our fleet of Profoto strobes, Aputure cinema LEDs, Kupo grip, and
            HMU suites free of charge.
          </p>
        </div>

        {/* 3 Columns Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gearCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="bg-slate-50/70 rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Category Top Pill */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#5145CD] shadow-2xs group-hover:bg-[#5145CD] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-100/70 text-[#5145CD]">
                      {cat.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-5">
                    {cat.title}
                  </h3>

                  {/* List */}
                  <div className="space-y-4">
                    {cat.items.map((item) => (
                      <div key={item.name} className="space-y-1">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span className="text-sm font-bold text-slate-800 leading-snug">
                            {item.name}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 pl-6 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer status */}
                <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Status: Ready In-Studio</span>
                  <span className="text-emerald-600 font-bold">100% Free</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
