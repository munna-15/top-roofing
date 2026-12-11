
/**
 * EDIT ONLY THIS FILE to turn this demo into a new client's website.
 * Replace text, colors, numbers and image paths. Nothing else needs to change.
 * Images go in /public/images and are referenced like "/images/hero.webp".
 */

export type IconName =
  | "home"
  | "wrench"
  | "cloud-lightning"
  | "building"
  | "droplets"
  | "shield"
  | "check"
  | "phone"
  | "star"
  | "clock"
  | "hammer"
  | "file-text"
  | "search"
  | "map-pin"
  | "mail"
  | "menu"
  | "x"
  | "chevron-down"
  | "arrow-right"
  | "plus"
  | "award"
  | "users"
  | "badge-check"
  | "dollar"
  | "calendar"
  | "camera"
  | "sparkles"
  | "arrow-up-right";

const stats: Array<{
  value: number;
  suffix: string;
  label: string;
  decimals: number;
}> = [];

const reviews: Array<{
  name: string;
  loc: string;
  text: string;
}> = [];

const social: Array<{
  label: string;
  href: string;
}> = [];

export const site = {
  /* ---------- Brand ---------- */
  businessName: "Top Roofing Solutions",
  tagline:
    "Western Pennsylvania's Trusted Storm Damage, Roofing, Siding & Gutter Experts.",
  logoText: {
    first: "TOP",
    second: "ROOFING",
    sub: "SOLUTIONS",
  },

  /* ---------- Contact ---------- */
  phoneNumber: "(412) 722-2008",
  phoneHref: "tel:+14127222008",
  email: "",
  address: "Greater Pittsburgh, PA",
  city: "Pittsburgh",
  state: "PA",
  licenseNumber: "",
  hours: "Call to schedule your free roof and storm damage inspection.",
  mapQuery: "Greater Pittsburgh, PA",

  /* ---------- Theme ---------- */
  theme: {
    primary: "#173B5B",
    accent: "#D97732",
    background: "#FFFFFF",
    soft: "#F2F5F7",
    dark: "#102A43",
  },

  /* ---------- SEO ---------- */
  seo: {
    title:
      "Top Roofing Solutions | Roofing & Storm Damage Experts in Pittsburgh, PA",
    description:
      "Roof replacement, leak repairs, storm damage restoration, siding installation and seamless gutters across Greater Pittsburgh, Westmoreland County and Allegheny County, PA.",
    ogImage: "/images/hero.webp",
  },

  /* ---------- Navigation ---------- */
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Our Process", href: "#process" },
    { label: "Areas", href: "#areas" },
    { label: "FAQ", href: "#faq" },
  ],
  headerCta: {
    label: "Free Inspection",
    href: "#quote",
  },
  topBar: "Greater Pittsburgh, PA | Roofing, Siding & Gutter Protection",

  /* ---------- Marquee ---------- */
  marquee: [
    "Roof Replacement",
    "Storm Damage Restoration",
    "Siding Installation",
    "Seamless Gutters",
    "Free Roof Inspections",
  ],

  /* ---------- Statement ---------- */
  statement: {
    eyebrow: "The Top Roofing Solutions Difference",
    text: "Your home's exterior deserves dependable protection. From roofing and storm restoration to siding and gutters, get the exterior services you need from one team.",
    cta: {
      label: "Schedule Your Free Inspection",
      href: "#quote",
    },
  },

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Greater Pittsburgh, Pennsylvania",
    headline: "Protecting Western Pennsylvania Homes From the Top Down.",
    sub: "Roofing, storm damage restoration, siding and gutter solutions for homeowners across Westmoreland County, Allegheny County and surrounding communities.",
    image: "/images/hero.webp",
    points: [
      "Residential roof replacement and leak repairs",
      "Hail and wind damage inspections",
      "Complete exterior protection with siding and gutters",
    ],
    primaryCta: {
      label: "Schedule Your Free Roof & Storm Inspection",
      href: "#quote",
    },
    formTitle: "Request Your Free Inspection",
    formNote: "Call (412) 722-2008 or submit your inspection request.",
  },

  serviceOptions: [
    "Roof Replacement",
    "Roof Leak Repair",
    "Hail & Wind Damage",
    "Storm Restoration",
    "Vinyl Siding",
    "Fiber Cement Siding",
    "Seamless Gutters",
    "Gutter Guards",
    "Free Inspection",
  ],

  /* ---------- Trust bar ---------- */
  trust: [
    {
      icon: "badge-check" as IconName,
      title: "Licensed & Insured in PA",
      text: "As represented in the supplied business information.",
    },
    {
      icon: "search" as IconName,
      title: "Free Storm Inspections",
      text: "Inspection requests for storm-related roof concerns.",
    },
    {
      icon: "map-pin" as IconName,
      title: "Locally Focused",
      text: "Serving Westmoreland and Allegheny Counties.",
    },
    {
      icon: "shield" as IconName,
      title: "Full Exterior Protection",
      text: "Roofing, siding and gutter services.",
    },
  ],

  /* ---------- About ---------- */
  about: {
    eyebrow: "About us",
    title: "Exterior protection for homes across Western Pennsylvania.",
    text: [
      "Top Roofing Solutions serves homeowners throughout Greater Pittsburgh with roofing, storm damage restoration, siding and gutter services.",
      "Whether your home needs a roof replacement, help with a leak, storm damage assessment or an exterior upgrade, the goal is to help you understand your options and protect your property.",
    ],
    points: [
      "Residential roofing solutions",
      "Hail and wind damage inspections",
      "Siding installation and repair",
      "Gutter and drainage protection",
    ],
    image: "/images/crew.webp",
    badge: {
      value: "PA",
      label: "Serving Greater Pittsburgh communities",
    },
    cta: {
      label: "Explore Our Services",
      href: "#services",
    },
  },

  stats,

  /* ---------- Services ---------- */
  servicesIntro: {
    eyebrow: "Our services",
    title: "Everything your home's exterior needs.",
    sub: "Roofing, storm restoration, siding and gutters across Greater Pittsburgh.",
  },

  services: [
    {
      icon: "home" as IconName,
      title: "Residential Roof Replacement & Leak Repairs",
      text: "Roofing solutions designed to address worn materials, roof leaks and the need for a complete replacement.",
      image: "/images/svc-replacement.webp",
      points: [
        "Residential roof replacement",
        "Roof leak repairs",
        "Shingle roofing",
        "Roof condition assessments",
      ],
    },
    {
      icon: "cloud-lightning" as IconName,
      title: "Hail & Wind Storm Damage Restoration",
      text: "Storm damage inspections and restoration support to help homeowners understand damage and plan repairs.",
      image: "/images/svc-storm.webp",
      points: [
        "Hail damage inspections",
        "Wind damage assessments",
        "Storm-related roof repairs",
        "Restoration planning",
      ],
    },
    {
      icon: "building" as IconName,
      title: "Vinyl & Fiber Cement Siding",
      text: "Exterior siding installation and repair to refresh your home's appearance and help protect it from the elements.",
      image: "/images/svc-commercial.webp",
      points: [
        "Vinyl siding installation",
        "Fiber cement siding",
        "Siding repair",
        "Exterior upgrades",
      ],
    },
    {
      icon: "droplets" as IconName,
      title: "Seamless Gutters & Gutter Guards",
      text: "Gutter solutions that help manage roof runoff and protect your home's exterior and foundation.",
      image: "/images/svc-gutter.webp",
      points: [
        "Seamless gutter systems",
        "Gutter guard protection",
        "Gutter replacement",
        "Rainwater management",
      ],
    },
  ],

  /* ---------- Insurance ---------- */
  insurance: {
    eyebrow: "Storm damage support",
    title: "When storms hit, start with a closer look.",
    text: "Hail and high winds can cause damage that is not always easy to spot from the ground. A roof inspection can help identify visible concerns and determine what restoration work may be needed.",
    image: "/images/svc-storm.webp",
    steps: [
      {
        title: "Request an inspection",
        text: "Contact the team to arrange a free roof and storm damage inspection.",
      },
      {
        title: "Review the damage",
        text: "Assess visible roofing concerns and document relevant findings.",
      },
      {
        title: "Plan the next steps",
        text: "Discuss suitable repair or restoration options for your property.",
      },
    ],
    cta: {
      label: "Request a Storm Inspection",
      href: "#quote",
    },
  },

  /* ---------- Process ---------- */
  processIntro: {
    eyebrow: "How it works",
    title: "A straightforward approach to exterior improvements.",
  },

  process: [
    {
      icon: "calendar" as IconName,
      title: "Get in touch",
      text: "Call or submit a request to tell us about your roofing or exterior needs.",
    },
    {
      icon: "search" as IconName,
      title: "Inspect the property",
      text: "Review the roof or exterior concerns and identify the work that may be needed.",
    },
    {
      icon: "file-text" as IconName,
      title: "Discuss your options",
      text: "Go over the recommended services, materials and project requirements.",
    },
    {
      icon: "hammer" as IconName,
      title: "Move forward",
      text: "Proceed with the agreed roofing, siding or gutter project.",
    },
  ],

  /* ---------- Projects ---------- */
  projectsIntro: {
    eyebrow: "Our work",
    title: "Exterior transformations that make a difference.",
    sub: "Explore the before-and-after showcase. Replace demo imagery with verified Top Roofing Solutions project photos before presenting it as completed client work.",
  },

  projects: [
    {
      title: "Residential Roof Replacement",
      location: "Greater Pittsburgh, PA",
      category: "Demo showcase",
      before: "/images/p1-before.webp",
      after: "/images/p1-after.webp",
    },
    {
      title: "Storm Damage Restoration",
      location: "Western Pennsylvania",
      category: "Demo showcase",
      before: "/images/p2-before.webp",
      after: "/images/p2-after.webp",
    },
    {
      title: "Exterior Siding Transformation",
      location: "Greater Pittsburgh, PA",
      category: "Demo showcase",
      before: "/images/p3-before.webp",
      after: "/images/p3-after.webp",
    },
  ],

  /* ---------- Warranty + Financing ---------- */
  warranty: {
    eyebrow: "Protect your home",
    title: "A stronger exterior starts with the right improvements.",
    text: "Your roof, siding and gutters work together to protect your home. Understanding their condition helps you make informed decisions about repairs and upgrades.",
    points: [
      "Roofing and leak repair solutions",
      "Siding installation and repair",
      "Gutter and drainage protection",
    ],
    image: "/images/p1-after.webp",
  },

  financing: {
    eyebrow: "Plan your exterior project",
    big: "PA",
    bigLabel: "Greater Pittsburgh",
    title: "Start with an inspection and a clear project plan.",
    points: [
      "Discuss your home's exterior needs",
      "Review suitable service options",
      "Understand the recommended next steps",
    ],
    cta: {
      label: "Request Your Free Inspection",
      href: "#quote",
    },
    note: "Project scope and pricing are determined after reviewing the property.",
  },

  /* ---------- Team ---------- */
  team: {
    eyebrow: "Our team",
    title: "Focused on protecting your home's exterior.",
    members: [
      {
        name: "Top Roofing Solutions",
        role: "Roofing & Exterior Services",
        image: "/images/team-1.png",
      },
    ],
  },

  /* ---------- Reviews ---------- */
  rating: "",
  reviewCount: "",
  reviewsIntro: {
    eyebrow: "Our approach",
    title: "Your home's protection starts with the right plan.",
  },
  reviews,

  /* ---------- Quote wizard ---------- */
  quote: {
    eyebrow: "Free roof & storm inspection",
    title: "Tell us what your home needs.",
    sub: "Share a few details about your property and the service you are looking for. Call (412) 722-2008 or submit an inspection request.",
    bullets: [
      "Request a free roof inspection",
      "Discuss storm damage concerns",
      "Explore roofing, siding and gutter options",
    ],
    bgImage: "/images/p1-after.webp",
    services: [
      "Roof Replacement",
      "Roof Leak Repair",
      "Hail & Wind Damage Inspection",
      "Storm Restoration",
      "Vinyl Siding",
      "Fiber Cement Siding",
      "Seamless Gutters",
      "Gutter Guards",
    ],

    // Placeholder values for the existing quote component.
    // Replace the price calculator with an inspection-request form
    // before publishing. No real prices have been supplied.
    materials: [
      { label: "Roof Replacement", low: 0, high: 0 },
      { label: "Roof Repair", low: 0, high: 0 },
      { label: "Siding Installation", low: 0, high: 0 },
      { label: "Gutter Installation", low: 0, high: 0 },
    ],

    sqft: {
      min: 800,
      max: 6000,
      step: 100,
      default: 2400,
    },
    disclaimer:
      "This is an inspection request, not an instant price estimate. Final project scope and pricing depend on an assessment of the property.",
  },

  /* ---------- Service areas ---------- */
  areasIntro: {
    eyebrow: "Service areas",
    title: "Proudly serving Greater Pittsburgh and surrounding communities.",
    sub: "Roofing, siding and gutter services across Westmoreland County and Allegheny County.",
    note: "Not sure if your property is within the service area? Call (412) 722-2008.",
  },

  serviceAreas: [
    "Greensburg",
    "Monroeville",
    "Murrysville",
    "North Huntingdon",
    "Penn Hills",
    "Pittsburgh",
    "Westmoreland County",
    "Allegheny County",
    "Greater Pittsburgh",
  ],

  /* ---------- FAQ ---------- */
  faqsIntro: {
    eyebrow: "FAQ",
    title: "Frequently asked questions.",
  },

  faqs: [
    {
      q: "What areas do you serve?",
      a: "Top Roofing Solutions serves Greater Pittsburgh, including Westmoreland County and Allegheny County. Listed communities include Greensburg, Monroeville, Murrysville, North Huntingdon, Penn Hills and Pittsburgh.",
    },
    {
      q: "Do you offer free roof inspections?",
      a: "The supplied business information lists free storm inspections. Contact the team at (412) 722-2008 to arrange an inspection.",
    },
    {
      q: "What roofing services do you provide?",
      a: "Services include residential roof replacement, leak repairs, hail and wind damage inspections, and storm restoration.",
    },
    {
      q: "Can you help with storm damage?",
      a: "Storm damage inspections and restoration are among the listed services. An inspection can help identify visible damage and determine possible next steps.",
    },
    {
      q: "Do you install siding?",
      a: "The listed siding services include vinyl and fiber cement siding installation and repair.",
    },
    {
      q: "Do you install seamless gutters?",
      a: "Yes. Seamless gutters and gutter guard protection are among the listed services.",
    },
    {
      q: "How can I schedule an inspection?",
      a: "Call (412) 722-2008 or submit the inspection request form on this website.",
    },
  ],

  /* ---------- Final CTA ---------- */
  cta: {
    title: "Ready to protect your home's exterior?",
    text: "Schedule your free roof and storm damage inspection with Top Roofing Solutions.",
    primary: {
      label: "Schedule Your Free Inspection",
      href: "#quote",
    },
  },

  /* ---------- Footer ---------- */
  footer: {
    year: 2026,
    about:
      "Top Roofing Solutions provides roofing, storm damage restoration, siding and gutter services across Greater Pittsburgh, Westmoreland County and Allegheny County, Pennsylvania.",
    social,
  },
};

export type Site = typeof site;
