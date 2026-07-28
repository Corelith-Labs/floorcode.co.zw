import { PageHero } from "@/components/PageHero";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { CategoryCard } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { products } from "@/content/products";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Flooring Products",
  description:
    "Branded mats, epoxy flooring, rubber flooring, artificial turf, putting greens, tufted rugs, carpets, vinyl, laminate and tiling — supplied and installed across Zimbabwe.",
  path: "/products",
  image: "/images/products/mats/mugg-and-bean.webp",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />

      <PageHero
        eyebrow="Products"
        title="Every floor we make, supply and install"
        intro="Eight product lines covering commercial, industrial and residential work — each specified, supplied and installed by our own teams."
        image="/images/products/epoxy/quartz-broadcast.webp"
        imageAlt="Close-up of a quartz-broadcast epoxy floor surface"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
        ]}
        priority
        actions={
          <>
            <ButtonLink href="/quote" size="lg">
              Request a Free Quote
            </ButtonLink>
            <WhatsAppLink
              label="Chat on WhatsApp"
              variant="whatsapp"
              size="lg"
            >
              Chat on WhatsApp
            </WhatsAppLink>
          </>
        }
      />

      <Section>
        <SectionHeading
          eyebrow="Choose a Range"
          title="Pick the right floor for the job"
          intro="Not sure which system suits your space? Our consultancy team will audit the substrate and specify it for you — free within Harare and surrounding areas."
        />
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

      <Section tone="muted">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Free Design Tool</p>
            <h2 className="text-[length:var(--text-display-3)] text-ink">
              Design your own branded mat
            </h2>
            <p className="mt-4 text-ink-muted">
              Set the size, choose the material and colour, drop in your logo,
              and see the price update live. Then send the design straight to
              our sales team.
            </p>
          </div>
          <ButtonLink href="/mat-builder" size="lg">
            Open the Mat Builder
          </ButtonLink>
        </div>
      </Section>

      <Section tone="inverse">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Need help specifying?
            </h2>
            <p className="mt-4 text-neutral-300">
              Send us the space, the traffic and the budget. We&rsquo;ll come
              back with the right system, a build-up and an accurate price.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/quote" size="lg">
              Get a Quote
            </ButtonLink>
            <ButtonLink
              href="/services/consultancy"
              variant="inverse"
              size="lg"
            >
              Book a Consultation
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
