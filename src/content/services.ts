import type { ServiceLine, Step } from "./types";

/**
 * Transcribed from SERVICES/FLOORCODE ZIMBABWE – SERVICES CATALOGUE.docx
 */
export const serviceLines: ServiceLine[] = [
  {
    slug: "branded-entrance-mats",
    title: "Branded Entrance Mats — Supply & Installation",
    summary:
      "High-impact mats custom-made with your logo or brand colours — for cleaner, safer entrances and powerful first impressions.",
    items: [
      "Coir logo mats",
      "Tufted logo mats",
      "Nylon printed logo mats",
      "Rubber scraper logo mats",
      "Carpet inlay mats",
      "PVC promotional mats",
      "Custom-shaped mats",
      "Anti-fatigue branded mats",
      "Bulk supply for institutions & chains",
    ],
    image: "/images/projects/mat-mashonaland-holdings.webp",
  },
  {
    slug: "epoxy-flooring",
    title: "Epoxy Flooring Services",
    summary:
      "Seamless, chemical-resistant and highly durable floors tailored for residential, commercial and industrial spaces.",
    items: [
      "Self-levelling epoxy",
      "Metallic epoxy",
      "Quartz-filled epoxy",
      "Epoxy flake floors",
      "Anti-slip epoxy coatings",
      "Epoxy mortar flooring",
      "Epoxy for garages, warehouses & kitchens",
      "Surface grinding & preparation",
    ],
    image: "/images/floorcode/crew-epoxy-polish.webp",
  },
  {
    slug: "rubber-flooring",
    title: "Rubber Flooring — Supply & Installation",
    summary:
      "Shock-absorbing, slip-resistant rubber floors for safety, durability and comfort underfoot in high-traffic areas.",
    items: [
      "Interlocking rubber tiles",
      "Rubber rolls",
      "Loose-lay rubber mats",
      "Anti-slip rubber flooring",
      "Industrial rubber sheets",
      "Recycled rubber (eco flooring)",
      "Coloured rubber for schools & playgrounds",
      "Gym & fitness flooring",
    ],
    image: "/images/floorcode/crew-rubber-install.webp",
  },
  {
    slug: "artificial-turf",
    title: "Artificial Turf — Supply & Installation",
    summary:
      "Low-maintenance, realistic synthetic grass for homes, schools, sports and commercial landscapes.",
    items: [
      "Landscape turf (soft pile)",
      "Playground turf",
      "Pet-friendly turf",
      "Event & decorative turf",
      "Sports turf (soccer, tennis, etc.)",
      "Commercial landscaping turf",
      "Turf for rooftops, gardens & offices",
    ],
    image: "/images/floorcode/crew-site-survey.webp",
  },
  {
    slug: "putting-greens",
    title: "Putting Greens & Recreational Turf",
    summary:
      "Premium synthetic golf turf systems for homes, offices and event spaces — perfect for relaxation or serious practice.",
    items: [
      "Office putting greens",
      "Backyard putting greens",
      "Mini-golf turf installation",
      "Indoor recreational turf",
      "Branded putting zones",
      "Customised layouts with holes, flags & contours",
    ],
    image: "/images/products/putting/garden-green-wide.webp",
  },
  {
    slug: "carpeting",
    title: "Wall-to-Wall Carpeting & Carpet Tiles",
    summary:
      "Soft, warm flooring options for office blocks, homes, conference rooms and hospitality spaces.",
    items: [
      "Broadloom wall-to-wall carpeting",
      "Heavy-duty office carpets",
      "Modular carpet tiles",
      "Glue-down or loose lay",
      "Underlay installation",
      "Carpet design layouts",
    ],
    image: "/images/stock/carpet-tiles-chevron-office.webp",
  },
  {
    slug: "vinyl-and-pvc",
    title: "Vinyl & PVC Flooring Installation",
    summary:
      "Stylish, durable and water-resistant floor coverings ideal for offices, retail and healthcare.",
    items: [
      "Vinyl sheeting (woodgrain, stone effect)",
      "Click-lock PVC tiles",
      "Waterproof vinyl planks",
      "PVC interlocking tiles",
      "Surface prep & screeding",
    ],
    image: "/images/stock/vinyl-grey-woodgrain.webp",
  },
  {
    slug: "laminate",
    title: "Laminate Flooring Installation",
    summary:
      "Elegant, cost-effective flooring with a wooden feel for homes and office spaces.",
    items: [
      "Woodgrain laminate boards",
      "Click system installation",
      "Underlay & expansion gaps",
      "Skirting installation",
      "Scratch- & moisture-resistant options",
    ],
    image: "/images/stock/laminate-room-dark.webp",
  },
  {
    slug: "tiling",
    title: "Tiling Services",
    summary:
      "Professional tiling solutions for floors and walls in residential, commercial and industrial projects.",
    items: [
      "Ceramic, porcelain & granite tiles",
      "Floor & wall tile installation",
      "Kitchen & bathroom tiling",
      "Outdoor & pool area tiling",
      "Tile cutting & layout design",
      "Tile removal & replacement",
    ],
    image: "/images/stock/tiling-adhesive-comb.webp",
  },
  {
    slug: "maintenance",
    title: "Floor Maintenance & Aftercare",
    summary: "Keep your flooring looking new with expert care services.",
    items: [
      "Floor polishing & recoating",
      "Epoxy & rubber floor rejuvenation",
      "Tile cleaning & regrouting",
      "Carpet deep cleaning",
      "Maintenance plans for commercial clients",
    ],
    image: "/images/floorcode/crew-floor-grinding.webp",
  },
];

export const bonusServices = [
  "Site visits & assessments",
  "3D floor design mockups",
  "Custom flooring proposals for architects & interior designers",
  "Corporate branding consultation (mats, turf, floors)",
  "Exhibition & event flooring setup",
];

/** From SERVICES/FLOORING CONSULTANCY SERVICES.docx */
export const consultancy = {
  headline: "Expert Guidance for Smart, Lasting Flooring Decisions",
  intro:
    "Whether you're building from scratch, renovating or upgrading, choosing the right floor system can be complex. At FloorCode Zimbabwe we go beyond installation — we offer professional flooring consultancy that helps you plan, budget and execute your flooring vision with confidence.",
  whatWeDo: [
    {
      title: "Site assessments & floor audits",
      description:
        "We inspect your existing surfaces and assess conditions — moisture, flatness, usage — before recommending a solution.",
    },
    {
      title: "Product & material recommendation",
      description:
        "We help you select the best-fit materials — epoxy, rubber, vinyl, carpet, tile or turf — based on traffic, aesthetics, budget and safety.",
    },
    {
      title: "Design & layout planning",
      description:
        "Layout optimisation, transitions, custom logos, drainage angles, slopes and finishes, tailored to your space.",
    },
    {
      title: "Cost estimation & budget planning",
      description:
        "A detailed cost breakdown so you can plan the investment, with premium, standard and economy options.",
    },
    {
      title: "Maintenance & lifecycle planning",
      description:
        "Cleaning methods, future repairs, recoating timelines and how to extend the lifespan of your floor.",
    },
    {
      title: "Client & contractor coordination",
      description:
        "We work alongside your project managers, interior designers and engineers to integrate flooring seamlessly into the build.",
    },
  ] satisfies Step[],
  audiences: [
    "Architects & interior designers",
    "Construction companies",
    "Facility managers",
    "Corporate clients",
    "Homeowners building or remodelling",
    "Schools, clinics & institutions",
    "Real estate developers",
    "NGOs managing community infrastructure",
  ],
  coverage: [
    "Branded mats — design, placement, size",
    "Epoxy floor systems — industrial, commercial, decorative",
    "Rubber flooring — safety zones, gyms, workspaces",
    "Artificial turf — playgrounds, landscapes, sports",
    "Vinyl, laminate & PVC flooring",
    "Carpeting & tiling",
    "Specialty floors — anti-slip, decorative, themed",
  ],
  whyConsult: [
    "Avoid costly mistakes",
    "Choose the best long-term option",
    "Match flooring to actual use cases",
    "Get professional specs to hand your contractor",
    "Save time, effort and money",
  ],
  credentials: [
    "Qualified civil engineer on staff",
    "Over 5 years of project experience",
    "Trained in sustainable development, project management and integrity standards",
    "Hands-on experience with Zimbabwean commercial & residential flooring needs",
    "Transparent advice with no hidden agendas",
  ],
  formats: [
    "On-site visits (Harare and surrounding areas)",
    "Virtual consultations",
    "Written recommendations & BOQs",
  ],
};
