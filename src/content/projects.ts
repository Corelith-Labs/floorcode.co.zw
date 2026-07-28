import type { Project } from "./types";

/**
 * From ABOUT US/project records/Our Project Records.docx, illustrated with
 * FloorCode's own installation photography.
 */
export const projectCategories = [
  "All",
  "Epoxy Flooring",
  "Branded Mats",
  "Rubber Flooring",
  "Carpets",
  "Artificial Turf",
] as const;

export const projects: Project[] = [
  {
    slug: "kujanga-meats",
    title: "Kujanga Meats",
    location: "Harare",
    category: "Epoxy Flooring",
    summary:
      "410m² of food-grade epoxy flooring with an anti-slip finish across a working meat processing facility.",
    outcome:
      "Delivered on time with zero downtime to operations — the plant kept running throughout.",
    images: [
      {
        src: "/images/projects/drew-road-01.webp",
        alt: "Food-grade epoxy floor with an anti-slip finish in a processing facility",
      },
      {
        src: "/images/projects/drew-road-02.webp",
        alt: "Seamless resin floor running between processing lines",
      },
      {
        src: "/images/projects/drew-road-preparation.webp",
        alt: "Concrete substrate being prepared ahead of epoxy application",
      },
    ],
  },
  {
    slug: "corporate-headquarters-borrowdale",
    title: "Corporate Office Headquarters",
    location: "Borrowdale, Harare",
    category: "Carpets",
    summary:
      "Custom logo entrance mats, epoxy reception floors and wall-to-wall carpeting across a corporate head office.",
    outcome:
      "Enhanced branding and aesthetics throughout the building's highest-traffic areas.",
    images: [
      {
        src: "/images/projects/borrowdale-01.webp",
        alt: "Reception floor finished in seamless resin at a corporate head office",
      },
      {
        src: "/images/projects/borrowdale-02.webp",
        alt: "Corporate interior with new flooring throughout",
      },
      {
        src: "/images/projects/borrowdale-application.webp",
        alt: "Floor finish being applied in a corporate reception area",
      },
    ],
  },
  {
    slug: "retail-chain-nationwide",
    title: "Retail Chain Stores",
    location: "Nationwide",
    category: "Branded Mats",
    summary:
      "Rubber flooring installation and branded entrance mats rolled out across a national retail chain.",
    outcome:
      "Nationwide roll-out delivered to consistent quality standards store by store.",
    images: [
      {
        src: "/images/projects/mat-marshalls.webp",
        alt: "Branded entrance mat installed at a retail store entrance",
      },
      {
        src: "/images/products/mats/savemor-retail.webp",
        alt: "Retail entrance mat with a full-colour brand logo",
      },
      {
        src: "/images/products/mats/mica-hardware.webp",
        alt: "Hardware retailer entrance mat with a printed logo",
      },
    ],
  },
  {
    slug: "private-residence-borrowdale-brooke",
    title: "Private Residence",
    location: "Borrowdale Brooke, Harare",
    category: "Epoxy Flooring",
    summary:
      "Designer epoxy floors paired with artificial grass landscaping for a private home.",
    outcome:
      "A luxury modern finish tailored end-to-end to the client's lifestyle.",
    images: [
      {
        src: "/images/projects/mac-residence-01.webp",
        alt: "Designer epoxy floor in a private residence",
      },
      {
        src: "/images/projects/mac-residence-02.webp",
        alt: "Decorative resin floor with a high-gloss finish",
      },
      {
        src: "/images/projects/mac-residence-03.webp",
        alt: "Residential interior with a seamless decorative floor",
      },
    ],
  },
  {
    slug: "industrial-plant-ruwa",
    title: "Industrial Plant",
    location: "Ruwa",
    category: "Epoxy Flooring",
    summary:
      "Heavy-duty polyurethane flooring specified for high traffic and chemical resistance.",
    outcome:
      "International standards applied throughout for safety and long-term durability.",
    images: [
      {
        src: "/images/products/epoxy/factory-span.webp",
        alt: "Heavy-duty resin floor spanning an industrial plant",
      },
      {
        src: "/images/products/epoxy/industrial-hall.webp",
        alt: "Industrial hall with a seamless high-build floor coating",
      },
      {
        src: "/images/projects/epoxy-process-board.webp",
        alt: "Sample board showing the epoxy build-up and finish options",
      },
    ],
  },
  {
    slug: "beira-mozambique",
    title: "Regional Project — Commercial Facility",
    location: "Beira, Mozambique",
    category: "Epoxy Flooring",
    summary:
      "A custom heavy-duty epoxy flooring solution for a commercial facility across the border.",
    outcome:
      "Demonstrated FloorCode Zimbabwe's ability to deliver to the same standard beyond our borders.",
    images: [
      {
        src: "/images/products/epoxy/warehouse-white.webp",
        alt: "Heavy-duty epoxy floor in a commercial warehouse facility",
      },
      {
        src: "/images/products/epoxy/line-marked-walkway.webp",
        alt: "Epoxy floor with safety walkway line marking",
      },
    ],
  },
  {
    slug: "dr-manyanga-surgery",
    title: "Dr. Manyanga Surgery",
    location: "Harare",
    category: "Rubber Flooring",
    summary:
      "Rubber flooring installation throughout a medical facility.",
    outcome:
      "A practical, hygienic and durable finish tailored to a healthcare environment.",
    images: [
      {
        src: "/images/projects/mcaz-installation-01.webp",
        alt: "Rubber flooring installed through a medical facility corridor",
      },
      {
        src: "/images/projects/mcaz-installation-02.webp",
        alt: "Hygienic rubber floor finish in a clinical setting",
      },
      {
        src: "/images/projects/mcaz-installation-03.webp",
        alt: "Rubber flooring installation underway at a healthcare facility",
      },
      {
        src: "/images/projects/mcaz-installation-04.webp",
        alt: "Completed rubber floor in a medical consulting area",
      },
    ],
  },
  {
    slug: "branded-mats-nationwide",
    title: "Branded Mats Programme",
    location: "Nationwide",
    category: "Branded Mats",
    summary:
      "Corporate branded entrance mats supplied to banks, retail outlets, schools and offices across the country.",
    outcome:
      "Boosted branding and professionalism while delivering durable, functional flooring at every entrance.",
    images: [
      {
        src: "/images/projects/mat-meikles.webp",
        alt: "Hospitality branded entrance mat installation",
      },
      {
        src: "/images/projects/mat-blue-bottle.webp",
        alt: "Corporate branded entrance mat with a full-colour logo",
      },
      {
        src: "/images/projects/mat-healthcare.webp",
        alt: "Healthcare facility branded entrance mat",
      },
      {
        src: "/images/projects/mat-environmental.webp",
        alt: "Institutional branded entrance mat with an emblem",
      },
      {
        src: "/images/products/mats/trinity-methodist-church.webp",
        alt: "Church entrance mat with a tufted crest and welcome message",
      },
      {
        src: "/images/products/mats/eisobase-crest.webp",
        alt: "Branded mat reproducing a detailed gold company crest",
      },
    ],
  },
];

export const projectsBySlug = new Map(projects.map((p) => [p.slug, p]));
