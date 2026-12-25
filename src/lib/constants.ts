export interface OwnerProfileData {
  id: string;
  name: string;
  designation: string;
  bio: string;
  photoUrl: string;
  isPlaceholder: boolean;
  email?: string;
  phone?: string;
}

export interface CategorySeed {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  highlights: string[];
  whatsappMessage: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductSeed {
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  specifications: { label: string; value: string }[];
  images: string[];
  featured: boolean;
  isActive: boolean;
  isIllustrative: boolean;
}

export interface GallerySeed {
  title: string;
  categorySlug: string;
  categoryName: string;
  image: string;
  description: string;
  isSample: boolean;
}

/**
 * Verified details extracted from the official business letterhead
 * (Sahoo Interior format.pdf). Fields missing from the letterhead use
 * clearly labelled editable placeholders editable inside the Admin Dashboard.
 */
export const DEFAULT_BUSINESS_SETTINGS = {
  businessName: "SAHOO INTERIOR SOLUTION",
  shortTagline: "Complete Interior & Home Improvement Solutions",
  address:
    "Plot No-2355, Jalasarapur, Po-Kuanpal, P/S-Tahasil, Mahanga, Cuttack, Odisha - 754204",
  city: "Cuttack",
  state: "Odisha",
  postalCode: "754204",
  country: "India",
  phonePrimary: "8249424285",
  phoneSecondary: "8847881009",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918249424285",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  businessHours: "Monday – Saturday: Update timings in Admin Settings",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=20.5868889,86.1706667&z=16&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/place/20%C2%B035'12.8%22N+86%C2%B010'14.4%22E/@20.586886,86.1680851,815m/data=!3m1!1e3!4m4!3m3!8m2!3d20.5868889!4d86.1706667?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  gstNumber: "21DPKPS5355J1ZI",
  panNumber: "DPKPS5355J",
  socialLinks: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
  ownerProfiles: [
    {
      id: "owner-1",
      name: "Bijay Kumar Sahoo",
      designation: "Owner / Authorized Signatory (Update in Admin)",
      bio: "Add a short biography detailing experience, approach to customer service, and specialization at Sahoo Interior Solution via the Admin Dashboard.",
      photoUrl: "",
      isPlaceholder: false,
      phone: "8249424285",
    },
    {
      id: "owner-2",
      name: "[Owner 2 Name — Update in Admin]",
      designation: "[Co-Owner Designation — Update in Admin]",
      bio: "Upload the second owner's real photograph, name, designation, and short biography from the Admin Dashboard. No placeholder portrait is used to preserve authenticity.",
      photoUrl: "",
      isPlaceholder: true,
      phone: "8847881009",
    },
  ] as OwnerProfileData[],
  seo: {
    defaultTitle:
      "Sahoo Interior Solution | Plywood, Laminates, Paints, WPC Doors, Aluminium & CCTV in Cuttack, Odisha",
    defaultDescription:
      "Sahoo Interior Solution in Mahanga, Cuttack, Odisha offers plywood, laminates, interior paints, melamine polish, WPC doors & windows, aluminium works, electrical products, PVC plumbing pipes, CCTV installation, and Civil Work for residential exteriors.",
    keywords: [
      "Interior solutions Cuttack",
      "Plywood shop near me",
      "Plywood and laminate shop Mahanga",
      "Aluminium works Cuttack",
      "WPC doors and windows Odisha",
      "Melamine polish services",
      "Electrical products shop",
      "PVC water pipes plumbing materials",
      "CCTV installation services Cuttack",
      "Civil Work Cuttack Odisha",
      "House exterior design and compound wall",
      "Gate grill roof waterproofing terrace work",
      "Interior materials shop Odisha",
    ],
    ogImage: "/images/hero-interior.jpg",
  },
};

export const DEFAULT_CATEGORIES: CategorySeed[] = [
  {
    name: "Interior Solutions",
    slug: "interior-solutions",
    shortDescription:
      "End-to-end interior material supply and practical home improvement planning.",
    description:
      "From residential renovations to new home build-outs, Sahoo Interior Solution coordinates core interior materials, woodwork finishes, partitions, lighting components, and fittings under one roof in Mahanga, Cuttack.",
    image: "/images/cat-interior-solutions.jpg",
    highlights: [
      "Residential & commercial interior material sourcing",
      "Coordinated wood, paint, door, and hardware selection",
      "Practical room-by-room material estimation support",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your interior solutions. Please share details and consultation options.",
    sortOrder: 1,
    isActive: true,
  },
  {
    name: "Colours and Paints",
    slug: "colours-and-paints",
    shortDescription:
      "Interior emulsions, exterior weather coatings, primers, putty, and finish tools.",
    description:
      "Explore curated matte, satin, and sheen colour collections along with wall putty, moisture-resistant primers, exterior coatings, and painting accessories suited for Indian climates.",
    image: "/images/cat-paints-colours.svg",
    highlights: [
      "Interior & exterior emulsions in wide colour shades",
      "Wall putty, primers & damp-proofing undercoats",
      "Brushes, rollers, masking tapes & application accessories",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your colours and paints. Please share available brands, shade options, and prices.",
    sortOrder: 2,
    isActive: true,
  },
  {
    name: "Plywood",
    slug: "plywood",
    shortDescription:
      "Commercial, BWR, and BWP marine-grade plywood, blockboards, and flush doors.",
    description:
      "Reliable sheet materials for modular kitchens, wardrobes, beds, TV units, and office furniture. Available across standard thicknesses and grades suited to dry and moisture-prone rooms.",
    image: "/images/cat-plywood.svg",
    highlights: [
      "MR, BWR & BWP grade plywood options",
      "Blockboards, shuttering ply & flush door cores",
      "Standard thicknesses from 6mm to 19mm",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your plywood products. Please share the available grades, thicknesses, and price.",
    sortOrder: 3,
    isActive: true,
  },
  {
    name: "Laminates",
    slug: "laminates",
    shortDescription:
      "Wood-grain, matte, glossy, textured, and solid-colour decorative laminates.",
    description:
      "Transform cabinets, wardrobes, study desks, and wall paneling with durable high-pressure laminate sheets in contemporary wood tones, subtle solids, stone textures, and anti-fingerprint matte surfaces.",
    image: "/images/cat-laminates.svg",
    highlights: [
      "0.8mm & 1mm decorative HPL laminate sheets",
      "Matte, suede, synchronized wood-grain & gloss finishes",
      "Inner liner laminates for clean wardrobe interiors",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your decorative laminates. Please share catalogue options and sheet prices.",
    sortOrder: 4,
    isActive: true,
  },
  {
    name: "Decorative Materials (Deco)",
    slug: "decorative-materials",
    shortDescription:
      "Fluted wall panels, charcoal louvers, veneers, trims, and accent surfaces.",
    description:
      "Elevate feature walls, reception backdrops, TV panels, and foyers with architectural decorative materials including fluted panels, PVC/WPC louvers, decorative trims, and interior mouldings.",
    image: "/images/cat-deco-materials.svg",
    highlights: [
      "Fluted wood-tone & charcoal louver panels",
      "Wall cladding sheets & edge profile trims",
      "Accent surface materials for living rooms & offices",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your decorative materials (Deco panels, louvers, trims). Please share details and rates.",
    sortOrder: 5,
    isActive: true,
  },
  {
    name: "Melamine Polish",
    slug: "melamine-polish",
    shortDescription:
      "Wood sealers, melamine gloss/matte finishes, stains, and polishing consumables.",
    description:
      "Protect and highlight natural wood grain on doors, beds, dining tables, and teak furniture with quality wood stains, sanding sealers, melamine top coats, thinners, and finishing materials.",
    image: "/images/cat-melamine-polish.svg",
    highlights: [
      "Glossy and matte melamine top coats",
      "Wood sealers, stains & surface preparation supplies",
      "Finish options for teak, sal & veneer surfaces",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your melamine polish products and services. Please share details and pricing.",
    sortOrder: 6,
    isActive: true,
  },
  {
    name: "WPC Doors and Windows",
    slug: "wpc-doors-and-windows",
    shortDescription:
      "Termite-resistant, water-resistant WPC doors, frames (chaukhats), and windows.",
    description:
      "Modern wood-polymer composite doors and door frames engineered for durability in humid and coastal climates. Ideal for bathrooms, kitchens, bedrooms, and main interior doorways.",
    image: "/images/cat-wpc-doors.svg",
    highlights: [
      "Moisture- & termite-resistant WPC solid door frames",
      "Smooth, fluted & designer laminated door shutters",
      "Low-maintenance frames suitable for bathroom & wet areas",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your WPC doors and windows. Please share sizes, designs, and pricing.",
    sortOrder: 7,
    isActive: true,
  },
  {
    name: "Aluminium Works",
    slug: "aluminium-works",
    shortDescription:
      "Sliding windows, glass partitions, modular frames, and aluminium fabrication.",
    description:
      "Clean, corrosion-resistant aluminium windows, sliding glass doors, office partitions, ventilator frames, and custom fabrication tailored to residential and commercial openings.",
    image: "/images/cat-aluminium-works.svg",
    highlights: [
      "Powder-coated & anodized sliding window systems",
      "Glass partitions, doors & balcony enclosures",
      "Durable hardware rollers, locks & mesh options",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your aluminium works (windows, doors, partitions). Please share details and quotation info.",
    sortOrder: 8,
    isActive: true,
  },
  {
    name: "Electrical Products and Services",
    slug: "electrical-products-and-services",
    shortDescription:
      "Modular switches, LED lights, wires, MCBs, conduits, and electrical hardware.",
    description:
      "Complete electrical supplies for safe home wiring and modern interior lighting — including insulated copper wires, modular switch plates, concealed boxes, distribution boards, ceiling LEDs, and fixtures.",
    image: "/images/cat-electrical.svg",
    highlights: [
      "Modular switches, sockets & protective MCB/DB units",
      "Warm & cool LED panels, cove strips & downlights",
      "Conduit pipes, wiring essentials & accessories",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your electrical products and services. Please share availability and pricing.",
    sortOrder: 9,
    isActive: true,
  },
  {
    name: "PVC and Water Pipes / Plumbing Materials",
    slug: "pvc-and-plumbing-materials",
    shortDescription:
      "PVC, CPVC, UPVC pipes, water fittings, valves, elbows, and bathroom plumbing.",
    description:
      "Dependable plumbing and drainage materials for kitchens, bathrooms, overhead tanks, and residential water lines — featuring pressure-rated pipes, couplers, valves, traps, and sealants.",
    image: "/images/cat-plumbing.svg",
    highlights: [
      "CPVC hot/cold water & UPVC/PVC drainage pipes",
      "Tees, elbows, bends, ball valves & brass-threaded joints",
      "Solvent cements, Teflon tape & sanitary accessories",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your PVC/CPVC water pipes and plumbing materials. Please share sizes and price details.",
    sortOrder: 10,
    isActive: true,
  },
  {
    name: "CCTV Cameras and Installation",
    slug: "cctv-cameras-and-installation",
    shortDescription:
      "HD & IP dome/bullet cameras, DVR/NVR recorders, cabling, and setup guidance.",
    description:
      "Practical security camera systems for homes, shops, warehouses, and offices. Choose indoor dome cameras, weather-resistant outdoor bullet units, recording storage, power supplies, and installation support.",
    image: "/images/cat-cctv.svg",
    highlights: [
      "Indoor dome & outdoor weatherproof bullet cameras",
      "DVR/NVR kits, surveillance hard drives & SMPS units",
      "Coaxial/LAN cabling, connectors & installation support",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in CCTV cameras and installation. Please share package options and site-survey details.",
    sortOrder: 11,
    isActive: true,
  },
  {
    name: "Civil Work",
    slug: "civil-work",
    shortDescription:
      "Construction, renovation and finishing work outside residential houses.",
    description:
      "Civil Work covers construction, renovation, and finishing work outside residential houses — including house exterior design, boundary and compound walls, gate and grill work, roof construction, exterior plastering and painting, outdoor flooring and tiles, drainage and water management, waterproofing, front elevation design, parking area construction, and terrace work.",
    image: "/images/cat-civil-work.svg",
    highlights: [
      "House Exterior Design",
      "Boundary and Compound Wall Construction",
      "Gate and Grill Work",
      "Roof Construction",
      "Exterior Plastering",
      "Exterior Painting",
      "Outdoor Flooring and Tiles",
      "Drainage and Water Management",
      "Waterproofing",
      "Front Elevation Design",
      "Parking Area Construction",
      "Terrace Work",
    ],
    whatsappMessage:
      "Hello Sahoo Interior Solution, I am interested in your Civil Work services (exterior construction, renovation, and finishing outside residential houses). Please share details and quotation info.",
    sortOrder: 12,
    isActive: true,
  },
];

export const DEFAULT_PRODUCTS: ProductSeed[] = [
  {
    name: "BWP Marine-Grade Plywood Sheets",
    slug: "bwp-marine-grade-plywood-sheets",
    categorySlug: "plywood",
    categoryName: "Plywood",
    shortDescription: "Moisture-resistant plywood suited for kitchens, wet areas, and durable cabinetry.",
    description:
      "Designed for areas exposed to humidity and everyday wear, marine-grade plywood provides strong screw-holding capacity and dimensional stability for modular kitchens, bathroom vanities, and heavy wardrobes.",
    specifications: [
      { label: "Common Thickness", value: "6mm, 9mm, 12mm, 16mm, 19mm" },
      { label: "Sheet Size", value: "8ft × 4ft (Standard; confirm availability)" },
      { label: "Application", value: "Kitchens, wardrobes, custom furniture" },
    ],
    images: ["/images/cat-plywood.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Architectural Matte & Wood-Grain Laminates",
    slug: "architectural-matte-wood-grain-laminates",
    categorySlug: "laminates",
    categoryName: "Laminates",
    shortDescription: "Scratch-resistant decorative HPL sheets in warm timber, beige, and charcoal finishes.",
    description:
      "Contemporary decorative laminate sheets curated to match modern Indian living spaces. Easy to clean, color-consistent, and suitable for wardrobe shutters, kitchen doors, desks, and wall paneling.",
    specifications: [
      { label: "Thickness Options", value: "0.8mm & 1.0mm decorative sheets" },
      { label: "Finishes", value: "Matte, suede, textured wood grain, gloss" },
      { label: "Application", value: "Cabinetry, doors, wall panels, offices" },
    ],
    images: ["/images/cat-laminates.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Fluted Wall Panels & Louvers",
    slug: "fluted-wall-panels-louvers",
    categorySlug: "decorative-materials",
    categoryName: "Decorative Materials (Deco)",
    shortDescription: "Modern vertical slatted decorative panels for TV units, foyers, and accent walls.",
    description:
      "Bring depth, warmth, and architectural rhythm to interior walls with vertical fluted panels and trim profiles. Pairs seamlessly with warm cove lighting, matte laminates, and neutral stone surfaces.",
    specifications: [
      { label: "Style", value: "Vertical fluted & slatted louver profiles" },
      { label: "Finish Range", value: "Teak, walnut, oak, charcoal & solid tones" },
      { label: "Application", value: "Feature walls, TV backdrops, receptions" },
    ],
    images: ["/images/cat-deco-materials.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "WPC Solid Doors & Chaukhat Frames",
    slug: "wpc-solid-doors-chaukhat-frames",
    categorySlug: "wpc-doors-and-windows",
    categoryName: "WPC Doors and Windows",
    shortDescription: "Waterproof, termite-resistant composite doors and frames built for long-term stability.",
    description:
      "Wood-Polymer Composite (WPC) doors and frames resist swelling, dampness, and termite damage, offering a clean, reliable alternative to conventional wood frames in bathrooms, utility areas, and bedrooms.",
    specifications: [
      { label: "Key Benefit", value: "Water-resistant & termite-resistant" },
      { label: "Options", value: "Plain, fluted & laminate-ready door shutters" },
      { label: "Application", value: "Bathrooms, bedrooms, kitchen & utility doors" },
    ],
    images: ["/images/cat-wpc-doors.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Anodized & Powder-Coated Aluminium Windows",
    slug: "aluminium-sliding-windows-partitions",
    categorySlug: "aluminium-works",
    categoryName: "Aluminium Works",
    shortDescription: "Slim-profile sliding window systems, glass doors, and office partition frames.",
    description:
      "Precision-fitted aluminium window and partition assemblies designed to maximize natural daylight, airflow, and weather protection while maintaining clean minimalist sightlines.",
    specifications: [
      { label: "Finishes", value: "Charcoal powder-coated, bronze, anodized silver" },
      { label: "Configurations", value: "2-track, 3-track sliding & fixed partitions" },
      { label: "Application", value: "Homes, balconies, shops & offices" },
    ],
    images: ["/images/cat-aluminium-works.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Interior Emulsion & Primer Systems",
    slug: "interior-emulsion-primer-systems",
    categorySlug: "colours-and-paints",
    categoryName: "Colours and Paints",
    shortDescription: "Curated wall shades, smooth matte emulsions, wall putty, and weather-ready primers.",
    description:
      "Build a durable, refined wall finish starting from proper surface preparation with acrylic wall putty and primer, finished in washable matte, eggshell, or satin interior paints.",
    specifications: [
      { label: "Products", value: "Interior/exterior emulsions, primers, putty" },
      { label: "Finish", value: "Matte, smooth silk, exterior weather shield" },
      { label: "Application", value: "Living rooms, bedrooms, exterior facades" },
    ],
    images: ["/images/cat-paints-colours.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Satin & Glossy Melamine Wood Polish",
    slug: "satin-glossy-melamine-wood-polish",
    categorySlug: "melamine-polish",
    categoryName: "Melamine Polish",
    shortDescription: "Protective clear topcoats, sealers, and wood stains that enrich natural timber grain.",
    description:
      "Formulated to guard wooden doors, wardrobes, and furniture against everyday scuffs and moisture while preserving the warm tactile beauty of teak, rosewood, and veneer finishes.",
    specifications: [
      { label: "Sheen Options", value: "Matte, satin, high-gloss" },
      { label: "Components", value: "Wood stain, sanding sealer, melamine topcoat" },
      { label: "Application", value: "Main doors, beds, dining sets, paneling" },
    ],
    images: ["/images/cat-melamine-polish.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Modular Electrical Switches & LED Lighting",
    slug: "modular-electrical-switches-led-lighting",
    categorySlug: "electrical-products-and-services",
    categoryName: "Electrical Products and Services",
    shortDescription: "Clean switch plates, recessed ceiling LEDs, copper wiring, and MCB safety gear.",
    description:
      "Essential electrical components selected for reliability and clean interior aesthetics — covering concealed wiring materials, circuit protection, modular plates, and warm architectural LED fixtures.",
    specifications: [
      { label: "Categories", value: "Switches, sockets, LED panels, MCBs, conduits" },
      { label: "Lighting Tones", value: "Warm white, neutral white, daylight" },
      { label: "Application", value: "New construction & interior renovations" },
    ],
    images: ["/images/cat-electrical.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "CPVC & PVC Pressure Pipes and Fittings",
    slug: "cpvc-pvc-pipes-fittings",
    categorySlug: "pvc-and-plumbing-materials",
    categoryName: "PVC and Water Pipes / Plumbing Materials",
    shortDescription: "Leak-resistant water supply pipes, drainage lines, valves, and plumbing connectors.",
    description:
      "Complete piping solutions covering cold and hot domestic water lines, bathroom concealed plumbing, overhead tank connections, and rainwater or waste drainage systems.",
    specifications: [
      { label: "Pipe Types", value: "CPVC, UPVC, SWR / PVC drainage" },
      { label: "Fittings", value: "Elbows, tees, couplers, ball valves, traps" },
      { label: "Application", value: "Bathrooms, kitchens, utility & site plumbing" },
    ],
    images: ["/images/cat-plumbing.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "HD & IP CCTV Camera Security Kits",
    slug: "hd-ip-cctv-security-kits",
    categorySlug: "cctv-cameras-and-installation",
    categoryName: "CCTV Cameras and Installation",
    shortDescription: "Day/night dome and bullet cameras, DVR/NVR units, cables, and installation support.",
    description:
      "Monitor entrances, shops, parking spaces, and interior corridors with reliable indoor dome and weather-resistant outdoor bullet security cameras configured with proper recording storage.",
    specifications: [
      { label: "Camera Types", value: "Indoor dome, outdoor bullet (HD / IP)" },
      { label: "Accessories", value: "DVR/NVR, HDD, SMPS, BNC/LAN cabling" },
      { label: "Application", value: "Homes, retail shops, offices & warehouses" },
    ],
    images: ["/images/cat-cctv.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "House Exterior Design",
    slug: "house-exterior-design",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Practical exterior layouts, facade planning, and finishing concepts for residential homes.",
    description:
      "Thoughtful residential exterior planning that coordinates outer wall finishes, trims, lighting points, louvers, and colour palettes for durable outdoor appearance.",
    specifications: [
      { label: "Work Type", value: "Exterior design & facade finishing" },
      { label: "Application", value: "Independent houses & renovations" },
    ],
    images: ["/images/civil-house-exterior.svg"],
    featured: true,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Boundary and Compound Wall Construction",
    slug: "boundary-and-compound-wall-construction",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Brick, block, and concrete compound walls built with clean plaster and coping finish.",
    description:
      "Sturdy residential boundary and compound wall construction including footing, masonry work, pillars, plastering, top coping, and weather-ready exterior painting.",
    specifications: [
      { label: "Work Type", value: "Footing, masonry, pillars & plastering" },
      { label: "Application", value: "Residential plots & outer perimeters" },
    ],
    images: ["/images/civil-compound-wall.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Gate and Grill Work",
    slug: "gate-and-grill-work",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Main compound gates, safety grills, boundary railings, and protective exterior fabrication.",
    description:
      "Custom fabrication and installation of residential main gates, wicket gates, compound wall grills, balcony railings, and window safety grills finished against rust and weather.",
    specifications: [
      { label: "Work Type", value: "Main gates, grills & balcony railings" },
      { label: "Finish", value: "Primer & weather-resistant enamel coating" },
    ],
    images: ["/images/civil-gate-grill.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Roof Construction",
    slug: "roof-construction",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Residential roof construction, slab work, parapet walls, and structural renovation.",
    description:
      "Reliable roofing and exterior slab work including RCC roof finishing, parapet walls, rainwater slope preparation, and repair or extension of residential roofs.",
    specifications: [
      { label: "Work Type", value: "Slab finishing, parapet & roof extensions" },
      { label: "Application", value: "New homes & upper-floor additions" },
    ],
    images: ["/images/civil-roof.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Exterior Plastering",
    slug: "exterior-plastering",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Weather-ready smooth and textured cement plastering for outer residential walls.",
    description:
      "Even, crack-resistant exterior plastering and re-plastering work to protect outer brick walls from monsoon moisture and prepare clean surfaces for exterior painting.",
    specifications: [
      { label: "Work Type", value: "Smooth, sand-faced & repair plastering" },
      { label: "Application", value: "Outer walls, compound walls & parapets" },
    ],
    images: ["/images/civil-plastering.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Exterior Painting",
    slug: "exterior-painting",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Weather-protective exterior emulsions, primers, texture coats, and crack-fill prep.",
    description:
      "Long-lasting exterior painting covering surface cleaning, crack filling, exterior primer coats, and UV/rain-resistant emulsion finishes for house facades and compound walls.",
    specifications: [
      { label: "Work Type", value: "Surface prep, primer & exterior emulsion" },
      { label: "Application", value: "House facades, boundary walls & terraces" },
    ],
    images: ["/images/civil-painting.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Outdoor Flooring and Tiles",
    slug: "outdoor-flooring-and-tiles",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Anti-skid outdoor tiles, paver blocks, stone flooring, and verandah finishes.",
    description:
      "Durable outdoor flooring installations suited for rain and foot traffic — including parking tiles, paver blocks, courtyard stone, entrance steps, and verandah tiling.",
    specifications: [
      { label: "Options", value: "Anti-skid tiles, paver blocks, granite & stone" },
      { label: "Application", value: "Courtyards, walkways, steps & sit-outs" },
    ],
    images: ["/images/civil-outdoor-flooring.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Drainage and Water Management",
    slug: "drainage-and-water-management",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Stormwater drainage channels, slope grading, rainwater outlets, and chamber work.",
    description:
      "Practical outdoor drainage and water management solutions to prevent waterlogging around house foundations — covering surface drains, soak pits, downpipe routing, and inspection chambers.",
    specifications: [
      { label: "Work Type", value: "Drains, rainwater slopes, chambers & outlets" },
      { label: "Application", value: "Residential plots, driveways & roofs" },
    ],
    images: ["/images/civil-drainage.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Waterproofing",
    slug: "waterproofing",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Terrace, roof slab, parapet, and exterior wall dampness & seepage waterproofing.",
    description:
      "Protective waterproofing treatments for residential terraces, roofs, exterior walls, and overhead tank surroundings to reduce leakage, dampness, and peeling paint.",
    specifications: [
      { label: "Areas Covered", value: "Roofs, terraces, parapets & outer walls" },
      { label: "Purpose", value: "Seepage control & monsoon protection" },
    ],
    images: ["/images/civil-waterproofing.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Front Elevation Design",
    slug: "front-elevation-design",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Clean architectural front elevation finishing with cladding, louvers, trims, and lighting.",
    description:
      "Modern front elevation execution combining plaster grooves, exterior louvers, stone or tile cladding, glass railings, and facade colour coordination for residential houses.",
    specifications: [
      { label: "Elements", value: "Grooves, cladding, louvers, trims & railings" },
      { label: "Application", value: "Front facades & entryways" },
    ],
    images: ["/images/civil-front-elevation.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Parking Area Construction",
    slug: "parking-area-construction",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Driveways, car parking slabs, heavy-duty tiles, ramps, and shed civil foundations.",
    description:
      "Dedicated residential parking area construction including base levelling, PCC slab casting, entrance ramps, heavy-duty outdoor tiles or pavers, and drainage slopes.",
    specifications: [
      { label: "Work Type", value: "Base prep, PCC slab, ramps & heavy-duty tiling" },
      { label: "Application", value: "Car/bike parking bays & driveways" },
    ],
    images: ["/images/civil-parking.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
  {
    name: "Terrace Work",
    slug: "terrace-work",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    shortDescription: "Terrace flooring, parapet finishing, rainwater slope screed, and rooftop usability upgrades.",
    description:
      "Complete rooftop and terrace finishing including screed levelling, rainwater slopes, protective terrace tiles, parapet plastering, waterproofing, and seating/utility area civil work.",
    specifications: [
      { label: "Work Type", value: "Slope screed, tiles, parapet & waterproofing" },
      { label: "Application", value: "Residential rooftops & balconies" },
    ],
    images: ["/images/civil-terrace.svg"],
    featured: false,
    isActive: true,
    isIllustrative: true,
  },
];

export const DEFAULT_GALLERY_ITEMS: GallerySeed[] = [
  {
    title: "Modern Living Room Interior Concept",
    categorySlug: "interior-solutions",
    categoryName: "Interior Solutions",
    image: "/images/hero-interior.jpg",
    description:
      "Illustrative showcase featuring warm wood wall paneling, recessed lighting, beige stone flooring, and slim aluminium glazing.",
    isSample: true,
  },
  {
    title: "Dining & Custom Cabinetry Inspiration",
    categorySlug: "interior-solutions",
    categoryName: "Interior Solutions",
    image: "/images/cat-interior-solutions.jpg",
    description:
      "Illustrative interior concept highlighting coordinated wood veneer cabinetry, warm cove ceiling lighting, and neutral surfaces.",
    isSample: true,
  },
  {
    title: "Architectural Colour Swatch Palette",
    categorySlug: "colours-and-paints",
    categoryName: "Colours and Paints",
    image: "/images/cat-paints-colours.svg",
    description:
      "Sample paint palette featuring warm ivory, taupe, charcoal, and earth-toned matte interior finishes.",
    isSample: true,
  },
  {
    title: "Layered Plywood Core Material Reference",
    categorySlug: "plywood",
    categoryName: "Plywood",
    image: "/images/cat-plywood.svg",
    description:
      "Illustrative reference image of stacked structural plywood sheets with clean multi-ply veneer layers.",
    isSample: true,
  },
  {
    title: "Curated Laminate Finish Library",
    categorySlug: "laminates",
    categoryName: "Laminates",
    image: "/images/cat-laminates.svg",
    description:
      "Illustrative sample arrangement of decorative wood-grain, matte neutral, and dark stone laminate boards.",
    isSample: true,
  },
  {
    title: "Fluted Wall Louvers & Trim Detail",
    categorySlug: "decorative-materials",
    categoryName: "Decorative Materials (Deco)",
    image: "/images/cat-deco-materials.svg",
    description:
      "Illustrative reference for vertical fluted decorative wall panels paired with warm grazing light.",
    isSample: true,
  },
  {
    title: "Satin Melamine Timber Finish",
    categorySlug: "melamine-polish",
    categoryName: "Melamine Polish",
    image: "/images/cat-melamine-polish.svg",
    description:
      "Illustrative close-up showing natural hardwood grain enhanced with a smooth satin melamine finish.",
    isSample: true,
  },
  {
    title: "WPC Fluted Door & Frame Concept",
    categorySlug: "wpc-doors-and-windows",
    categoryName: "WPC Doors and Windows",
    image: "/images/cat-wpc-doors.svg",
    description:
      "Illustrative modern interior doorway showcasing a clean WPC door shutter and frame.",
    isSample: true,
  },
  {
    title: "Charcoal Aluminium Sliding Glazing",
    categorySlug: "aluminium-works",
    categoryName: "Aluminium Works",
    image: "/images/cat-aluminium-works.svg",
    description:
      "Illustrative architectural installation of slim-profile charcoal aluminium sliding glass doors.",
    isSample: true,
  },
  {
    title: "Modular Electrical & Downlight Hardware",
    categorySlug: "electrical-products-and-services",
    categoryName: "Electrical Products and Services",
    image: "/images/cat-electrical.svg",
    description:
      "Illustrative display of minimalist switches, sockets, and recessed interior LED lighting fixtures.",
    isSample: true,
  },
  {
    title: "PVC / CPVC Water Piping Components",
    categorySlug: "pvc-and-plumbing-materials",
    categoryName: "PVC and Water Pipes / Plumbing Materials",
    image: "/images/cat-plumbing.svg",
    description:
      "Illustrative collection of clean CPVC/PVC water pipes, valves, elbows, and domestic plumbing fittings.",
    isSample: true,
  },
  {
    title: "Discreet Dome & Bullet CCTV Setup",
    categorySlug: "cctv-cameras-and-installation",
    categoryName: "CCTV Cameras and Installation",
    image: "/images/cat-cctv.svg",
    description:
      "Illustrative installation showing modern indoor/outdoor surveillance cameras positioned cleanly along a soffit.",
    isSample: true,
  },
  {
    title: "Residential Exterior & Civil Work Concept",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/cat-civil-work.svg",
    description:
      "Illustrative plate covering house exterior design, front elevation, boundary wall, gate, roof, terrace, drainage, and parking area civil works.",
    isSample: true,
  },
  {
    title: "House Exterior Design",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-house-exterior.svg",
    description:
      "Illustrative exterior facade planning coordinating outer wall finishes, louvers, lighting, and neutral colour palettes.",
    isSample: true,
  },
  {
    title: "Boundary and Compound Wall Construction",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-compound-wall.svg",
    description:
      "Illustrative residential compound wall featuring masonry pillars, smooth plastering, and protective top coping.",
    isSample: true,
  },
  {
    title: "Gate and Grill Work",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-gate-grill.svg",
    description:
      "Illustrative residential main compound gate, protective grills, and exterior boundary railing fabrication.",
    isSample: true,
  },
  {
    title: "Roof Construction",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-roof.svg",
    description:
      "Illustrative residential roof slab, parapet wall, and upper-floor exterior construction reference.",
    isSample: true,
  },
  {
    title: "Exterior Plastering",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-plastering.svg",
    description:
      "Illustrative cement plastering transition over brickwork for smooth, weather-ready exterior house walls.",
    isSample: true,
  },
  {
    title: "Exterior Painting",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-painting.svg",
    description:
      "Illustrative weather-protective exterior emulsion palette and finish application for facades and boundary walls.",
    isSample: true,
  },
  {
    title: "Outdoor Flooring and Tiles",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-outdoor-flooring.svg",
    description:
      "Illustrative outdoor anti-skid tile, paver block, and stone flooring layout for courtyards and walkways.",
    isSample: true,
  },
  {
    title: "Drainage and Water Management",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-drainage.svg",
    description:
      "Illustrative surface drainage channel, rainwater slope grading, and outdoor water management detail.",
    isSample: true,
  },
  {
    title: "Waterproofing",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-waterproofing.svg",
    description:
      "Illustrative protective waterproofing membrane concept for roofs, terraces, parapets, and outer walls.",
    isSample: true,
  },
  {
    title: "Front Elevation Design",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-front-elevation.svg",
    description:
      "Illustrative residential front elevation featuring cladding, facade grooves, glass railings, and warm accent lighting.",
    isSample: true,
  },
  {
    title: "Parking Area Construction",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-parking.svg",
    description:
      "Illustrative residential driveway, car parking bay, PCC paving, and overhead canopy layout.",
    isSample: true,
  },
  {
    title: "Terrace Work",
    categorySlug: "civil-work",
    categoryName: "Civil Work",
    image: "/images/civil-terrace.svg",
    description:
      "Illustrative rooftop terrace finishing with slope screed, anti-skid tiles, parapet wall, and safety railing.",
    isSample: true,
  },
];
