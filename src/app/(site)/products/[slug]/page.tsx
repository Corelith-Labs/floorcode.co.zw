import Image from "next/image";
import { notFound } from "next/navigation";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { BenefitList, FaqAccordion, ProcessSteps, Testimonials } from "@/components/blocks";
import { Gallery } from "@/components/Gallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { products, getProduct } from "@/content/products";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    path: `/products/${product.slug}`,
    image: product.hero.image,
  });
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.seo.description,
            image: `${site.url}${product.hero.image}`,
            brand: { "@type": "Brand", name: site.name },
            category: "Flooring",
          },
          ...(product.faqs.length ? [faqJsonLd(product.faqs)] : []),
        ]}
      />

      <PageHero
        eyebrow={product.name}
        title={product.hero.headline}
        intro={product.hero.subheadline}
        image={product.hero.image}
        imageAlt={product.hero.imageAlt}
        size="lg"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name, href: `/products/${product.slug}` },
        ]}
        actions={
          <>
            <ButtonLink href="#quote" size="lg">
              Get a Free Quote
            </ButtonLink>
            <WhatsAppLink
              message={`Hi FloorCode, I'd like a quote for ${product.name}. Please get in touch.`}
              label="Chat on WhatsApp"
              variant="whatsapp"
              size="lg"
            >
              Chat on WhatsApp
            </WhatsAppLink>
            {product.slug === "branded-mats" ? (
              <ButtonLink href="/mat-builder" variant="inverse" size="lg">
                Design Your Own Mat
              </ButtonLink>
            ) : (
              <ButtonLink href="#gallery" variant="inverse" size="lg">
                View Samples
              </ButtonLink>
            )}
          </>
        }
      />

      {/* Overview */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Overview"
              title={product.overview.title}
            />
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              {product.overview.body}
            </p>
          </div>
          {product.overview.highlights && (
            <div className="lg:col-span-5">
              <div className="border-l-2 border-accent pl-6">
                <p className="eyebrow mb-4">Key Features</p>
                <BenefitList
                  items={product.overview.highlights}
                  columns={1}
                />
              </div>
            </div>
          )}
        </div>
      </Section>

      {/* Types */}
      <Section tone="muted">
        <SectionHeading eyebrow="The Range" title={product.typesTitle} />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {product.types.map((type) => (
            <li
              key={type.name}
              className="flex flex-col border border-border bg-surface"
            >
              {type.image && (
                <div className="relative aspect-4/3 bg-surface-muted">
                  <Image
                    src={type.image}
                    alt={type.name}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg text-ink">{type.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {type.description}
                </p>
                {type.features && (
                  <ul className="mt-4 space-y-1.5">
                    {type.features.map((f) => (
                      <li
                        key={f}
                        className="relative pl-4 text-sm text-ink-muted before:absolute before:left-0 before:top-2.5 before:h-px before:w-2 before:bg-accent"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                {(type.bestFor || type.traffic) && (
                  <dl className="mt-5 space-y-1 border-t border-border pt-4 text-xs">
                    {type.bestFor && (
                      <div className="flex gap-2">
                        <dt className="shrink-0 text-ink-muted">Best for:</dt>
                        <dd className="text-ink">{type.bestFor}</dd>
                      </div>
                    )}
                    {type.traffic && (
                      <div className="flex gap-2">
                        <dt className="shrink-0 text-ink-muted">
                          Foot traffic:
                        </dt>
                        <dd className="text-ink">{type.traffic}</dd>
                      </div>
                    )}
                  </dl>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Applications + benefits */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Where It Works"
              title={product.applicationsTitle}
            />
            <div className="mt-8">
              <BenefitList items={product.applications} columns={1} />
            </div>
            {product.placements && (
              <div className="mt-8 border-t border-border pt-6">
                <p className="eyebrow mb-4">Placement Areas</p>
                <ul className="flex flex-wrap gap-2">
                  {product.placements.map((p) => (
                    <li
                      key={p}
                      className="border border-border-strong px-3 py-1 text-xs text-ink-muted"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div>
            <SectionHeading
              eyebrow="Benefits"
              title={product.benefitsTitle}
            />
            <div className="mt-8">
              <BenefitList items={product.benefits} columns={1} />
            </div>
          </div>
        </div>
      </Section>

      {/* Process */}
      {product.process && (
        <Section tone="muted">
          <SectionHeading
            eyebrow="How We Work"
            title={product.processTitle ?? "Our Installation Process"}
          />
          <div className="mt-12">
            <ProcessSteps steps={product.process} />
          </div>
        </Section>
      )}

      {/* Customisation */}
      {product.customisation && (
        <Section>
          <SectionHeading
            eyebrow="Made to Order"
            title="Customisation options"
            intro="Everything is tailored. These are the variables we work with — tell us your constraints and we'll build to them."
          />
          <dl className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {product.customisation.map((row) => (
              <div key={row.label} className="bg-surface p-6">
                <dt className="text-xs uppercase tracking-wider text-accent-text">
                  {row.label}
                </dt>
                <dd className="mt-2 text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* Gallery */}
      <Section id="gallery" tone="muted">
        <SectionHeading
          eyebrow="Gallery"
          title={`Our ${product.name.toLowerCase()} in action`}
        />
        <div className="mt-12">
          <Gallery images={product.gallery} />
        </div>
      </Section>

      {/* Testimonials */}
      {product.testimonials.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Client Experiences" title="What our clients say" />
          <div className="mt-12">
            <Testimonials items={product.testimonials} />
          </div>
        </Section>
      )}

      {/* Quote */}
      <Section id="quote" tone="inverse">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Get a Price</p>
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Let&rsquo;s floor it
            </h2>
            <Rule className="my-6" />
            <p className="text-neutral-300">
              Prices depend on size, quantity, specification and design
              complexity. Send us the details and we&rsquo;ll come back with a
              firm quotation — usually within 2 business hours.
            </p>
            <dl className="mt-8 space-y-3 text-sm text-neutral-400">
              <div>
                <dt className="text-neutral-500">Call</dt>
                <dd>
                  <a
                    href={site.phone.landlineHref}
                    className="text-lg text-white transition-colors hover:text-accent-text"
                  >
                    {site.phone.landline}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email.sales}`}
                    className="text-lg text-white transition-colors hover:text-accent-text"
                  >
                    {site.email.sales}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-none bg-surface p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm
              kind="quote"
              source={`product:${product.slug}`}
              defaultInterest={
                product.name === "Carpets & Soft Flooring" ||
                product.name === "Vinyl, Laminate & Tiling"
                  ? undefined
                  : product.name
              }
            />
          </div>
        </div>
      </Section>

      {/* FAQs */}
      {product.faqs.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="FAQs" title="Questions, answered" />
              <p className="mt-6 text-ink-muted">
                Something not covered here?{" "}
                <a
                  href={`mailto:${site.email.general}`}
                  className="link-accent"
                >
                  Email us
                </a>{" "}
                and we&rsquo;ll answer it properly.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion faqs={product.faqs} />
            </div>
          </div>
        </Section>
      )}

      {/* Related */}
      <Section tone="muted">
        <SectionHeading eyebrow="Also Available" title="Other ranges" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {others.map((other) => (
            <li key={other.slug}>
              <a
                href={`/products/${other.slug}`}
                className="group flex gap-4 border border-border bg-surface p-4 transition-colors hover:border-accent"
              >
                <span className="relative h-20 w-24 shrink-0 bg-surface-muted">
                  <Image
                    src={other.cardImage}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </span>
                <span>
                  <span className="block text-base text-ink transition-colors group-hover:text-accent-text">
                    {other.name}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-ink-muted">
                    {other.summary}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
