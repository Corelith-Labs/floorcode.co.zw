import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { BenefitList, Arrow } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { supplyCategories, tradeBenefits, supplierRequirements, supplierProcess } from "@/content/suppliers";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Suppliers & Trade Supply",
  description:
    "FloorCode Zimbabwe supplies flooring materials to contractors, retailers, architects and developers nationwide — with trade pricing, specification support and nationwide delivery. Vendors can register to supply us.",
  path: "/suppliers",
  image: "/images/services/carpet-roll-store.webp",
  keywords: [
    "flooring supplier Zimbabwe",
    "trade flooring Harare",
    "bulk flooring supply Zimbabwe",
    "flooring distributor Zimbabwe",
    "become a supplier Zimbabwe",
  ],
});

export default function SuppliersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Suppliers & Trade", path: "/suppliers" },
        ])}
      />

      <PageHero
        eyebrow="Suppliers & Trade"
        title="Your flooring supplier — and a home for ours"
        intro="Trade and project supply for contractors, retailers, architects and developers. Plus vendor registration for suppliers who want to work with us."
        image="/images/services/carpet-roll-store.webp"
        imageAlt="Rolls of flooring material stacked on racks in a supply warehouse"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Suppliers & Trade", href: "/suppliers" },
        ]}
        actions={
          <>
            <ButtonLink href="#trade" size="lg">
              Trade Enquiry
            </ButtonLink>
            <ButtonLink href="#become-a-supplier" variant="inverse" size="lg">
              Become a Supplier
            </ButtonLink>
          </>
        }
      />

      {/* Two paths */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <a
            href="#trade"
            className="group border border-border bg-surface-raised p-8 transition-colors hover:border-accent lg:p-10"
          >
            <p className="eyebrow mb-3">Buying From Us</p>
            <h2 className="text-2xl text-ink transition-colors group-hover:text-accent-text">
              I need flooring materials supplied
            </h2>
            <p className="mt-3 text-ink-muted">
              Trade and project pricing on matting, resin systems, rubber, turf,
              carpet, vinyl and tile — supply-only or supply-and-fit.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-text">
              Trade supply
              <Arrow />
            </span>
          </a>
          <a
            href="#become-a-supplier"
            className="group border border-border bg-surface-raised p-8 transition-colors hover:border-accent lg:p-10"
          >
            <p className="eyebrow mb-3">Selling To Us</p>
            <h2 className="text-2xl text-ink transition-colors group-hover:text-accent-text">
              I want to supply FloorCode
            </h2>
            <p className="mt-3 text-ink-muted">
              We&rsquo;re always evaluating manufacturers and distributors of
              flooring materials, adhesives and consumables. Register your
              company below.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-text">
              Vendor registration
              <Arrow />
            </span>
          </a>
        </div>
      </Section>

      {/* What we supply */}
      <Section tone="muted" id="trade">
        <SectionHeading
          eyebrow="What We Supply"
          title="Flooring materials, in project quantities"
          intro="Everything we install, we also supply. If you have your own crews, we'll deliver the materials and the technical data to go with them."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {supplyCategories.map((cat) => {
            const inner = (
              <>
                <div className="relative aspect-16/10 bg-surface-muted">
                  <Image
                    src={cat.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg text-ink">{cat.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {cat.description}
                  </p>
                  {cat.href && (
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-text">
                      View range
                      <Arrow />
                    </span>
                  )}
                </div>
              </>
            );
            return (
              <li key={cat.title} className="flex">
                {cat.href ? (
                  <Link
                    href={cat.href}
                    className="group flex flex-1 flex-col border border-border bg-surface transition-colors hover:border-accent"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex flex-1 flex-col border border-border bg-surface">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Trade benefits */}
      <Section>
        <SectionHeading
          eyebrow="Trade Accounts"
          title="What a trade account gets you"
        />
        <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {tradeBenefits.map((benefit) => (
            <li key={benefit.title} className="bg-surface p-7">
              <h3 className="text-lg text-ink">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {benefit.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Trade Enquiry</p>
            <h2 className="text-[length:var(--text-display-4)] text-ink">
              Open a trade account
            </h2>
            <Rule className="my-5" />
            <p className="text-ink-muted">
              Tell us what you buy and how often. We&rsquo;ll come back with a
              trade schedule, lead times and delivery terms.
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-ink-muted">Sales & trade</dt>
                <dd>
                  <a
                    href={`mailto:${site.email.sales}`}
                    className="text-lg text-ink transition-colors hover:text-accent-text"
                  >
                    {site.email.sales}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Call</dt>
                <dd>
                  <a
                    href={site.phone.landlineHref}
                    className="text-lg text-ink transition-colors hover:text-accent-text"
                  >
                    {site.phone.landline}
                  </a>
                </dd>
              </div>
            </dl>
            <WhatsAppLink
              message="Hi FloorCode, I'd like to talk about trade supply. Please get in touch."
              label="Chat on WhatsApp"
              variant="whatsapp"
              className="mt-6"
            >
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              kind="quote"
              source="suppliers:trade"
              defaultInterest="Supplier / Trade Enquiry"
              submitLabel="Send Trade Enquiry"
              showWhatsapp={false}
              fields={[
                "name",
                "company",
                "phone",
                "email",
                "location",
                "productRange",
                "message",
              ]}
            />
          </div>
        </div>
      </Section>

      {/* Become a supplier */}
      <Section tone="inverse" id="become-a-supplier">
        <SectionHeading
          eyebrow="Vendor Registration"
          title="Become a FloorCode supplier"
          intro="We evaluate manufacturers, importers and distributors of flooring materials, adhesives, screeds and consumables. Here's what we look for and how the process runs."
          inverse
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-xl text-white">What we ask for</h3>
            <ul className="mt-6 space-y-3">
              {supplierRequirements.map((req) => (
                <li key={req} className="flex gap-3 text-neutral-300">
                  <span
                    aria-hidden
                    className="mt-2.5 h-px w-4 shrink-0 bg-accent"
                  />
                  {req}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl text-white">How it works</h3>
            <ol className="mt-6 space-y-6">
              {supplierProcess.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="font-display text-2xl text-accent-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-white">{step.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-neutral-400">
                      {step.description}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 bg-surface p-6 sm:p-10">
          <h3 className="text-2xl text-ink">Register your company</h3>
          <p className="mt-2 max-w-2xl text-ink-muted">
            Complete the form and our procurement team will be in touch. You can
            also email your profile and catalogue directly to{" "}
            <a
              href={`mailto:${site.email.general}`}
              className="link-accent"
            >
              {site.email.general}
            </a>
            .
          </p>
          <div className="mt-8">
            <EnquiryForm
              kind="supplier"
              source="suppliers:vendor"
              showWhatsapp={false}
            />
          </div>
        </div>
      </Section>

      {/* Coverage */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Delivery Coverage"
              title="Where we deliver"
              intro="Nationwide delivery, with cross-border capability proven on a commercial project in Beira, Mozambique."
            />
          </div>
          <div>
            <BenefitList items={[...site.areaServed, "Cross-border on request"]} columns={2} />
          </div>
        </div>
      </Section>
    </>
  );
}
