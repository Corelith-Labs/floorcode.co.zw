import { products } from "@/content/products";
import { serviceLines } from "@/content/services";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      ...products.map((p) => ({
        label: p.name,
        href: `/products/${p.slug}`,
        description: p.summary,
      })),
      {
        label: "Mat Builder",
        href: "/mat-builder",
        description: "Design your own branded mat and price it live.",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "All Services",
        href: "/services",
        description: "Our full ten-line flooring services catalogue.",
      },
      {
        label: "Flooring Consultancy",
        href: "/services/consultancy",
        description: "Audits, specification, budgets and lifecycle planning.",
      },
      ...serviceLines.slice(0, 6).map((s) => ({
        label: s.title.split(" — ")[0],
        href: `/services#${s.slug}`,
        description: s.summary,
      })),
    ],
  },
  { label: "Projects", href: "/projects" },
  {
    label: "About",
    href: "/about",
    children: [
      {
        label: "About Us",
        href: "/about",
        description: "Our story, team, awards, certifications and memberships.",
      },
      {
        label: "Suppliers & Trade",
        href: "/suppliers",
        description: "Trade supply, partner network and vendor registration.",
      },
      {
        label: "Downloads",
        href: "/downloads",
        description: "Company profile and product catalogues.",
      },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
