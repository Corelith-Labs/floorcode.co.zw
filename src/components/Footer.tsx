import Link from "next/link";
import Image from "next/image";
import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";
import { site } from "@/content/site";
import { products } from "@/content/products";
import { memberships } from "@/content/credentials";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Mat Builder", href: "/mat-builder" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Suppliers & Trade", href: "/suppliers" },
  { label: "Downloads", href: "/downloads" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-neutral-1000 text-neutral-300">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="inverse" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              {site.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {memberships.slice(0, 2).map((m) => (
                <span
                  key={m.abbr}
                  className="flex h-11 items-center bg-white px-3"
                  title={m.name}
                >
                  <Image
                    src={m.logo}
                    alt={m.name}
                    width={160}
                    height={48}
                    className="h-6 w-auto object-contain"
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterHeading>Products</FooterHeading>
            <ul className="space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>{site.addressLine}</li>
              <li>
                <a
                  href={site.phone.landlineHref}
                  className="transition-colors hover:text-white"
                >
                  {site.phone.landline}
                </a>
              </li>
              <li>
                <a
                  href={site.phone.mobileHref}
                  className="transition-colors hover:text-white"
                >
                  {site.phone.mobile}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email.general}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email.general}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email.sales}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email.sales}
                </a>
              </li>
            </ul>

            <FooterHeading className="mt-8">Hours</FooterHeading>
            <ul className="space-y-1.5 text-sm text-neutral-400">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="text-neutral-300">{h.days}</span> — {h.time}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex gap-3">
              <Social href={site.social.facebook} label="Facebook">
                <path d="M13.5 8.5V6.8c0-.7.2-1.1 1.2-1.1h1.3V3.1A17 17 0 0 0 14 3c-2 0-3.4 1.2-3.4 3.5v2H8.3V11h2.3v7h2.9v-7h2l.3-2.5h-2.3Z" />
              </Social>
              <Social href={site.social.instagram} label="Instagram">
                <path d="M10.5 3h3c2 0 2.7.2 3.4.6a3.7 3.7 0 0 1 1.5 1.5c.4.7.6 1.4.6 3.4v3c0 2-.2 2.7-.6 3.4a3.7 3.7 0 0 1-1.5 1.5c-.7.4-1.4.6-3.4.6h-3c-2 0-2.7-.2-3.4-.6a3.7 3.7 0 0 1-1.5-1.5c-.4-.7-.6-1.4-.6-3.4v-3c0-2 .2-2.7.6-3.4A3.7 3.7 0 0 1 7.1 3.6c.7-.4 1.4-.6 3.4-.6Zm1.5 3.7a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Zm0 1.8a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm4.5-2.3a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
              </Social>
              <Social href={site.social.linkedin} label="LinkedIn">
                <path d="M6.4 8.6H3.9V18h2.5V8.6ZM5.1 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM18 12.6c0-2.6-1.4-3.8-3.3-3.8-1.5 0-2.2.8-2.6 1.4V8.6H9.6c0 .7 0 9.4 0 9.4h2.5v-5.2c0-.3 0-.6.1-.8.2-.5.7-1.1 1.6-1.1 1.1 0 1.6.9 1.6 2.2V18H18v-5.4Z" />
              </Social>
              <WhatsAppLink
                label="Footer social icon"
                aria-label="WhatsApp"
                unstyled
                className="flex h-9 w-9 items-center justify-center border border-neutral-800 text-neutral-400 transition-colors hover:border-accent hover:text-accent"
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 21 21"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M10.5 2.5a8 8 0 0 0-6.8 12.2L2.5 19l4.4-1.2A8 8 0 1 0 10.5 2.5Zm4.7 11.2c-.2.6-1.1 1.1-1.6 1.1-.4 0-.9.2-3-.8-2.5-1.2-4.1-3.9-4.2-4-.1-.2-1-1.4-1-2.6 0-1.3.6-1.9.9-2.1.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1.9 1.4 1 1.7 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.5-.1l1.9.9c.2.1.4.2.4.3 0 .1 0 .7-.2 1.3Z" />
                </svg>
              </WhatsAppLink>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="tagline text-[0.6rem] text-neutral-400">
            {site.tagline}
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`mb-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-white ${className}`}
    >
      {children}
    </h2>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center border border-neutral-800 text-neutral-400 transition-colors hover:border-accent hover:text-accent"
    >
      <svg width="21" height="21" viewBox="0 0 21 21" fill="currentColor">
        {children}
      </svg>
    </a>
  );
}
