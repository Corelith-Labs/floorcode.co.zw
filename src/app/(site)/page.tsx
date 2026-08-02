import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { CategoryCard, Arrow } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MembershipStrip } from "@/components/Credentials";
import { products } from "@/content/products";
import { serviceLines } from "@/content/services";
import { projects } from "@/content/projects";
import { awards } from "@/content/credentials";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Zimbabwe's Award-Winning Custom Flooring Experts",
  description: site.description,
  path: "/",
  image: "/images/products/epoxy/metallic-showroom.webp",
});

/**
 * Real installed work, in place of testimonials. The quotes supplied in the
 * brief were written as examples rather than gathered from clients, so nothing
 * is attributed to anyone until genuine feedback is collected.
 */
const clientWork = [
  {
    src: "/images/floorcode/mat-teecherz.webp",
    alt: "Teecherz Home & Office branded entrance mat",
    label: "Teecherz Home & Office",
  },
  {
    src: "/images/products/mats/ecobank.webp",
    alt: "Ecobank branded entrance mat at a banking hall doorway",
    label: "Ecobank",
  },
  {
    src: "/images/products/mats/stanbic.webp",
    alt: "Stanbic Bank branded entrance mats",
    label: "Stanbic Bank",
  },
  {
    src: "/images/products/mats/ppc-cement.webp",
    alt: "PPC branded entrance mat in bold red",
    label: "PPC",
  },
  {
    src: "/images/products/mats/liquid-home.webp",
    alt: "Liquid Home branded entrance mat",
    label: "Liquid Home",
  },
  {
    src: "/images/products/mats/zta-world-of-wonders.webp",
    alt: "Zimbabwe Tourism Authority branded mat",
    label: "Zimbabwe Tourism Authority",
  },
  {
    src: "/images/products/mats/doves.webp",
    alt: "Doves branded entrance mat",
    label: "Doves",
  },
  {
    src: "/images/products/mats/sam-levys-village.webp",
    alt: "Sam Levy's Village branded entrance mat",
    label: "Sam Levy's Village",
  },
];

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[38rem] items-center lg:min-h-[44rem]">
        <Image
          src="/images/floorcode/hero-strip.webp"
          alt="Polished metallic epoxy floor in a modern commercial showroom"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/70 to-black/30"
        />

        <div className="container-page py-20 lg:py-28">
          <p className="tagline mb-6 text-[0.6rem] text-neutral-300 sm:text-xs">
            {site.tagline}
          </p>
          <h1 className="max-w-4xl text-[length:var(--text-display-1)] text-white">
            Zimbabwe&rsquo;s Award-Winning Custom Flooring Experts
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-200 sm:text-xl">
            We deliver branded entrance mats, industrial epoxy floors, rubber
            tiles and more — built for durability, style and lasting performance
            across commercial, residential and industrial spaces.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/quote" size="lg">
              Request a Free Quote
            </ButtonLink>
            <WhatsAppLink
              label="Chat with Us on WhatsApp"
              variant="whatsapp"
              size="lg"
            >
              Chat with Us on WhatsApp
            </WhatsAppLink>
            <ButtonLink href="/projects" variant="inverse" size="lg">
              View Our Work
            </ButtonLink>
          </div>
        </div>
      </section>


      {/* Products */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What We Do"
            title="Flooring solutions for every kind of space"
            intro="Eight product lines, supplied and installed by our own teams — from a single branded mat to a full industrial resin floor."
          />
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-sm font-medium text-accent-text"
          >
            All products
            <Arrow />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <CategoryCard
              key={product.slug}
              href={`/products/${product.slug}`}
              title={product.name}
              description={product.summary}
              image={product.cardImage}
            />
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Services"
              title="Supply, installation, consultancy and aftercare"
              intro="We don't just sell flooring. We assess the substrate, specify the right system, install it with our own crews and maintain it afterwards."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/services">View Services Catalogue</ButtonLink>
              <ButtonLink href="/services/consultancy" variant="secondary">
                Flooring Consultancy
              </ButtonLink>
            </div>
          </div>

          <ul className="grid gap-px self-start bg-border sm:grid-cols-2 lg:col-span-7">
            {serviceLines.slice(0, 6).map((line) => (
              <li key={line.slug} className="bg-surface p-6">
                <h3 className="text-base text-ink">
                  {line.title.split(" — ")[0]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {line.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Projects */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our Work"
            title="See our work in action"
            intro={`${site.stats.projects} projects completed nationwide since ${site.founded} — corporate, industrial, medical and residential.`}
          />
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-accent-text"
          >
            Full projects gallery
            <Arrow />
          </Link>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects#${project.slug}`}
                className="group block border border-border transition-colors hover:border-accent"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-surface-muted">
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="eyebrow mb-2">{project.category}</p>
                  <h3 className="text-lg text-ink transition-colors group-hover:text-accent-text">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {project.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Award & credentials */}
      <Section tone="inverse">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Certified. Committed. Credible.</p>
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Award-winning flooring, {awards[0].year}
            </h2>
            <Rule className="my-6" />
            {/* Every award, not just the first — the list grows. */}
            <ul className="space-y-4">
              {awards.map((award) => (
                <li key={award.title} className="border-l-2 border-accent pl-5">
                  <p className="text-lg text-white">{award.title.trim()}</p>
                  <p className="mt-1 text-sm text-accent-text">
                    {award.awardedBy} · {award.year}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl text-neutral-300">
              We are a proud member of the{" "}
              <strong className="font-medium text-white">
                World Floor Covering Association
              </strong>
              , alongside memberships with the National Small Business Chamber,
              the Corporate Council on Africa and the SME Association of
              Zimbabwe. Our team holds FIDIC, ZIE, UNDP and project management
              credentials.
            </p>
            <ButtonLink href="/about" variant="inverse" className="mt-8">
              Our Credentials
            </ButtonLink>
          </div>
          <div className="lg:col-span-5">
            <MembershipStrip />
          </div>
        </div>
      </Section>

      {/* Client work — shown instead of testimonials, see clientWork above */}
      <Section tone="muted">
        <SectionHeading
          eyebrow="Our Work"
          title="Trusted by businesses across Zimbabwe"
          align="center"
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {clientWork.map((item) => (
            <li key={item.src} className="group">
              <div className="relative aspect-4/3 overflow-hidden bg-surface">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-2.5 text-sm text-ink-muted">{item.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Enquiry */}
      <Section id="enquiry">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Tell us about your floor"
              intro="Send us the basics and we'll come back with options and an accurate price. Site visits across Harare and surrounding areas are free."
            />
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-ink-muted">Call us</dt>
                <dd>
                  <a
                    href={site.phone.mobileHref}
                    className="text-lg text-ink transition-colors hover:text-accent-text"
                  >
                    {site.phone.mobile}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email.general}`}
                    className="text-lg text-ink transition-colors hover:text-accent-text"
                  >
                    {site.email.general}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Hours</dt>
                <dd className="text-ink">{site.hours[0].time}, Mon – Fri</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm kind="enquiry" source="homepage" />
          </div>
        </div>
      </Section>
    </>
  );
}
