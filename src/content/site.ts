/**
 * Single source of truth for company facts used across the site.
 * Figures come from the client brief, contact sheet and project records.
 */

export const site = {
  name: "FloorCode Zimbabwe",
  shortName: "FloorCode",
  tagline: "Quality, Precision Underfoot",
  /** Registered name, as stated in the client's Terms and Conditions. */
  legalName: "Code Oho Africa Corporation (Private) Limited",
  tradingName: "Floorcode Zimbabwe",
  /** Trading entity line shown in the footer and on contact surfaces. */
  entityLine: "Code Oho Africa Corporation t/a Floorcode Zimbabwe",
  founded: 2019,
  formerName: "The Mat Guys",
  url: "https://www.floorcodezim.com",
  description:
    "Zimbabwe's award-winning custom flooring experts. Branded entrance mats, industrial epoxy floors, rubber tiles, artificial turf and more — supplied and installed nationwide.",
  city: "Harare",
  country: "Zimbabwe",
  addressLine: "6667 Doma Road, Zimre Park",
  areaServed: [
    "Harare",
    "Chitungwiza",
    "Ruwa",
    "Norton",
    "Bulawayo",
    "Mutare",
    "Gweru",
  ],
  phone: {
    mobile: "+263 778 036 230",
    mobileHref: "tel:+263778036230",
    whatsapp: "263778036230",
  },
  // One inbox for everything. The keys are kept so callers stay expressive and
  // the routing can be split again later without touching every page.
  email: {
    general: "sales@floorcodezim.com",
    sales: "sales@floorcodezim.com",
    support: "sales@floorcodezim.com",
  },
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { days: "Saturday", time: "9:00 AM – 1:00 PM" },
    { days: "Sunday & Public Holidays", time: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/floorcodezim",
    instagram: "https://www.instagram.com/floorcodezim",
    linkedin: "https://www.linkedin.com/company/floorcodezim",
  },
  stats: {
    projects: "102+",
    yearsTrading: "5+",
    award: "Best Flooring Company 2025",
  },
} as const;

/** Builds a wa.me deep link with a pre-filled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.phone.whatsapp}`;
  const text =
    message ??
    "Hi FloorCode, I'd like to talk about a flooring project. Please get in touch.";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const enquiryInterests = [
  "Branded Mats",
  "Epoxy Flooring",
  "Rubber Flooring",
  "Artificial Turf",
  "Putting Greens",
  "Tufted Rugs",
  "Carpets & Soft Flooring",
  "Vinyl, Laminate & Tiling",
  "Flooring Consultancy",
  "Floor Maintenance",
  "Supplier / Trade Enquiry",
  "Other",
] as const;
