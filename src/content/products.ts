import type { Product } from "./types";

/**
 * Product copy is transcribed from the client's per-product content documents
 * in development_resources/WEBSITE REVAMP/PRODUCTS/.
 */

export const products: Product[] = [
  {
    slug: "branded-mats",
    name: "Branded Mats",
    summary:
      "Custom logo entrance mats that clean, protect and put your brand underfoot.",
    cardImage: "/images/products/mats/oasis-reception.webp",
    hero: {
      headline: "Custom Branded Entrance Mats That Leave a Lasting Impression",
      subheadline:
        "Premium quality mats designed for heavy foot traffic, brand visibility and cleaner entrances.",
      image: "/images/products/mats/mugg-and-bean.webp",
      imageAlt:
        "Charcoal branded entrance mat with a printed logo at a restaurant doorway",
    },
    overview: {
      title: "Why Choose FloorCode's Branded Mats?",
      body: "Branded entrance mats are a simple yet powerful branding and hygiene tool. They reinforce your brand message while keeping your floors clean and safe. At FloorCode Zimbabwe, we custom-make mats to match your logo, size requirements and traffic conditions.",
      highlights: [
        "Full-colour logo printing",
        "Indoor & outdoor options",
        "Heavy-duty, long-lasting materials",
        "Slip-resistant backing",
        "Custom sizes & shapes",
      ],
    },
    typesTitle: "Every Type of Branded Mat",
    types: [
      {
        name: "Coir Logo Mats",
        description:
          "Natural coconut-fibre mats with your logo printed or embedded. Rustic, eco-friendly and an excellent scraper.",
        bestFor: "Outdoor or semi-covered entrances",
        traffic: "Medium to High",
        features: [
          "Excellent scraper function",
          "Rustic, eco-friendly appearance",
          "Durable and weather-resistant",
          "Optional anti-slip rubber backing",
        ],
        image: "/images/products/mats/hello-coir.webp",
      },
      {
        name: "Rubber Scraper Mats",
        description:
          "Heavy-duty rubber mats with deep tread and a logo insert or screen print, built for the dirtiest entry points.",
        bestFor: "Outdoor, high-dirt entrances",
        traffic: "High",
        features: [
          "All-weather durability",
          "Raised pattern scrapes mud and grit",
          "High-contrast custom branding",
        ],
        image: "/images/products/mats/mica-hardware.webp",
      },
      {
        name: "Nylon Printed Logo Mats",
        description:
          "High-resolution printed mats in soft nylon pile on a nitrile rubber backing — vivid colour for reception areas.",
        bestFor: "Indoor entrances and receptions",
        traffic: "Medium to High",
        features: [
          "Vivid full-colour logo printing",
          "Absorbent and fast-drying",
          "Slip-resistant",
        ],
        image: "/images/products/mats/totalenergies.webp",
      },
      {
        name: "HD Tufted Logo Mats",
        description:
          "Premium loop-pile tufted mats that give the logo real texture and depth.",
        bestFor: "Indoor commercial entrances and brand displays",
        traffic: "Medium",
        features: [
          "Distinct textured logo look",
          "High visual impact",
          "Custom shapes and sizes available",
        ],
        image: "/images/products/mats/eisobase-crest.webp",
      },
      {
        name: "Printed PVC Mats",
        description:
          "Lightweight PVC base mats with printed logos — ideal for short-term or budget branding.",
        bestFor: "Promotions, events, indoor low-traffic areas",
        traffic: "Low",
        features: [
          "Economical and flexible",
          "Easy to clean",
          "Great for marketing campaigns",
        ],
        image: "/images/products/mats/accessibility-mat.webp",
      },
      {
        name: "Carpet Inlay Mats",
        description:
          "Logos formed from precisely cut coloured carpet pieces — the sharpest, longest-lasting logo reproduction we make.",
        bestFor: "Premium entrances where design sharpness matters",
        traffic: "High",
        features: [
          "Sharp, long-lasting logo inlay",
          "Heavy-duty pile",
          "Luxurious finish",
        ],
        image: "/images/products/mats/beauty-bar-inlay.webp",
      },
      {
        name: "Anti-Fatigue Branded Mats",
        description:
          "Cushioned standing mats carrying your logo, designed to reduce fatigue for staff on their feet all day.",
        bestFor: "Counters, receptions, workstations",
        traffic: "Low to Medium",
        features: ["Cushioned base", "Slip-resistant", "Fully brandable"],
        image: "/images/products/mats/pharmacy-entrance.webp",
      },
      {
        name: "Custom-Shaped Mats",
        description:
          "Mats cut to any outline — your logo shape, a footprint, lettering — for activations and retail theatre.",
        bestFor: "Brand activations and promotions",
        traffic: "Low to Medium",
        features: [
          "Eye-catching branding",
          "Ideal for experiential marketing",
          "Any shape or size",
        ],
        image: "/images/products/mats/ame-de-fleur-green.webp",
      },
    ],
    applicationsTitle: "Industries We Serve",
    applications: [
      "Banks & financial institutions",
      "Retail stores",
      "Hotels & lodges",
      "Government & embassies",
      "Schools & universities",
      "Showrooms",
      "Pharmacies",
      "Gyms",
    ],
    placements: [
      "Main entrances",
      "Receptions",
      "Cashier points",
      "Corridors",
      "Outdoor walk-ins",
      "Events & activations",
    ],
    benefitsTitle: "What a Branded Mat Does for You",
    benefits: [
      "Enhances your brand image from the first step",
      "Keeps floors clean and dry",
      "Prevents slips and accidents",
      "Protects the flooring underneath from wear",
      "Welcomes visitors professionally",
      "Puts marketing to work in a physical space",
    ],
    customisation: [
      {
        label: "Sizes",
        value: "60×90cm, 90×150cm, 120×180cm — or fully custom",
      },
      { label: "Shapes", value: "Rectangle, round, or cut to your logo" },
      { label: "Colour", value: "Pantone matching to your brand palette" },
      { label: "Materials", value: "Coir, nylon, rubber, PVC" },
      { label: "Print types", value: "Full-colour, inlay, textured, embossed" },
    ],
    gallery: [
      {
        src: "/images/products/mats/smashing-beans.webp",
        alt: "Charcoal branded mat with a full-colour coffee-brand logo",
        caption: "Full-colour nylon print, hospitality entrance",
      },
      {
        src: "/images/products/mats/cliff-and-tony-energy.webp",
        alt: "Branded mat with a green Africa-shaped logo on charcoal pile",
        caption: "Corporate logo mat, energy sector",
      },
      {
        src: "/images/products/mats/trinity-methodist-church.webp",
        alt: "Church entrance mat with a circular crest and welcome message",
        caption: "Crest reproduction with welcome message",
      },
      {
        src: "/images/products/mats/suzuki-showroom-runner.webp",
        alt: "Long branded runner mat in a motorcycle showroom",
        caption: "Showroom runner, custom length",
      },
      {
        src: "/images/products/mats/hotel-room-number-mats.webp",
        alt: "Fanned stack of numbered hospitality mats",
        caption: "Numbered mats for a hospitality roll-out",
      },
      {
        src: "/images/products/mats/manzi-water.webp",
        alt: "Charcoal entrance mat with a light corporate wordmark",
        caption: "Minimal wordmark on charcoal ribbed pile",
      },
      {
        src: "/images/products/mats/george-b-lodge.webp",
        alt: "Boutique lodge entrance mat with a gold monogram",
        caption: "Gold monogram, boutique hospitality",
      },
      {
        src: "/images/products/mats/skincare-studio.webp",
        alt: "Branded mat with a pink logo on a rubber-edged scraper base",
        caption: "Rubber-edged scraper with brand-colour print",
      },
      {
        src: "/images/products/mats/toyota-showroom-runners.webp",
        alt: "Pair of branded runner mats laid through a vehicle showroom",
        caption: "Paired runners defining a showroom walkway",
      },
      {
        src: "/images/products/mats/old-river-restaurant.webp",
        alt: "Light grey branded mat with a restaurant script logo",
        caption: "Script logo reproduction on light pile",
      },
      {
        src: "/images/products/mats/wellesley-station.webp",
        alt: "Dark commercial entrance mat with a subtle logo",
        caption: "Subtle tonal branding for a corporate lobby",
      },
      {
        src: "/images/products/mats/husqvarna-showroom.webp",
        alt: "Long branded mat in a machinery showroom entrance",
        caption: "Long-format mat for a wide entrance",
      },
    ],
    testimonials: [
      {
        quote:
          "FloorCode's branded mats elevated the look of our store. Clean, durable and professional.",
        author: "Amanda N.",
        role: "Retail Manager, Borrowdale",
      },
      {
        quote:
          "We've worked with FloorCode on multiple locations. Their mats are always on-brand and on time.",
        author: "Tawanda M.",
        role: "Facilities Supervisor",
      },
    ],
    faqs: [
      {
        question: "How long does it take to make branded mats?",
        answer: "Usually 5–7 working days after logo approval.",
      },
      {
        question: "Can I order just one mat?",
        answer: "Yes. We handle both bulk and individual orders.",
      },
      {
        question: "Are your mats washable?",
        answer:
          "Yes. Most are easy to clean with a vacuum, hose or stiff brush.",
      },
      {
        question: "Do you deliver?",
        answer: "Yes, we deliver nationwide.",
      },
    ],
    seo: {
      title: "Branded Mats Zimbabwe | Custom Logo Mats",
      description:
        "Custom branded mats for banks, offices, shops and events in Zimbabwe. High-quality, durable, full-colour logo mats — indoor and outdoor. Get a quote from FloorCode.",
      keywords: [
        "branded mats Zimbabwe",
        "logo mats Harare",
        "entrance mats with logos",
        "personalized mats",
        "floor branding solutions",
      ],
    },
  },

  {
    slug: "epoxy-flooring",
    name: "Epoxy Flooring",
    summary:
      "Seamless, chemical-resistant resin floors for industrial, commercial and decorative spaces.",
    cardImage: "/images/products/epoxy/warehouse-self-levelling.webp",
    hero: {
      headline: "Durable. Seamless. Stylish. Epoxy Flooring Built to Last",
      subheadline:
        "Industrial-strength epoxy floors for warehouses, commercial buildings, garages, homes and more — professionally installed by FloorCode Zimbabwe.",
      image: "/images/products/epoxy/industrial-hall.webp",
      imageAlt: "Glossy grey epoxy floor running the length of an industrial hall",
    },
    overview: {
      title: "What Is Epoxy Flooring?",
      body: "Epoxy flooring is a high-performance floor coating made from a two-part resin system that cures into a seamless, chemical-resistant surface. It's ideal for heavy-duty use, offering a blend of durability, aesthetics and easy maintenance.",
      highlights: [
        "Seamless — nowhere for dirt to collect",
        "Chemical and abrasion resistant",
        "5–15 year lifespan",
        "Anti-slip finishes available",
        "Fully colour-customisable",
      ],
    },
    typesTitle: "Choose the Right Epoxy for Your Space",
    types: [
      {
        name: "Self-Levelling Epoxy",
        description:
          "A smooth, seamless finish that flows out flat across large indoor areas.",
        bestFor: "Warehouses, showrooms, manufacturing plants",
        image: "/images/products/epoxy/warehouse-white.webp",
      },
      {
        name: "Metallic Epoxy",
        description:
          "Metallic pigments swirled into the resin for a decorative, one-of-a-kind finish.",
        bestFor: "Luxury homes, offices, salons, boutiques",
        image: "/images/products/epoxy/metallic-showroom.webp",
      },
      {
        name: "Quartz-Filled Epoxy",
        description:
          "Graded quartz sand blended into the system for extra slip resistance and durability.",
        bestFor: "Bathrooms, commercial kitchens, wet zones",
        image: "/images/products/epoxy/quartz-broadcast.webp",
      },
      {
        name: "Anti-Slip Epoxy",
        description:
          "A textured surface engineered for safety in high-traffic or wet areas.",
        bestFor: "Slopes, entrances, wash bays",
        image: "/images/products/epoxy/anti-slip-textured.webp",
      },
      {
        name: "Epoxy Flake Floors",
        description:
          "Coloured vinyl flakes broadcast into the base coat and sealed — decorative and hard-wearing.",
        bestFor: "Garages, sports facilities, clinics",
        image: "/images/products/epoxy/flake-detail.webp",
      },
      {
        name: "Epoxy Mortar Flooring",
        description:
          "Our strongest system — crushed quartz or silica for structural strength under punishing loads.",
        bestFor: "Factories, food processing, heavy vehicle workshops",
        image: "/images/products/epoxy/factory-span.webp",
      },
    ],
    applicationsTitle: "Epoxy Flooring Is Perfect For…",
    applications: [
      "Warehouses & workshops",
      "Hospitals & clinics",
      "Garages & driveways",
      "Retail stores & supermarkets",
      "Restaurants & commercial kitchens",
      "Offices & reception areas",
      "Salons, boutiques and homes",
    ],
    benefitsTitle: "Why Choose FloorCode's Epoxy Floors?",
    benefits: [
      "Seamless and easy to clean",
      "Chemically and abrasion resistant",
      "Long lifespan of 5–15 years",
      "Aesthetic and fully customisable",
      "Slip-resistant options available",
      "UV and heat resistant systems available",
      "Cost-effective over the life of the floor",
    ],
    processTitle: "Our Proven Epoxy Application Process",
    process: [
      {
        title: "Site inspection & quotation",
        description:
          "We measure, test the substrate for moisture and flatness, and price the right system for the use case.",
      },
      {
        title: "Surface preparation",
        description:
          "Diamond grinding and cleaning to open the concrete and guarantee adhesion.",
      },
      {
        title: "Primer application",
        description:
          "A penetrating primer seals the slab and locks the build-up to the substrate.",
      },
      {
        title: "Base coat & design layers",
        description:
          "The body of the system goes down, plus flakes, quartz or metallic pigments where specified.",
      },
      {
        title: "Topcoat sealing",
        description:
          "A clear topcoat delivers the final sheen, chemical resistance and slip rating.",
      },
      {
        title: "Curing & handover",
        description:
          "24–72 hours to cure depending on system and thickness, then a walkthrough and care briefing.",
      },
    ],
    gallery: [
      {
        src: "/images/products/epoxy/warehouse-self-levelling.webp",
        alt: "White self-levelling epoxy floor in an empty warehouse",
        caption: "Self-levelling epoxy — warehouse",
      },
      {
        src: "/images/products/epoxy/line-marked-walkway.webp",
        alt: "Grey epoxy floor with blue and yellow safety walkway markings",
        caption: "Line-marked safety walkways",
      },
      {
        src: "/images/products/epoxy/metallic-kitchen.webp",
        alt: "Metallic epoxy floor with marble-like veining in a kitchen",
        caption: "Metallic epoxy — residential kitchen",
      },
      {
        src: "/images/products/epoxy/garage-blue-flake.webp",
        alt: "Blue and grey flake epoxy floor in a domestic garage",
        caption: "Flake epoxy — garage",
      },
      {
        src: "/images/products/epoxy/parking-deck.webp",
        alt: "Epoxy-coated parking deck with yellow bay markings",
        caption: "Parking deck with bay marking",
      },
      {
        src: "/images/products/epoxy/hospital-corridor.webp",
        alt: "Long clinical corridor with a seamless resin floor",
        caption: "Seamless hygienic corridor",
      },
      {
        src: "/images/products/epoxy/roller-application.webp",
        alt: "Installer rolling epoxy resin onto a prepared concrete floor",
        caption: "Topcoat application in progress",
      },
      {
        src: "/images/products/epoxy/grinding-preparation.webp",
        alt: "Operator diamond-grinding a concrete slab before coating",
        caption: "Diamond grinding — surface preparation",
      },
      {
        src: "/images/products/epoxy/black-metallic.webp",
        alt: "Black metallic epoxy floor with a high-gloss reflection",
        caption: "Black metallic, high gloss",
      },
      {
        src: "/images/products/epoxy/quartz-patio.webp",
        alt: "Quartz-broadcast epoxy on a covered outdoor patio",
        caption: "Quartz broadcast — covered patio",
      },
      {
        src: "/images/products/epoxy/polished-flake-corridor.webp",
        alt: "Polished flake epoxy corridor reflecting overhead lights",
        caption: "Polished flake corridor",
      },
      {
        src: "/images/products/epoxy/residential-garage.webp",
        alt: "Clean domestic garage with a light grey resin floor",
        caption: "Residential garage refit",
      },
    ],
    testimonials: [
      {
        quote:
          "Our warehouse floor used to crack and collect dust. Now it's easy to clean, durable and professional-looking.",
        author: "David K.",
        role: "Logistics Manager",
      },
      {
        quote:
          "They installed a beautiful metallic floor in our salon — clients compliment it all the time.",
        author: "Fadzi C.",
        role: "Salon Owner",
      },
    ],
    faqs: [
      {
        question: "How long does epoxy flooring last?",
        answer: "5–15 years depending on use and maintenance.",
      },
      {
        question: "How long before I can use the floor?",
        answer: "Curing takes 24–72 hours depending on type and thickness.",
      },
      {
        question: "Can epoxy be applied to old concrete?",
        answer: "Yes, after proper surface preparation.",
      },
      {
        question: "Is epoxy slippery?",
        answer: "We offer anti-slip finishes wherever safety demands it.",
      },
      {
        question: "Do you cover areas outside Harare?",
        answer: "Yes — we work in Chitungwiza, Ruwa, Norton and further afield.",
      },
    ],
    seo: {
      title: "Epoxy Flooring Zimbabwe | Durable Seamless Coatings",
      description:
        "Industrial epoxy floors for warehouses, homes, shops and factories in Zimbabwe. Anti-slip, long-lasting, easy-to-clean flooring. Book a free site inspection.",
      keywords: [
        "epoxy flooring Zimbabwe",
        "epoxy flooring Harare",
        "garage floor coating",
        "industrial floor coating",
        "seamless flooring",
      ],
    },
  },

  {
    slug: "rubber-flooring",
    name: "Rubber Flooring",
    summary:
      "Shock-absorbing, slip-resistant floors for gyms, schools, workshops and industry.",
    cardImage: "/images/products/rubber/gym-tile-layout.webp",
    hero: {
      headline: "Tough. Safe. Flexible. Rubber Flooring for Every Space",
      subheadline:
        "Shock-absorbent, slip-resistant and highly durable rubber flooring — ideal for gyms, offices, play areas and industrial zones.",
      image: "/images/products/rubber/fitness-studio.webp",
      imageAlt: "Fitness studio with dark rubber flooring and training equipment",
    },
    overview: {
      title: "Built for Impact: Rubber Flooring by FloorCode Zimbabwe",
      body: "Rubber flooring is known for its resilience, safety and comfort underfoot. We supply and install a wide range of rubber flooring solutions that are tough enough for industrial use and comfortable enough for everyday spaces — gyms, offices, factories or schools.",
      highlights: [
        "Shock-absorbent and comfortable",
        "Slip-resistant, even when wet",
        "Noise-reducing",
        "Recycled and eco options",
      ],
    },
    typesTitle: "Types of Rubber Flooring We Offer",
    types: [
      {
        name: "Rubber Interlocking Tiles",
        description:
          "Heavy-duty tiles that lock together like puzzle pieces — quick to lay, easy to lift.",
        bestFor: "Gyms, workshops, garages, schools",
        features: [
          "Easy to install and remove",
          "Shock-absorbing and anti-fatigue",
          "Minimal glue or fixing needed",
        ],
        image: "/images/products/rubber/interlocking-install.webp",
      },
      {
        name: "Rubber Rolls",
        description:
          "Large continuous rolls for a near-seamless installation across big areas.",
        bestFor: "Commercial gyms, fitness studios, factory corridors",
        features: [
          "Covers large areas quickly",
          "Fewer joints means better hygiene",
          "Smooth or textured finishes",
        ],
        image: "/images/products/rubber/rolls-stacked.webp",
      },
      {
        name: "Rubber Mats (Loose Lay)",
        description:
          "Individual mats laid without adhesive — portable, targeted protection.",
        bestFor: "Entryways, weightlifting zones, standing desks",
        features: [
          "Portable and reusable",
          "Ideal for targeted use",
          "Available in several thicknesses",
        ],
        image: "/images/products/rubber/gym-heavy-tiles.webp",
      },
      {
        name: "Recycled Rubber (Eco Series)",
        description:
          "Tiles and rolls made from recycled tyres — sustainable, affordable and tough.",
        bestFor: "Playgrounds, garages, public gyms",
        features: [
          "Environmentally sustainable",
          "Durable and weather-resistant",
          "Black with colourful specks",
        ],
        image: "/images/products/rubber/corridor-heavy-duty.webp",
      },
      {
        name: "Coloured Rubber Tiles",
        description:
          "Plain or blended colour tiles for bright, child-friendly and branded spaces.",
        bestFor: "Schools, daycares, branded facilities",
        features: [
          "Bright and child-friendly",
          "Custom branding possible",
          "Slip-resistant finish",
        ],
        image: "/images/products/rubber/coin-grip-walkway.webp",
      },
      {
        name: "Anti-Slip Industrial Sheets",
        description:
          "Thick studded or ribbed rubber sheeting engineered for grip under heavy plant.",
        bestFor: "Factories, ramps, wash bays, vehicle workshops",
        features: [
          "Chemical and oil resistant",
          "Strong grip even when wet",
          "High durability under heavy equipment",
        ],
        image: "/images/products/rubber/industrial-sheet.webp",
      },
    ],
    applicationsTitle: "Where Rubber Floors Work Best",
    applications: [
      "Gyms & fitness studios",
      "Industrial plants & workshops",
      "Schools & daycares",
      "Play areas & playgrounds",
      "Retail shops & showrooms",
      "Garages & service bays",
      "Standing desks & offices",
      "Public spaces & corridors",
    ],
    benefitsTitle: "Why Choose Rubber?",
    benefits: [
      "Shock-absorbent and comfortable underfoot",
      "Slip-resistant surface",
      "Easy to clean and maintain",
      "Noise reduction properties",
      "Fire and heat resistant",
      "High durability under load",
      "Eco-friendly options available",
    ],
    processTitle: "We Handle It From Start to Finish",
    process: [
      {
        title: "Site visit & measurement",
        description:
          "We assess the substrate, traffic and use case, then measure up accurately.",
      },
      {
        title: "Surface preparation",
        description: "Grinding, cleaning and levelling so the floor lies flat.",
      },
      {
        title: "Layout planning",
        description:
          "Tile direction, colour zoning and transitions are set out before anything is fixed.",
      },
      {
        title: "Installation",
        description:
          "Glue-down or interlocking installation by our trained fitting teams.",
      },
      {
        title: "Finishing & clean-up",
        description: "Edge trims, thresholds and a fully cleaned handover.",
      },
      {
        title: "Maintenance plan (optional)",
        description:
          "Scheduled aftercare for large facilities that need the floor to keep performing.",
      },
    ],
    gallery: [
      {
        src: "/images/products/rubber/gym-tile-layout.webp",
        alt: "Gym floor laid in a checkerboard of rubber and timber-effect tiles",
        caption: "Zoned gym floor in interlocking tiles",
      },
      {
        src: "/images/products/rubber/coin-grip-roll.webp",
        alt: "Roll of coin-grip rubber flooring partially unrolled",
        caption: "Coin-grip rubber roll",
      },
      {
        src: "/images/products/rubber/checker-plate-detail.webp",
        alt: "Close-up of checker-plate rubber flooring texture",
        caption: "Checker-plate profile for grip",
      },
      {
        src: "/images/products/rubber/poolside-anti-slip.webp",
        alt: "Anti-slip rubber flooring beside an indoor pool",
        caption: "Anti-slip surface in a wet area",
      },
      {
        src: "/images/products/rubber/tile-installation.webp",
        alt: "Installer tapping a rubber tile into place with a mallet",
        caption: "Interlocking tile installation",
      },
      {
        src: "/images/products/rubber/corridor-heavy-duty.webp",
        alt: "Heavy-duty rubber flooring running down a service corridor",
        caption: "Heavy-duty corridor flooring",
      },
      {
        src: "/images/products/rubber/gym-heavy-tiles.webp",
        alt: "Thick black rubber gym tiles under kettlebells and dumbbells",
        caption: "Thick tiles for free-weight zones",
      },
      {
        src: "/images/products/rubber/industrial-sheet.webp",
        alt: "Textured industrial rubber sheet flooring underfoot",
        caption: "Industrial sheet with a ribbed profile",
      },
    ],
    testimonials: [
      {
        quote:
          "The interlocking rubber tiles were perfect for our gym. Easy to clean and tough enough for weightlifters.",
        author: "Tapiwa N.",
        role: "Gym Owner, Chitungwiza",
      },
      {
        quote:
          "FloorCode's team was professional and efficient. Our play area looks great and is super safe for kids.",
        author: "Sarah M.",
        role: "School Administrator",
      },
    ],
    faqs: [
      {
        question: "Can rubber flooring be used outdoors?",
        answer: "Yes — certain types, such as recycled rubber, are weatherproof.",
      },
      {
        question: "Is rubber safe for children?",
        answer: "Absolutely. It's non-toxic, cushioned and slip-resistant.",
      },
      {
        question: "Can I install rubber flooring myself?",
        answer:
          "Interlocking tiles are DIY-friendly, but we recommend professional installation for durability.",
      },
      {
        question: "How do I clean rubber flooring?",
        answer: "Mop with water and a mild detergent. Avoid harsh chemicals.",
      },
    ],
    seo: {
      title: "Rubber Flooring Zimbabwe | Gym, Industrial & School Floors",
      description:
        "Tough, slip-resistant rubber floors for gyms, schools, garages and industrial use. Interlocking tiles, rubber rolls and mats. Book a free quote from FloorCode Zimbabwe.",
      keywords: [
        "rubber flooring Zimbabwe",
        "gym rubber tiles",
        "interlocking rubber mats",
        "industrial rubber floors",
        "anti-slip rubber floors",
      ],
    },
  },

  {
    slug: "artificial-turf",
    name: "Artificial Turf",
    summary:
      "Realistic synthetic grass for lawns, schools, sports grounds and commercial landscaping.",
    cardImage: "/images/products/turf/stepping-stone-path.webp",
    hero: {
      headline: "Lush Green Turf Without the Hassle",
      subheadline:
        "High-quality artificial grass for residential lawns, schools, sports grounds, commercial landscaping and event decor — installed by professionals.",
      image: "/images/products/turf/lawn-wide.webp",
      imageAlt: "Wide manicured artificial lawn beside a modern home",
    },
    overview: {
      title: "Realistic, Low-Maintenance Grass Solutions",
      body: "Artificial turf is the smart alternative to natural grass — a green, vibrant lawn all year round without the cost of watering, mowing or fertilising. FloorCode Zimbabwe supplies and installs synthetic turf tailored to every space and use.",
      highlights: [
        "No watering, mowing or weeding",
        "Green all year round",
        "UV and heat resistant",
        "Child- and pet-safe",
      ],
    },
    typesTitle: "Types of Artificial Turf We Offer",
    types: [
      {
        name: "Landscape Turf (Soft Pile)",
        description:
          "Lush, natural-looking turf with soft blades for lawns and gardens.",
        bestFor: "Residential yards, office frontages, commercial landscaping",
        image: "/images/products/turf/garden-borders.webp",
      },
      {
        name: "Playground Turf",
        description:
          "Durable turf with added cushioning, installable over foam underlay for safe play.",
        bestFor: "Schools, daycares, crèches, playgrounds",
        image: "/images/products/turf/compact-yard.webp",
      },
      {
        name: "Sports Turf",
        description:
          "Hard-wearing short-pile turf built for soccer, hockey and tennis.",
        bestFor: "Sports fields, courts, training areas",
        image: "/images/products/turf/pile-macro.webp",
      },
      {
        name: "Event & Decorative Turf",
        description:
          "Lightweight, budget-friendly turf for exhibitions, weddings and activations.",
        bestFor: "Indoor/outdoor events, product launches, weddings",
        image: "/images/products/turf/courtyard-strip.webp",
      },
      {
        name: "Pet-Friendly Turf",
        description:
          "Drainage-optimised turf with odour-resistant backing for animal areas.",
        bestFor: "Homes with dogs, kennels, pet grooming spaces",
        image: "/images/products/turf/side-passage.webp",
      },
    ],
    applicationsTitle: "Artificial Turf Is Perfect For…",
    applications: [
      "Home lawns & gardens",
      "School play areas",
      "Sports grounds",
      "Commercial landscaping",
      "Event décor & weddings",
      "Pet zones",
      "Rooftop gardens & balconies",
      "Office outdoor areas",
    ],
    benefitsTitle: "Why Go Artificial?",
    benefits: [
      "No watering, mowing or weeding",
      "Green all year round",
      "UV- and heat-resistant",
      "Child- and pet-safe",
      "Fast drainage — dries quickly after rain",
      "Long-lasting: 8+ years with care",
      "Saves money over time",
    ],
    processTitle: "Installed Right, Lasts Long",
    process: [
      {
        title: "Site assessment & measurement",
        description:
          "We survey levels, drainage and access, then measure the area accurately.",
      },
      {
        title: "Base preparation",
        description: "Clearing, levelling and compacting a stable sub-base.",
      },
      {
        title: "Weed membrane",
        description: "A geotextile membrane stops growth coming back through.",
      },
      {
        title: "Turf laying & trimming",
        description:
          "Rolls are laid with the pile running the same way, joined and trimmed to the edge.",
      },
      {
        title: "Sand infill",
        description:
          "Kiln-dried sand infill where the specification calls for it, brushed into the pile.",
      },
      {
        title: "Clean-up & walkthrough",
        description: "Site cleared, edges checked and care guidance handed over.",
      },
    ],
    gallery: [
      {
        src: "/images/products/turf/stepping-stone-path.webp",
        alt: "Artificial lawn with a line of stepping stones across it",
        caption: "Landscape turf with stepping stones",
      },
      {
        src: "/images/products/turf/walkway-pavers.webp",
        alt: "Narrow turf walkway between white walls with inset pavers",
        caption: "Courtyard walkway",
      },
      {
        src: "/images/products/turf/pile-macro.webp",
        alt: "Macro view of artificial grass blades",
        caption: "Blade profile and pile detail",
      },
      {
        src: "/images/products/turf/terrace-lawn.webp",
        alt: "Rooftop terrace laid with artificial grass under a blue sky",
        caption: "Rooftop terrace lawn",
      },
      {
        src: "/images/products/turf/garden-borders.webp",
        alt: "Artificial lawn framed by planted garden borders",
        caption: "Residential lawn with planted borders",
      },
      {
        src: "/images/products/turf/poolside-lawn.webp",
        alt: "Artificial lawn beside a modern house and palm trees",
        caption: "Poolside landscaping",
      },
      {
        src: "/images/products/turf/side-passage.webp",
        alt: "Narrow side passage laid with artificial grass",
        caption: "Side passage — pet-friendly turf",
      },
      {
        src: "/images/products/turf/deck-edge.webp",
        alt: "Artificial lawn meeting a timber deck edge",
        caption: "Clean transition to decking",
      },
    ],
    testimonials: [
      {
        quote:
          "Our backyard has never looked better. No more muddy patches or mowing — just clean, green grass!",
        author: "Mr. and Mrs. Chari",
        role: "Borrowdale",
      },
      {
        quote:
          "We wanted a safe, clean play area for our preschool. FloorCode delivered beautifully.",
        author: "Fungai M.",
        role: "Preschool Owner",
      },
    ],
    faqs: [
      {
        question: "How long does turf last?",
        answer: "6–10 years with proper care.",
      },
      {
        question: "Does turf get hot in summer?",
        answer:
          "It warms up but cools quickly. Optional cooling infill is available.",
      },
      {
        question: "Can it be installed on concrete?",
        answer: "Yes, with special adhesives or fixing clips.",
      },
      {
        question: "How do I clean it?",
        answer: "Rinse with water. For debris, use a stiff brush or blower.",
      },
      {
        question: "Is it safe for pets and kids?",
        answer: "Absolutely — our turf is non-toxic and cushioned.",
      },
    ],
    seo: {
      title: "Artificial Turf Zimbabwe | Synthetic Grass for Landscaping & Play",
      description:
        "High-quality artificial grass for homes, schools, sports fields and event décor in Zimbabwe. Durable, low-maintenance turf installed by professionals.",
      keywords: [
        "artificial turf Zimbabwe",
        "synthetic grass Harare",
        "turf installation Zimbabwe",
        "artificial lawn",
        "school playground turf",
        "sports turf Harare",
      ],
    },
  },

  {
    slug: "putting-greens",
    name: "Putting Greens",
    summary:
      "True-roll golf turf and indoor greens for offices, homes and hospitality.",
    cardImage: "/images/products/putting/backyard-green-flag.webp",
    hero: {
      headline: "Bring Golf to Work — Custom Putting Greens for Offices & Homes",
      subheadline:
        "Transform your space into a fun, professional putting area with high-quality, true-roll synthetic turf — designed and installed by FloorCode Zimbabwe.",
      image: "/images/products/putting/garden-green-wide.webp",
      imageAlt: "Landscaped backyard putting green with a flag pin",
    },
    overview: {
      title: "Indoor Golf Greens for Relaxation, Recreation & Practice",
      body: "Our putting green turf offers a smooth, realistic ball roll for golf practice in any environment. Perfect for offices, homes, rooftops or recreational areas, it's both fun and functional. We custom design each green with or without holes, contours and fringe turf.",
      highlights: [
        "True-roll surface with fast bounce-back",
        "1 to 4 holes, contours and fringes",
        "Indoor or outdoor",
        "Optional branded logo zones",
      ],
    },
    typesTitle: "Putting & Specialty Turf We Offer",
    types: [
      {
        name: "Office Putting Green Turf",
        description:
          "Low-pile, true-roll turf installed in meeting rooms, lounges and break areas.",
        bestFor: "Offices, boardrooms, co-working spaces",
        features: [
          "Improves wellness and creativity",
          "Standard sizes or custom layouts",
          "Add multiple holes or cup targets",
        ],
        image: "/images/products/putting/office-corridor-bays.webp",
      },
      {
        name: "Home Backyard Putting Green",
        description:
          "Outdoor turf with customisable contours, cups and fringe zones.",
        bestFor: "Gardens, patios, rooftops",
        features: [
          "Durable under UV and weather",
          "Can be levelled or shaped with slopes",
          "Optional sand traps and flag pins",
        ],
        image: "/images/products/putting/landscaped-green.webp",
      },
      {
        name: "Mini-Golf Course Turf",
        description:
          "Full mini-golf holes complete with obstacles and branding.",
        bestFor: "Events, resorts, kids' parks, hotels",
        features: [
          "Complete 3–9 hole setups",
          "Portable or permanent",
          "Fun designs and colours available",
        ],
        image: "/images/products/putting/rooftop-mini-course.webp",
      },
      {
        name: "Indoor Recreational Turf",
        description:
          "Casual turf for creative relaxation zones in offices and homes.",
        bestFor: "Break rooms, showrooms, home corners",
        features: [
          "Decorative appeal",
          "Custom shapes and cutouts",
          "Pairs well with lounge seating",
        ],
        image: "/images/products/putting/indoor-range.webp",
      },
      {
        name: "Custom Logo-Branded Turf",
        description:
          "Turf with your logo or brand name embedded or printed into the surface.",
        bestFor: "Executive lounges, showrooms, activations",
        features: [
          "Sharp branding impression",
          "Durable and easy to clean",
          "Combine with putting zones",
        ],
        image: "/images/products/putting/practice-strip.webp",
      },
    ],
    applicationsTitle: "Why a Putting Green at Work or Home?",
    applications: [
      "Enhances relaxation and focus",
      "Cushioned, soft flooring",
      "Realistic putting practice",
      "Easy to clean and maintain",
      "Stylish, modern design",
      "Great for entertaining clients",
      "Boosts morale and team energy",
    ],
    benefitsTitle: "Designed to Fit Any Space",
    benefits: [
      "Shapes: straight, curved, L-shaped or circular",
      "1 to 4 holes with contours and slopes",
      "Border fringe grass and logo areas",
      "Install on floor, raised platform, or over sand/rubber underlay",
      "Accessories: golf cups, flags, scorecards, putters",
      "Optional lighting and signage",
    ],
    customisation: [
      { label: "Shape & size", value: "Straight, curved, L-shaped, circular" },
      { label: "Holes", value: "1 to 4, with contours and slopes" },
      { label: "Edging", value: "Border fringe grass, logo area or message" },
      {
        label: "Base",
        value: "On floor, raised platform, or over sand / rubber underlay",
      },
      {
        label: "Accessories",
        value: "Golf cups & flags, scorecards, putters, lighting, signage",
      },
    ],
    gallery: [
      {
        src: "/images/products/putting/backyard-green-flag.webp",
        alt: "Backyard putting green with a flag pin against a boundary wall",
        caption: "Backyard green with flag pin",
      },
      {
        src: "/images/products/putting/two-hole-green.webp",
        alt: "Two-hole putting green laid alongside a gravel border",
        caption: "Two-hole layout with gravel surround",
      },
      {
        src: "/images/products/putting/hole-and-pin.webp",
        alt: "Close-up of a putting green cup and striped flag pin",
        caption: "Cup and pin detail",
      },
      {
        src: "/images/products/putting/office-corridor-bays.webp",
        alt: "Office corridor fitted with putting bays and club racks",
        caption: "Office putting bays",
      },
      {
        src: "/images/products/putting/rooftop-mini-course.webp",
        alt: "Rooftop mini-golf course with timber obstacles",
        caption: "Rooftop mini-golf installation",
      },
      {
        src: "/images/products/putting/patio-green-night.webp",
        alt: "Curved patio putting green lit at night",
        caption: "Lit patio green",
      },
      {
        src: "/images/products/putting/ball-at-cup.webp",
        alt: "Golf ball resting at the lip of a cup on synthetic turf",
        caption: "True-roll surface",
      },
      {
        src: "/images/products/putting/poolside-green.webp",
        alt: "Putting green laid beside a swimming pool and deck",
        caption: "Poolside green",
      },
    ],
    testimonials: [
      {
        quote:
          "Everyone loves our putting green in the chill room. It keeps the team relaxed and the space creative.",
        author: "Munya T.",
        role: "Office Manager, Harare",
      },
      {
        quote:
          "The backyard putting green they installed was better than expected. My kids and I use it every day.",
        author: "Tendai M.",
        role: "Homeowner",
      },
    ],
    faqs: [
      {
        question: "Can you install a green indoors?",
        answer:
          "Yes. Office and lounge greens are one of our most requested installations — we work over existing floors or a raised platform.",
      },
      {
        question: "How many holes can I have?",
        answer:
          "Anywhere from one to four on a typical green, with contours and fringe zones to suit the space.",
      },
      {
        question: "Do you supply the accessories?",
        answer:
          "Golf cups, flags, scorecards, putters, lighting and signage can all be included in the package.",
      },
    ],
    seo: {
      title: "Putting Green Turf Zimbabwe | Indoor Golf Turf for Office & Home",
      description:
        "Custom putting green turf for offices, backyards and lounges in Zimbabwe. Professional installation, realistic roll and premium finish. Book a design consult today.",
      keywords: [
        "putting green turf Zimbabwe",
        "office golf turf",
        "home putting green",
        "mini-golf installation Zimbabwe",
        "synthetic putting turf Harare",
      ],
    },
  },

  {
    slug: "tufted-rugs",
    name: "Tufted Rugs",
    summary:
      "Custom hand-tufted rugs — luxury underfoot, in any shape, colour or logo.",
    cardImage: "/images/products/rugs/office-abstract.webp",
    hero: {
      headline: "Custom Tufted Rugs — Affordable Luxury Underfoot",
      subheadline:
        "Hand-tufted rugs made to your exact size, colour and design, from plush living-room pieces to logo rugs for corporate entrances.",
      image: "/images/products/rugs/organic-shape-lounge.webp",
      imageAlt: "Organic-shaped tufted rug in a modern living room",
    },
    overview: {
      title: "What Are Tufted Rugs?",
      body: "Tufted rugs are made by punching yarn through a fabric base with a tufting gun, then securing it with a secondary backing. Unlike woven rugs, they're faster to produce — which makes them more affordable while still delivering a luxurious feel and high-end appearance.",
      highlights: [
        "Luxurious comfort underfoot",
        "Vast range of colours, patterns and pile heights",
        "Premium look at a fraction of hand-knotted cost",
        "Personalise with logos or unique designs",
      ],
    },
    typesTitle: "Popular Styles Available",
    types: [
      {
        name: "Solid Colour Plush Rugs",
        description:
          "Deep, even pile in a single colour — the quietest way to warm a room.",
        bestFor: "Living rooms, bedrooms, home offices",
        image: "/images/products/rugs/swirl-accent.webp",
      },
      {
        name: "Patterned Rugs",
        description:
          "Geometric, floral or abstract designs tufted to your chosen palette.",
        bestFor: "Reception areas, boardrooms, hospitality",
        image: "/images/products/rugs/office-abstract.webp",
      },
      {
        name: "Logo-Branded Rugs",
        description:
          "Your logo or mark tufted in — sharp branding with a soft, premium finish.",
        bestFor: "Corporate entrances, exhibitions, retail stores",
        image: "/images/products/rugs/script-word-rug.webp",
      },
      {
        name: "Shaggy Tufted Rugs",
        description:
          "Long, loose pile for a cosy, tactile feel in relaxed spaces.",
        bestFor: "Bedrooms, lounges, reading corners",
        image: "/images/products/rugs/round-word-rug.webp",
      },
      {
        name: "Custom-Shaped Rugs",
        description:
          "Carved and cut to any outline — organic shapes, cutouts and irregular edges.",
        bestFor: "Feature spaces, showrooms, statement interiors",
        image: "/images/products/rugs/puzzle-tiles.webp",
      },
    ],
    applicationsTitle: "Common Uses",
    applications: [
      "Living rooms, bedrooms and home offices",
      "Hotels and restaurants",
      "Reception areas and boardrooms",
      "Corporate entrances",
      "Exhibitions and retail stores",
    ],
    benefitsTitle: "Why Choose FloorCode for Tufted Rugs?",
    benefits: [
      "Custom sizes and designs tailored to your exact specification",
      "Premium materials — durable yarns and strong backing",
      "Local expertise built on years of supplying flooring in Zimbabwe",
      "Quick turnaround compared to imported alternatives",
      "Affordable luxury: a premium look without hand-knotted pricing",
    ],
    gallery: [
      {
        src: "/images/products/rugs/organic-shape-lounge.webp",
        alt: "Organic-shaped cream and brown tufted rug in a lounge",
        caption: "Custom organic shape, two-tone",
      },
      {
        src: "/images/products/rugs/office-abstract.webp",
        alt: "Large abstract tufted rug in an open-plan office",
        caption: "Abstract statement rug, commercial interior",
      },
      {
        src: "/images/products/rugs/puzzle-tiles.webp",
        alt: "Interlocking puzzle-shaped tufted rug pieces in a living space",
        caption: "Modular puzzle-shaped rug set",
      },
      {
        src: "/images/products/rugs/swirl-accent.webp",
        alt: "Blue and cream swirl-patterned tufted accent rug",
        caption: "Swirl pattern accent rug",
      },
      {
        src: "/images/products/rugs/script-word-rug.webp",
        alt: "Tufted rug cut to the shape of a script word",
        caption: "Cut-to-shape lettering",
      },
      {
        src: "/images/products/rugs/bath-mat.webp",
        alt: "Soft pink tufted bath mat beside a bathtub",
        caption: "Custom bath mat",
      },
    ],
    testimonials: [
      {
        quote:
          "They matched our brand colours exactly and turned it around far quicker than an import would have taken.",
        author: "Rutendo K.",
        role: "Interior Designer, Harare",
      },
    ],
    faqs: [
      {
        question: "How do I care for a tufted rug?",
        answer:
          "Vacuum regularly, clean spills immediately with mild detergent and cold water, and consider a professional deep clean annually.",
      },
      {
        question: "Will the colours fade?",
        answer:
          "Avoid prolonged direct sunlight to keep colours vibrant. We can advise on placement during design.",
      },
      {
        question: "Can you tuft our company logo?",
        answer:
          "Yes. Send us your artwork and we'll match colours and produce a logo rug to your size.",
      },
    ],
    seo: {
      title: "Tufted Rugs Zimbabwe | Custom & Logo Rugs",
      description:
        "Custom hand-tufted rugs in Zimbabwe — plush, patterned, shaped and logo-branded. Premium materials, local production, quick turnaround from FloorCode.",
      keywords: [
        "tufted rugs Zimbabwe",
        "luxury rugs Harare",
        "custom rugs Zimbabwe",
        "logo rugs Zimbabwe",
        "branded rugs Harare",
        "premium rugs Zimbabwe",
      ],
    },
  },

  {
    slug: "carpets-and-soft-flooring",
    name: "Carpets & Soft Flooring",
    summary:
      "Wall-to-wall broadloom and modular carpet tiles for offices, homes and hospitality.",
    cardImage: "/images/services/carpet-tile-install.webp",
    hero: {
      headline: "Warm, Quiet, Comfortable — Carpeting Done Properly",
      subheadline:
        "Broadloom carpeting and modular carpet tiles supplied and fitted for office blocks, homes, conference rooms and hospitality spaces.",
      image: "/images/services/carpet-roll-store.webp",
      imageAlt: "Rolls of carpet stacked on a rack in a flooring showroom",
    },
    overview: {
      title: "Soft Flooring That Still Has to Work Hard",
      body: "Carpet does more than soften a room — it absorbs noise, insulates, and sets the tone of a space the moment someone walks in. We supply heavy-duty commercial ranges alongside domestic broadloom, and fit both properly: correct underlay, tensioned seams and clean transitions.",
      highlights: [
        "Broadloom wall-to-wall carpeting",
        "Heavy-duty office contract ranges",
        "Modular carpet tiles",
        "Glue-down or loose-lay",
      ],
    },
    typesTitle: "What We Supply & Fit",
    types: [
      {
        name: "Broadloom Wall-to-Wall",
        description:
          "Continuous carpet across the full floor area for a seamless, warm finish.",
        bestFor: "Offices, homes, conference rooms",
        image: "/images/services/carpet-roll-store.webp",
      },
      {
        name: "Heavy-Duty Office Carpets",
        description:
          "Contract-grade constructions rated for sustained commercial foot traffic.",
        bestFor: "Corporate floors, open-plan offices",
        image: "/images/services/carpet-tile-install.webp",
      },
      {
        name: "Modular Carpet Tiles",
        description:
          "Individually replaceable tiles — swap a damaged tile instead of relaying a floor.",
        bestFor: "Offices, call centres, high-wear zones",
        image: "/images/services/carpet-tile-install.webp",
      },
      {
        name: "Underlay & Carpet Design Layouts",
        description:
          "Correct underlay specification plus zoning, banding and colour layouts planned before fitting.",
        bestFor: "Any installation where the detail matters",
        image: "/images/services/consult-materials-range.webp",
      },
    ],
    applicationsTitle: "Where It Works",
    applications: [
      "Office blocks & open-plan floors",
      "Conference and boardrooms",
      "Hotels and lodges",
      "Homes and apartments",
      "Churches and halls",
      "Consulting rooms",
    ],
    benefitsTitle: "Why Carpet",
    benefits: [
      "Noticeable acoustic improvement in open-plan spaces",
      "Warm and comfortable underfoot",
      "Modular tiles keep long-term maintenance cheap",
      "Wide colour and texture range for brand alignment",
      "Fast installation with minimal disruption",
    ],
    gallery: [
      {
        src: "/images/services/carpet-tile-install.webp",
        alt: "Installer laying grey carpet tiles across an office floor",
        caption: "Modular carpet tile installation",
      },
      {
        src: "/images/services/carpet-roll-store.webp",
        alt: "Rolls of carpet in various colours stacked on a rack",
        caption: "Broadloom ranges in stock",
      },
      {
        src: "/images/services/consult-materials-range.webp",
        alt: "Display of carpet and flooring material rolls",
        caption: "Sample selection and specification",
      },
    ],
    testimonials: [
      {
        quote:
          "They re-carpeted our head office floor by floor, over weekends, without stopping a single day's work.",
        author: "Operations Manager",
        role: "Corporate client, Harare",
      },
    ],
    faqs: [
      {
        question: "Carpet tiles or broadloom?",
        answer:
          "Tiles for commercial floors where sections wear unevenly and need replacing; broadloom where you want an unbroken, softer finish.",
      },
      {
        question: "Can you work outside business hours?",
        answer:
          "Yes. Phased and after-hours installation is standard on occupied commercial floors.",
      },
    ],
    seo: {
      title: "Carpets & Carpet Tiles Zimbabwe | Office & Home Carpeting",
      description:
        "Wall-to-wall carpeting and modular carpet tiles supplied and installed across Zimbabwe. Heavy-duty office ranges, underlay and design layouts from FloorCode.",
      keywords: [
        "carpets Zimbabwe",
        "carpet tiles Harare",
        "office carpeting Zimbabwe",
        "wall to wall carpet Harare",
      ],
    },
  },

  {
    slug: "vinyl-laminate-and-tiling",
    name: "Vinyl, Laminate & Tiling",
    summary:
      "Water-resistant vinyl, wood-effect laminate and professional ceramic tiling.",
    cardImage: "/images/services/vinyl-plank-laying.webp",
    hero: {
      headline: "Hard Flooring, Precisely Fitted",
      subheadline:
        "Vinyl sheeting and planks, click-lock laminate and full tiling services for offices, retail, healthcare and homes.",
      image: "/images/services/spc-plank-cutting.webp",
      imageAlt: "Installer cutting a vinyl plank to length on site",
    },
    overview: {
      title: "Three Systems, One Standard of Fitting",
      body: "Vinyl, laminate and tile each solve a different problem — waterproofing, warmth, or hard-wearing permanence. What they share is that the finish lives or dies on the preparation. We screed, level and set out before a single board or tile goes down.",
      highlights: [
        "Waterproof vinyl planks and sheeting",
        "Click-lock laminate with proper expansion gaps",
        "Ceramic, porcelain and granite tiling",
        "Surface prep and screeding included",
      ],
    },
    typesTitle: "What We Install",
    types: [
      {
        name: "Vinyl Sheeting",
        description:
          "Woodgrain and stone-effect sheet vinyl — continuous, hygienic and water-resistant.",
        bestFor: "Healthcare, retail, kitchens",
        image: "/images/services/vinyl-plank-laying.webp",
      },
      {
        name: "Waterproof Vinyl Planks & Click-Lock PVC",
        description:
          "Rigid-core planks that click together over a level substrate — fast to fit, fully waterproof.",
        bestFor: "Offices, retail, apartments",
        image: "/images/services/spc-plank-cutting.webp",
      },
      {
        name: "Laminate Flooring",
        description:
          "Woodgrain laminate boards with correct underlay, expansion gaps and skirting.",
        bestFor: "Homes, offices, showrooms",
        image: "/images/services/laminate-installation.webp",
      },
      {
        name: "Ceramic, Porcelain & Granite Tiling",
        description:
          "Floor and wall tiling, including kitchens, bathrooms, outdoor and pool areas.",
        bestFor: "Residential, commercial, industrial",
        image: "/images/services/ceramic-tiling.webp",
      },
      {
        name: "Timber Floor Finishing",
        description:
          "Sanding, sealing and finishing of solid hardwood and engineered wood floors.",
        bestFor: "Homes, hospitality, heritage interiors",
        image: "/images/services/timber-floor-finishing.webp",
      },
    ],
    applicationsTitle: "Where It Works",
    applications: [
      "Offices and retail",
      "Healthcare and clinics",
      "Kitchens and bathrooms",
      "Homes and apartments",
      "Outdoor and pool areas",
      "Showrooms",
    ],
    benefitsTitle: "Why Work With Us",
    benefits: [
      "Substrate prep and screeding done before installation, not skipped",
      "Correct expansion gaps, trims and thresholds",
      "Tile cutting and layout design planned to the room",
      "Tile removal and replacement handled",
      "Scratch- and moisture-resistant options specified for the use case",
    ],
    gallery: [
      {
        src: "/images/services/vinyl-plank-laying.webp",
        alt: "Installer laying wood-effect vinyl planks",
        caption: "Vinyl plank installation",
      },
      {
        src: "/images/services/laminate-installation.webp",
        alt: "Laminate boards being fitted across an office floor",
        caption: "Laminate over acoustic underlay",
      },
      {
        src: "/images/services/ceramic-tiling.webp",
        alt: "Tiler bedding a ceramic floor tile into adhesive",
        caption: "Ceramic floor tiling",
      },
      {
        src: "/images/services/tile-setting.webp",
        alt: "Tiler setting out large-format tiles in a kitchen",
        caption: "Large-format tile setting out",
      },
      {
        src: "/images/services/timber-floor-finishing.webp",
        alt: "Freshly finished timber floor with a warm sheen",
        caption: "Timber floor finishing",
      },
      {
        src: "/images/services/hardwood-nailing.webp",
        alt: "Installer secret-nailing solid hardwood flooring",
        caption: "Solid hardwood installation",
      },
    ],
    testimonials: [
      {
        quote:
          "The screeding was the bit everyone else wanted to skip. FloorCode insisted on it and the floor is dead flat two years on.",
        author: "Project Manager",
        role: "Commercial fit-out, Harare",
      },
    ],
    faqs: [
      {
        question: "Can you lay vinyl over an existing tiled floor?",
        answer:
          "Often yes, provided the tiles are sound and we level the joints first. We'll confirm on a site visit.",
      },
      {
        question: "Do you handle tile removal?",
        answer:
          "Yes — removal, disposal, substrate repair and replacement are all part of the service.",
      },
    ],
    seo: {
      title: "Vinyl, Laminate & Tiling Zimbabwe | Supply & Installation",
      description:
        "Vinyl planks and sheeting, click-lock laminate and professional ceramic, porcelain and granite tiling across Zimbabwe. Surface prep and screeding included.",
      keywords: [
        "vinyl flooring Zimbabwe",
        "laminate flooring Harare",
        "tiling services Zimbabwe",
        "PVC flooring Harare",
      ],
    },
  },
];

export const productsBySlug = new Map(products.map((p) => [p.slug, p]));

export function getProduct(slug: string) {
  return productsBySlug.get(slug);
}
