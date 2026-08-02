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
        src: "/images/floorcode/mat-teecherz.webp",
        alt: "Teecherz Home & Office branded entrance mat at a store doorway",
      },
      {
        src: "/images/products/mats/liquid-home.webp",
        alt: "Liquid Home branded entrance mat in bold orange",
      },
      {
        src: "/images/products/mats/eat-n-lick.webp",
        alt: "Eat 'n' Lick branded entrance runner inside a retail outlet",
      },
      {
        src: "/images/products/mats/sixeleven-butchery.webp",
        alt: "SixEleven Butchery branded entrance mat",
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
        src: "/images/projects/mcaz-01.webp",
        alt: "Rubber flooring installed through a medical facility corridor",
      },
      {
        src: "/images/projects/mcaz-02.webp",
        alt: "Hygienic rubber floor finish in a clinical setting",
      },
      {
        src: "/images/projects/mcaz-03.webp",
        alt: "Rubber flooring installation underway at a healthcare facility",
      },
      {
        src: "/images/projects/mcaz-04.webp",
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
        src: "/images/products/mats/fbc-kfc-chingwa.webp",
        alt: "FBC, KFC and Mr Chingwa branded entrance mats ready for delivery",
      },
      {
        src: "/images/products/mats/ecobank.webp",
        alt: "Ecobank branded entrance mat at a banking hall doorway",
      },
      {
        src: "/images/products/mats/stanbic.webp",
        alt: "Pair of Stanbic Bank branded entrance mats",
      },
      {
        src: "/images/products/mats/zta-world-of-wonders.webp",
        alt: "Zimbabwe Tourism Authority 'A World of Wonders' branded mat",
      },
      {
        src: "/images/products/mats/kutama-college.webp",
        alt: "St Francis Xavier's Kutama College crested entrance mat",
      },
      {
        src: "/images/products/mats/sam-levys-village.webp",
        alt: "Sam Levy's Village branded entrance mat",
      },
      {
        src: "/images/products/mats/doves.webp",
        alt: "Doves branded entrance mat",
      },
      {
        src: "/images/products/mats/ppc-cement.webp",
        alt: "PPC branded entrance mat in bold red",
      },
    ],
  },
];

export const projectsBySlug = new Map(projects.map((p) => [p.slug, p]));
