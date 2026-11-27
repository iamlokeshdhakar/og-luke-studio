export interface LightingMode {
  id: "daylight" | "golden-hour" | "editorial-flash" | "moody-neon";
  label: string;
  iconName: string;
  overlayClass: string;
  glowColor: string;
  description: string;
}

export interface StudioSet {
  id: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  categoryTag:
    | "fashion"
    | "creator"
    | "daylight"
    | "cyclorama"
    | "editorial"
    | "loft";
  dimensions: string;
  areaSqFt: number;
  ceiling: string;
  lightingType: string;
  maxCrew: string;
  hourlyRate: string;
  hourlyRateNum: number;
  description: string;
  longDescription: string;
  accentColor: string;
  image: string;
  galleryImages: string[];
  includedGear: string[];
  bestUse: string[];
  powerSpecs: string;
  floorPlanNote: string;
}

export const LIGHTING_MODES: LightingMode[] = [
  {
    id: "daylight",
    label: "Daylight Diffused",
    iconName: "Sun",
    overlayClass: "mix-blend-soft-light bg-sky-200/15",
    glowColor: "#7dd3fc",
    description: "5600K balanced natural daylight with silk diffusion panels.",
  },
  {
    id: "golden-hour",
    label: "Golden Sunset",
    iconName: "SunMedium",
    overlayClass: "mix-blend-color-burn bg-amber-500/20",
    glowColor: "#f59e0b",
    description:
      "3200K warm directional backlight mimicking late afternoon sun.",
  },
  {
    id: "editorial-flash",
    label: "High-Contrast Flash",
    iconName: "Zap",
    overlayClass: "contrast-125 saturate-110",
    glowColor: "#ffffff",
    description:
      "Sharp, punchy Profoto strobes with silver beauty dish highlights.",
  },
  {
    id: "moody-neon",
    label: "Cyber / Moody RGB",
    iconName: "Sparkles",
    overlayClass: "mix-blend-color-dodge bg-purple-700/25",
    glowColor: "#a855f7",
    description:
      "Dual-tone Nanlite saturated hues for music video & edgy reels.",
  },
];

export const STUDIO_SETS: StudioSet[] = [
  {
    id: "arch-room",
    number: "01",
    name: "The Arch Room",
    tagline: "Signature Architectural Arches & Fluted Oak Slats",
    category: "High Fashion & Editorial",
    categoryTag: "fashion",
    dimensions: "32ft × 24ft (768 sq ft)",
    areaSqFt: 768,
    ceiling: "14ft Height",
    lightingType: "East Daylight + Profoto Grid",
    maxCrew: "15 Crew Members",
    hourlyRate: "₹2,799 / hr",
    hourlyRateNum: 2799,
    description:
      "Our flagship architectural environment with continuous curved plaster arches, warm fluted oak slats, statement pedestal furniture, and ambient golden-hour directional light.",
    longDescription:
      "Engineered specifically for luxury fashion houses, haute couture lookbooks, and high-end beauty campaigns. The Arch Room combines sculpted Venetian plaster arches with modular solid fluted oak backdrops that can be rearranged in minutes.",
    accentColor: "from-amber-500/20 via-orange-400/10 to-transparent",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    ],
    includedGear: [
      "2x Profoto D2 1000Ws Strobes with Air Remote",
      "Aputure 600d Pro Continuous Light with Light Dome 150",
      "Full Set of Oak & Travertine Pedestals (5 Heights)",
      "Arched Full-Length Venetian Dressing Mirror",
      "Heavy-Duty Rolling Wardrobe Rack & Jiffy Steamer",
    ],
    bestUse: [
      "Fashion Lookbooks",
      "Beauty Editorials",
      "Brand Campaigns",
      "Viral Reels & Shorts",
    ],
    powerSpecs: "32A dedicated distribution board with 4 overhead drop cables",
    floorPlanNote:
      "Direct access to Hair & Makeup Suite #1 without entering common corridor",
  },
  {
    id: "luxe-lounge",
    number: "02",
    name: "Luxe Bouclé Lounge",
    tagline: "Curated Sculptural Seating & Mid-Century Warmth",
    category: "Lifestyle & Creator Content",
    categoryTag: "creator",
    dimensions: "28ft × 20ft (560 sq ft)",
    areaSqFt: 560,
    ceiling: "12ft Height",
    lightingType: "Soft Ambient + Nanlite RGB Tubes",
    maxCrew: "12 Crew Members",
    hourlyRate: "₹2,499 / hr",
    hourlyRateNum: 2499,
    description:
      "An upscale editorial living set featuring organic curved bouclé sofas, raw travertine coffee tables, styled art books, and rich textured rugs for effortless lifestyle luxury.",
    longDescription:
      "The ultimate creator and executive studio environment. Crafted for founder interviews, high-profile podcasts, luxury D2C unboxings, and intimate conversational reels. Zero setup time required; every angle is framed to perfection.",
    accentColor: "from-emerald-500/20 via-teal-400/10 to-transparent",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85",
    ],
    includedGear: [
      "Custom 8-Seater Curved Bouclé Statement Sofa",
      "2x Nanlite Pavotube II 30X RGB Tubes with Grid",
      "Aputure Lantern 90 Softbox Overhead Setup",
      "Wireless Audio Lapel Ready & Acoustic Foam Hidden Lining",
      "Curated Ceramic Decor, Travertine Tables & Art Books",
    ],
    bestUse: [
      "Founder Interviews",
      "Podcast & Video Talk",
      "Luxury D2C Products",
      "Lifestyle Portfolios",
    ],
    powerSpecs:
      "Clean sine-wave power line dedicated for sensitive audio equipment",
    floorPlanNote: "Dual acoustic entry doors with acoustic STC rating of 48dB",
  },
  {
    id: "natural-light-bay",
    number: "03",
    name: "Natural Light Bay",
    tagline: "16ft Floor-To-Ceiling Industrial Daylight Loft",
    category: "Clean E-Commerce & Skincare",
    categoryTag: "daylight",
    dimensions: "36ft × 26ft (936 sq ft)",
    areaSqFt: 936,
    ceiling: "16ft Height",
    lightingType: "All-Day Natural South Daylight",
    maxCrew: "20 Crew Members",
    hourlyRate: "₹2,599 / hr",
    hourlyRateNum: 2599,
    description:
      "Drenched in natural diffused sunlight from morning to sunset. Features polished concrete floors, flowing sheer linen diffusion curtains, and raw textured plaster backdrops.",
    longDescription:
      "An authentic industrial daylight loft with 36 continuous linear feet of south-facing steel casement windows. Fitted with motorized double-layered linen sheers and motorized 100% blackouts for instant lighting transition.",
    accentColor: "from-blue-400/20 via-sky-300/10 to-transparent",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=85",
    ],
    includedGear: [
      "Floor-To-Ceiling Sheer & Blackout Drapes (Motorized)",
      "4x 8x8 Matthews V-Flats (Reversible Black/White)",
      "4x Avenger Heavy-Duty C-Stands & Boom Arms",
      "Heavy-Duty Rolling Wardrobe Racks & Changing Screen",
      "Full Product Still Life Table with Translucent Plexi",
    ],
    bestUse: [
      "Skincare & Cosmetics",
      "Clean E-Commerce Catalogues",
      "Natural Light Portraits",
      "Summer Lookbooks",
    ],
    powerSpecs: "Standard 16A outlets distributed every 6 feet along perimeter",
    floorPlanNote:
      "Direct double-door freight access for furniture and oversized gear",
  },
  {
    id: "infinity-cyke",
    number: "04",
    name: "The Infinity Cyke",
    tagline: "180° Seamless White Cyclorama with Motorized Truss",
    category: "Commercial & Video Production",
    categoryTag: "cyclorama",
    dimensions: "40ft × 30ft (1,200 sq ft)",
    areaSqFt: 1200,
    ceiling: "18ft Height",
    lightingType: "Overhead DMX RGB Grid + Full Blackout",
    maxCrew: "25 Crew Members",
    hourlyRate: "₹3,299 / hr",
    hourlyRateNum: 3299,
    description:
      "Heavy-duty production stage with a pristine 2-wall curved infinity cove. Equipped with high-amperage 3-phase power, overhead motorized truss, and full acoustic sound treatment.",
    longDescription:
      "Our largest soundstage engineered for major agency television commercials, music videos, and dynamic fashion stunts. The curved floor-to-wall cove is freshly painted prior to major bookings and allows complete 360-degree freedom.",
    accentColor: "from-purple-500/20 via-indigo-400/10 to-transparent",
    image:
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85",
    ],
    includedGear: [
      "Motorized Overhead DMX Lighting Grid with iPad Control",
      "3-Phase 63A Power Distribution with Camlock Breakouts",
      "Acoustic Sound Absorption Treatment (Reverb Time < 0.3s)",
      "High-Velocity Wind Machine & Hazer Permitted Stage",
      "Green Screen Chroma Key 20ft Drop Curtain Available",
    ],
    bestUse: [
      "TV Commercials",
      "Music Videos",
      "High-Movement Fashion",
      "Automotive & Large Product",
    ],
    powerSpecs: "3-Phase 415V 63A industrial inlet + 10x 16A domestic drops",
    floorPlanNote:
      "Roll-up ground floor shutter allowing vehicles and motorcycles to drive inside",
  },
  {
    id: "editorial-salon",
    number: "05",
    name: "Editorial Velvet Salon",
    tagline: "Deep Jewel Emerald Drapes, Gilt Mirrors & Spotlights",
    category: "Dramatic Fashion & Glamour",
    categoryTag: "editorial",
    dimensions: "24ft × 22ft (528 sq ft)",
    areaSqFt: 528,
    ceiling: "12ft Height",
    lightingType: "Fresnel Spotlights & Snoot Accents",
    maxCrew: "10 Crew Members",
    hourlyRate: "₹2,699 / hr",
    hourlyRateNum: 2699,
    description:
      "A dramatic, moody art-deco salon featuring rich emerald velvet drapery, gilded vintage floor mirrors, checkered parquet details, and high-contrast editorial beam lighting.",
    longDescription:
      "Designed for evocative high-fashion, vintage luxury jewellery, and cinematic music films. The room features dark emerald walls, antique gilded mirrors sourced from French flea markets, and precision beam snoot lights for dramatic chiaroscuro effects.",
    accentColor: "from-rose-500/20 via-pink-400/10 to-transparent",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
    ],
    includedGear: [
      "2x Arri 650W Fresnel Spotlights with Barn Doors",
      "Antique French Gilt Wall & 7ft Standing Leaner Mirrors",
      "Heavyweight Emerald Velvet Drapes on Ceiling Rail System",
      "Vintage Velvet Armchairs, Marble Pedestals & Brass Props",
      "Aputure Spotlight Mount with Gobo Pattern Projection",
    ],
    bestUse: [
      "Magazine Covers",
      "Jewellery & High Glamour",
      "Cinematic Music Reels",
      "Fine Art Portraits",
    ],
    powerSpecs:
      "Dedicated dimmer circuits for tungsten and tungsten-halogen fixtures",
    floorPlanNote: "Complete light blackout capability with zero street spill",
  },
  {
    id: "brutalist-loft",
    number: "06",
    name: "Brutalist Concrete Loft",
    tagline: "Textured Concrete Monoliths & Fluted Glass Partitions",
    category: "Streetwear & Contemporary D2C",
    categoryTag: "loft",
    dimensions: "34ft × 28ft (952 sq ft)",
    areaSqFt: 952,
    ceiling: "15ft Height",
    lightingType: "Directional Tungsten + Kino Flo Banks",
    maxCrew: "18 Crew Members",
    hourlyRate: "₹2,899 / hr",
    hourlyRateNum: 2899,
    description:
      "A raw, minimalist architectural space featuring board-formed concrete monoliths, movable fluted glass panels, polished grey micro-cement flooring, and sharp industrial geometry.",
    longDescription:
      "The choice environment for progressive streetwear brands, footwear drops, luxury tech hardware, and contemporary menswear. Its textural concrete walls create instant architectural edge with zero digital post-production needed.",
    accentColor: "from-zinc-500/20 via-neutral-400/10 to-transparent",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    ],
    includedGear: [
      "2x Kino Flo 4Bank Select Daylight/Tungsten Fixtures",
      "3x Modular Textured Concrete Cube Plinths & Columns",
      "Movable 8ft × 4ft Ribbed Fluted Glass Divider Panels",
      "Heavy Steel Heavy Duty C-Stands & Grip Clamps",
      "Industrial Matte Black Rolling Cart for Monitors & Laptops",
    ],
    bestUse: [
      "Streetwear Lookbooks",
      "Sneaker & Footwear Releases",
      "Tech & Luxury Gadgets",
      "Editorial Brand Identity",
    ],
    powerSpecs:
      "Dual 32A distribution drops with integrated cable floor channels",
    floorPlanNote:
      "Open layout with zero structural pillar obstructions across 950 sq ft",
  },
];
