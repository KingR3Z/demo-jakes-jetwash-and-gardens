export const client = {
  // Business Details
  name: "Jakes Jetwash and Gardens",
  tagline: "Garden Maintenance | Jet Washing",
  description: "Professional garden maintenance & jet washing services in Torquay, Devon.",
  category: "Garden Maintenance & Jet Washing",
  yearEstablished: "2018",

  // Contact
  phone: "07460 597107",
  email: "info@jakesjetwashandgardens.co.uk",
  website: "",

  // Location
  address: "Torquay",
  city: "Torquay",
  county: "Devon",
  postcode: "",
  basedIn: "Torquay, Devon",

  // People
  founderName: "Jake",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "17",

  // Services
  services: [
    { title: "Garden Maintenance", description: "Regular lawn mowing, hedge trimming and seasonal garden care.", icon: "tree" },
    { title: "Jet Washing", description: "Professional pressure washing for driveways, patios and decking.", icon: "shovel" },
    { title: "Hedge Trimming", description: "Expert hedge cutting and shaping to keep your boundaries neat and tidy.", icon: "wall" },
    { title: "Garden Clearance", description: "Full garden clearances, rubbish removal and site preparation.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio & Fencing" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder (extract real reviews via Chrome MCP separately)
  reviews: [
    { name: "Sally Hendrie", rating: 5, text: "Amazing transformation of the back garden. Jake is polite, friendly and nothing is too much trouble and very reasonable prices. Would not hesitate to recommend him.", date: "May 2025" },
    { name: "Becky Rae", rating: 5, text: "Couldn't be happier with the outcome and hardwork that was put in. Jake made the most effort to make sure the job was done to the best standards and completed the job no matter what. Definitely be a returning customer.", date: "March 2024" },
    { name: "Joanne Harman", rating: 5, text: "Jake has looked after our garden for over a year now. Always on time. Tidies up after himself. Generally great guy! Has jetwashed twice. Nothing's ever too much! Highly recommended!", date: "March 2024" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Jakes Jetwash and Gardens | Garden Maintenance & Jet Washing in Torquay",
    description: "Professional garden maintenance & jet washing in Torquay, Devon. 5-star rated with 17 Google reviews. Call for a free quote.",
  },
};
