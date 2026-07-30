/**
 * Awards, certifications and memberships.
 * Award and membership facts come from Our Project Records.docx and the
 * ABOUT US/memberships logo files; certification list from the revamp brief.
 */

export type Award = {
  title: string;
  awardedBy: string;
  year: string;
  description?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  detail: string;
};

export type Membership = {
  name: string;
  abbr: string;
  logo: string;
  blurb: string;
  href?: string;
  featured?: boolean;
};

export const awards: Award[] = [
  {
    title: "Best Flooring Company",
    awardedBy: "Zimbabwe National Excellence Awards",
    year: "2025",
    description:
      "Recognised as Zimbabwe's leading flooring company for quality of delivery, technical standards and client outcomes across more than 102 completed projects.",
  },
  {
    title: "Master in Providing Full Suite of Floor and Surface Solutions ",
    awardedBy: "National Excellence Hall of Fame",
    year: "2025",
  },
  {
    title: "Excellence in Quality Epoxy Flooring Solutions",
    awardedBy: "Honourable Cabinet Summit Awards",
    year: "2025",
  },

];

export const certifications: Certification[] = [
  {
    name: "FIDIC",
    issuer: "International Federation of Consulting Engineers trained staff",
    detail:
      "Fundamentals of Net Zero and Infrastructure Integrity — international contract and integrity standards applied to our project delivery.",
  },
  {
    name: "Zimbabwe Institute of Engineers ",
    issuer: "ZIE affiliated engineers",
    detail:
      "Professional engineering membership underpinning our in-house civil engineering capability.",
  },
  {
    name: "UNDP / Cap-Net",
    issuer: "United Nations Development Programme trained staff",
    detail:
      "Sustainable development and capacity-building programmes informing our sustainable flooring practice.",
  },
  {
    name: "McKinsey Forward Programme",
    issuer: "McKinsey & Company trained Staff",
    detail:
      "Structured problem solving, digital and communication skills applied to client consultancy work.",
  },
  {
    name: "Project Management",
    issuer: "PMI & Google trained Staff",
    detail:
      "Formal project management training that shapes how we schedule, phase and hand over every installation.",
  },
];

export const memberships: Membership[] = [
  {
    name: "World Floor Covering Association",
    abbr: "WFCA",
    logo: "/images/logos/wfca.webp",
    blurb:
      "We are a proud member of the World Floor Covering Association — the global body for flooring professionals, connecting us to international standards, training and best practice.",
    href: "https://wfca.org",
    featured: true,
  },
  {
    name: "National Small Business Chamber",
    abbr: "NSBC",
    logo: "/images/logos/nsbc.webp",
    blurb:
      "Member of the NSBC, supporting business growth, networks and enterprise development.",
  },
  {
    name: "Corporate Council on Africa",
    abbr: "CCA",
    logo: "/images/logos/cca.webp",
    blurb:
      "Connected to the leading US–Africa business association, advancing trade and investment across the continent.",
  },
  {
    name: "SME Association of Zimbabwe",
    abbr: "SMEAZ",
    logo: "/images/logos/sme-assoc.webp",
    blurb:
      "Member of the SME Association of Zimbabwe, representing and developing local enterprise.",
  },
];

/** Short trust statements used on the homepage bar. */
export const trustPoints = [
  {
    stat: "102+",
    label: "Projects completed nationwide since 2019",
  },
  {
    stat: "2025",
    label: "Best Flooring Company — Zimbabwe National Excellence Awards",
  },
  {
    stat: "WFCA",
    label: "Proud member of the World Floor Covering Association",
  },
  {
    stat: "5+",
    label: "Years delivering commercial, industrial & residential floors",
  },
];
