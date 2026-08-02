/**
 * Download manifest.
 *
 * To publish a new document: drop the PDF into `public/downloads/` and set
 * `file` + `size` below. Anything without a `file` renders as "Coming soon"
 * with a request-by-email CTA, so the page never links to a missing asset.
 */

export type Download = {
  slug: string;
  title: string;
  description: string;
  kind: "Company Profile" | "Catalogue" | "Price List" | "Specification";
  /** Path under /public, e.g. "/downloads/foo.pdf". Omit if not yet supplied. */
  file?: string;
  /** Human-readable file size, e.g. "9.4 MB". */
  size?: string;
  image: string;
  relatedProduct?: string;
};

export const downloads: Download[] = [
  {
    slug: "company-profile",
    title: "FloorCode Zimbabwe Company Profile",
    description:
      "Who we are, what we deliver, our credentials and a selection of completed projects — everything you need for a tender pack or supplier registration.",
    kind: "Company Profile",
    image: "/images/floorcode/crew-site-survey.webp",
    file: "/downloads/company_profile.pdf",
    size: "12.2 MB"

  },
  {
    slug: "putting-greens-catalogue",
    title: "Putting Greens & Specialty Turf Catalogue",
    description:
      "Full range of putting green and recreational turf systems, layouts, hole configurations and accessories.",
    kind: "Catalogue",
    file: "/downloads/floorcode-putting-greens-catalogue.pdf",
    size: "9.4 MB",
    image: "/images/products/putting/garden-green-wide.webp",
    relatedProduct: "putting-greens",
  },
  {
    slug: "branded-mats-catalogue",
    title: "Entrance Mats",
    description:
      "All eight mat constructions, standard and custom sizes, materials, print types and colour options.",
    kind: "Catalogue",
    image: "/images/floorcode/mat-teecherz.webp",
    relatedProduct: "branded-mats",
    file: "/downloads/entrance_mats_cat.pdf",
    size: "6 MB"
  },
  {
    slug: "epoxy-flooring-catalogue",
    title: "Epoxy Flooring Catalogue",
    description:
      "Self-levelling, metallic, quartz, flake, anti-slip and mortar systems with build-ups and typical applications.",
    kind: "Catalogue",
    file: "/downloads/floorcode-epoxy-flooring-catalogue.pdf",
    size: "30.3 MB",
    image: "/images/products/epoxy/metallic-showroom.webp",
    relatedProduct: "epoxy-flooring",
  },
  {
    slug: "rubber-flooring-catalogue",
    title: "Rubber Flooring Catalogue",
    description:
      "Interlocking tiles, rolls, mats, recycled and industrial sheet ranges with thicknesses and colourways.",
    kind: "Catalogue",
    image: "/images/products/rubber/gym-tile-layout.webp",
    relatedProduct: "rubber-flooring",
    file: "/downloads/rubber_flooring.pdf",
    size: "6.0 MB",
  },
  {
    slug: "artificial-turf-catalogue",
    title: "Artificial Turf Catalogue",
    description:
      "Landscape, playground, sports, event and pet-friendly turf ranges with pile heights and specifications.",
    kind: "Catalogue",
    image: "/images/products/turf/stepping-stone-path.webp",
    relatedProduct: "artificial-turf",
    file: "/downloads/artificial_turf_cat.pdf",
    size: "13.4 MB",
  },
  {
    slug: "services-catalogue",
    title: "Services Catalogue",
    description:
      "Our full ten-line service catalogue, from branded mats through to maintenance and aftercare plans.",
    kind: "Catalogue",
    image: "/images/floorcode/crew-epoxy-polish.webp",
    file: "/downloads/floorcode-services-catalogue.pdf",
    size: "8 KB",
  },
];

export const availableDownloads = downloads.filter((d) => d.file);
export const pendingDownloads = downloads.filter((d) => !d.file);
