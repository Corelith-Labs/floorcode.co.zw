import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { BenefitList } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { serviceLines, bonusServices } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Flooring Services in Zimbabwe",
  description:
    "Our full services catalogue: branded mats, epoxy, rubber, turf, putting greens, carpeting, vinyl, laminate, tiling and floor maintenance — supplied and installed nationwide.",
  path: "/services",
  image: "/images/services/flake-broadcast-install.webp",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHero
        eyebrow="Services"
        title="Ten service lines. One standard of delivery."
        intro="From a single branded mat to a full industrial resin floor — specified, supplied, installed and maintained by FloorCode Zimbabwe."
        image="/images/services/flake-broadcast-install.webp"
        imageAlt="Installer broadcasting decorative flakes into a resin floor"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        actions={
          <>
            <ButtonLink href="/quote" size="lg">
              Request a Free Quote
            </ButtonLink>
            <ButtonLink href="/services/consultancy" variant="inverse" size="lg">
              Flooring Consultancy
            </ButtonLink>
          </>
        }
      />

      <Section>
        <SectionHeading
          eyebrow="Services Catalogue"
          title="What we do"
          intro="Every line below is delivered by our own trained teams, with the same preparation, specification and handover discipline."
        />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {serviceLines.map((line, i) => (
            <article
              key={line.slug}
              id={line.slug}
              className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={`relative aspect-4/3 bg-surface-muted lg:col-span-5 ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={line.image}
                  alt={line.title}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="font-display text-3xl text-accent-text">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-[length:var(--text-display-4)] text-ink">
                  {line.title}
                </h2>
                <Rule className="my-5" />
                <p className="text-lg text-ink-muted">{line.summary}</p>
                <div className="mt-6">
                  <BenefitList items={line.items} columns={2} />
                </div>
                <ButtonLink
                  href="/quote"
                  variant="secondary"
                  size="sm"
                  className="mt-7"
                >
                  Quote this service
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="On Request"
              title="Bonus services"
              intro="Things we do that don't fit neatly into a catalogue line — usually because they happen before the floor does."
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-px bg-border sm:grid-cols-2">
              {bonusServices.map((service) => (
                <li key={service} className="bg-surface-muted p-6 text-ink">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="inverse">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Not sure which service you need?
            </h2>
            <p className="mt-4 text-neutral-300">
              Book a site visit. We&rsquo;ll assess the substrate, tell you what
              the floor actually needs, and quote it honestly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/quote" size="lg">
              Book a Site Visit
            </ButtonLink>
            <WhatsAppLink
              label="Chat on WhatsApp"
              variant="whatsapp"
              size="lg"
            >
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </Section>
    </>
  );
}
