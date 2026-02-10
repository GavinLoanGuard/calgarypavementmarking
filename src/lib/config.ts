// Site configuration - Edit these values to customize the site
export const siteConfig = {
  // Business Information
  businessName: "PrecisionLine Calgary",
  legalName: "PrecisionLine Calgary Ltd.",
  phone: "(403) 555-0199",
  phoneClean: "4035550199",
  email: "info@precisionlinecalgary.com",
  hours: "Mon-Fri 7AM-6PM, Sat 8AM-4PM",
  
  // Address
  address: {
    street: "123 Industrial Way SE",
    city: "Calgary",
    province: "Alberta",
    postal: "T2H 0K1",
    country: "Canada",
  },
  
  // Service Areas
  serviceAreas: ["Calgary", "Airdrie", "Okotoks", "Cochrane", "Chestermere"],
  primaryServiceArea: "Calgary",
  
  // URLs
  url: "https://precisionlinecalgary.com",
  
  // Trust Signals
  insuredText: "Fully Insured & WCB Covered",
  yearsInBusiness: "10+",
  
  // Brand Colors (also update in tailwind.config.ts if changing)
  colors: {
    primary: "#ed7412", // Orange
    accent: "#0ea5e9",  // Blue
    neutral: "#27272a", // Dark gray
  },
  
  // Social Media (optional - leave empty if not used)
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    google: "",
  },
  
  // Analytics & Tracking
  gtmId: "GTM-XXXXXXX", // Replace with your GTM ID
  
  // Form Settings
  formMethod: "resend" as "resend" | "mailto",
} as const;

// Service definitions
export const services = [
  {
    id: "parking-lot-line-painting",
    name: "Parking Lot Line Painting",
    shortName: "Line Painting",
    description: "Fresh, crisp parking lot striping for maximum visibility and traffic flow. New layouts or professional restriping of existing lines.",
    features: [
      "High-visibility traffic paint",
      "Precise line widths (4\" or 6\")",
      "Quick-dry formulas for minimal downtime",
      "Night/weekend scheduling available",
    ],
    icon: "paintbrush",
  },
  {
    id: "restriping",
    name: "Parking Lot Restriping",
    shortName: "Restriping",
    description: "Restore faded lines to like-new condition. We match existing layouts or optimize for more stalls and better flow.",
    features: [
      "Surface prep included",
      "Match or improve existing layout",
      "Maximize stall count",
      "Fast turnaround times",
    ],
    icon: "refreshCw",
  },
  {
    id: "fire-lane-curb-painting",
    name: "Fire Lane & Curb Painting",
    shortName: "Fire Lanes",
    description: "Code-compliant fire lane marking and curb painting. Red, yellow, or white curbs with proper stenciling.",
    features: [
      "Fire code compliant",
      "High-durability curb paint",
      "\"No Parking\" stencils included",
      "Reflective options available",
    ],
    icon: "flame",
  },
  {
    id: "stencils-markings",
    name: "Stencils & Custom Markings",
    shortName: "Stencils",
    description: "Arrows, stop bars, handicap symbols, reserved stalls, loading zones, and custom text stencils.",
    features: [
      "Directional arrows",
      "Stop bars & crosswalks",
      "ADA-compliant symbols",
      "Custom text & logos",
    ],
    icon: "stamp",
  },
  {
    id: "warehouse-floor-markings",
    name: "Warehouse & Interior Floor Markings",
    shortName: "Warehouse Markings",
    description: "Safety lanes, forklift paths, pedestrian walkways, and zone markings for industrial facilities.",
    features: [
      "OSHA color standards",
      "Epoxy & urethane options",
      "Forklift & pedestrian lanes",
      "Hazard zone marking",
    ],
    icon: "warehouse",
  },
  {
    id: "thermoplastic-line-marking",
    name: "Thermoplastic Line Marking",
    shortName: "Thermoplastic",
    description: "Long-lasting thermoplastic marking for high-traffic areas, parking garages, and properties that need maximum durability.",
    features: [
      "3–5x longer lasting than paint",
      "Retro-reflective options available",
      "Ideal for parking garages & high-traffic lots",
      "Higher upfront cost, lower lifetime cost",
    ],
    icon: "zap",
  },
] as const;

// Industry definitions
export const industries = [
  {
    id: "property-managers",
    name: "Property Managers",
    description: "Keep your properties looking professional and tenants happy with regular line painting maintenance.",
    benefits: ["Multi-property discounts", "Scheduled maintenance programs", "Fast response times", "Detailed reporting"],
  },
  {
    id: "condos-hoas",
    name: "Condos & HOAs",
    description: "Professional striping that meets association standards and keeps residents satisfied.",
    benefits: ["Board presentation support", "Visitor & reserved stall marking", "Minimal resident disruption", "Weekend scheduling"],
  },
  {
    id: "retail",
    name: "Retail & Shopping Centers",
    description: "Maximize parking capacity and create a welcoming first impression for your customers.",
    benefits: ["After-hours work available", "Quick turnaround", "ADA compliance", "Cart corral marking"],
  },
  {
    id: "industrial",
    name: "Industrial & Warehouses",
    description: "Safety-compliant floor marking for warehouses, distribution centers, and manufacturing facilities.",
    benefits: ["OSHA compliant", "Forklift lane marking", "Hazard zone identification", "Interior & exterior"],
  },
  {
    id: "contractors",
    name: "Contractors & Paving Companies",
    description: "Reliable striping subcontractor for your paving projects. We coordinate with your schedule.",
    benefits: ["Flexible scheduling", "Coordinate with paving cure time", "Consistent quality", "Volume pricing"],
  },
] as const;

// Location data for location pages
export const locations = [
  {
    id: "calgary",
    name: "Calgary",
    fullName: "Calgary, Alberta",
    description: "Calgary's trusted parking lot line painting and pavement marking experts. From downtown office towers to NE and SE industrial parks, we serve commercial, retail, condo, and warehouse properties across the city.",
    areas: ["Downtown Calgary", "Beltline", "NE Industrial", "SE Industrial", "Chinook", "Deerfoot City", "CrossIron Mills area", "Foothills Industrial", "Eastfield"],
    population: "1.3 million",
  },
  {
    id: "airdrie",
    name: "Airdrie",
    fullName: "Airdrie, Alberta",
    description: "Professional line painting services for Airdrie businesses. Fast quotes and competitive pricing for this growing community.",
    areas: ["Downtown Airdrie", "Sierra Springs", "Coopers", "Yankee Valley", "Bayside"],
    population: "75,000",
  },
  {
    id: "okotoks",
    name: "Okotoks",
    fullName: "Okotoks, Alberta",
    description: "Serving Okotoks and surrounding communities with professional parking lot striping and marking services.",
    areas: ["Downtown Okotoks", "Cimarron", "D'Arcy", "Crystal Ridge", "Sheep River area"],
    population: "30,000",
  },
  {
    id: "cochrane",
    name: "Cochrane",
    fullName: "Cochrane, Alberta",
    description: "Professional striping services for Cochrane's growing commercial sector. From retail centers to industrial parks.",
    areas: ["Downtown Cochrane", "Sunset Ridge", "Heritage Hills", "Fireside", "Bow Meadows"],
    population: "35,000",
  },
] as const;

// FAQ data
export const faqs = [
  {
    question: "How much does parking lot striping cost in Calgary?",
    answer: "Most Calgary parking lots cost $350–$2,500 to stripe or re-stripe. Standard lines run $0.50–$1.50 per linear foot depending on lot size, line types, and surface condition. We provide free, detailed quotes within 24 hours—often from photos alone. See our full pricing guide at /pricing.",
  },
  {
    question: "How much does it cost to re-stripe a parking lot?",
    answer: "Re-striping an existing layout is the most affordable option. A 30-stall lot typically runs $350–$700; 50–100 stalls is $700–$2,000. Pricing depends on linear footage, number of special markings (arrows, handicap stalls, fire lanes), and surface condition.",
  },
  {
    question: "How long does the paint take to dry?",
    answer: "Our traffic paint is dry to touch in 15–30 minutes and ready for traffic in 1–2 hours under normal conditions. We use quick-dry formulas specifically designed for parking lots to minimize your downtime.",
  },
  {
    question: "Can you work at night or on weekends?",
    answer: "Absolutely. We offer evenings, nights, and weekends to minimize disruption to your business or residents. Many retail and commercial clients prefer overnight work.",
  },
  {
    question: "How long will the paint last?",
    answer: "Quality traffic paint typically lasts 2–4 years depending on traffic volume and weather exposure. We use premium paints designed for Calgary's climate and can set up a maintenance schedule for your property.",
  },
  {
    question: "What about cold or wet weather?",
    answer: "We monitor weather closely and only apply paint above 10°C with no rain expected for 4 hours. Calgary's dry climate gives us a good painting season from April through October. Warehouse and parkade work runs year-round.",
  },
  {
    question: "Do you do warehouse and indoor floor marking?",
    answer: "Yes—warehouse floor marking is one of our most requested services. We apply safety lanes, forklift paths, pedestrian walkways, and hazard zone markings using OSHA-standard colors. Indoor work runs year-round regardless of weather.",
  },
  {
    question: "Are your markings ADA/accessibility compliant?",
    answer: "Yes. All accessible stall markings meet current accessibility standards including proper sizing, symbols, and access aisle markings.",
  },
];

// Process steps
export const processSteps = [
  {
    step: 1,
    title: "Quick Quote",
    description: "Send us photos or request a site visit. We'll have a detailed quote to you within 24 hours.",
  },
  {
    step: 2,
    title: "Schedule",
    description: "Choose a time that works for your property. Evenings and weekends available.",
  },
  {
    step: 3,
    title: "We Paint",
    description: "Our crew arrives on time, preps the surface, and applies crisp, professional lines.",
  },
  {
    step: 4,
    title: "Done",
    description: "Traffic-ready in hours. You get photos of the completed work and a satisfaction guarantee.",
  },
];

// Stall count ranges for estimator
export const stallRanges = [
  { value: "1-20", label: "1-20 stalls", min: 1, max: 20 },
  { value: "21-50", label: "21-50 stalls", min: 21, max: 50 },
  { value: "51-100", label: "51-100 stalls", min: 51, max: 100 },
  { value: "101-200", label: "101-200 stalls", min: 101, max: 200 },
  { value: "201-500", label: "201-500 stalls", min: 201, max: 500 },
  { value: "500+", label: "500+ stalls", min: 500, max: 1000 },
] as const;
