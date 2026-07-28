import { PageHero } from "@/components/PageHero";
import { Rule, Section } from "@/components/ui";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Request a Free Quote",
  description:
    "Get a free, no-obligation quote for branded mats, epoxy flooring, rubber flooring, artificial turf, carpets, vinyl, laminate or tiling anywhere in Zimbabwe. Free site visits in Harare and surrounds.",
  path: "/quote",
  image: "/images/products/epoxy/warehouse-self-levelling.webp",
});

const promises = [
  {
    title: "Free site assessment",
    body: "Within Harare and surrounding areas, at no cost — because the substrate is what decides the price.",
  },
  {
    title: "Response in 2 business hours",
    body: "During working hours we come back the same day, with options rather than a single number.",
  },
  {
    title: "Itemised, honest pricing",
    body: "Premium, standard and economy options where they exist — and a straight answer on which one we'd choose.",
  },
];

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/quote" },
        ])}
      />

      <PageHero
        eyebrow="Get a Quote"
        title="Request a free quote"
        intro="Tell us about the space and we'll come back with the right system, a build-up and an accurate price."
        image="/images/products/epoxy/warehouse-self-levelling.webp"
        imageAlt="Freshly installed self-levelling epoxy floor in a warehouse"
        priority
        size="sm"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Request a Quote", href: "/quote" },
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">What Happens Next</p>
            <h2 className="text-[length:var(--text-display-3)] text-ink">
              How we quote
            </h2>
            <Rule className="my-6" />
            <ul className="space-y-7">
              {promises.map((promise, i) => (
                <li key={promise.title} className="flex gap-5">
                  <span className="font-display text-2xl text-accent-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-lg text-ink">
                      {promise.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
                      {promise.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-border pt-8">
              <p className="text-sm text-ink-muted">
                In a hurry? Call{" "}
                <a
                  href={site.phone.landlineHref}
                  className="link-accent"
                >
                  {site.phone.landline}
                </a>{" "}
                or message us directly.
              </p>
              <WhatsAppLink
              message="Hi FloorCode, I'd like a quote. Please get in touch."
              label="Quote me on WhatsApp"
              variant="whatsapp"
              className="mt-4"
            >
              Quote me on WhatsApp
            </WhatsAppLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-border bg-surface-raised p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl text-ink">Your project</h2>
              <p className="mt-2 text-ink-muted">
                The more you tell us, the more accurate the quote. Fields marked
                with <span className="text-accent-text">*</span> are required.
              </p>
              <div className="mt-8">
                <EnquiryForm
                  kind="quote"
                  source="quote-page"
                  showWhatsapp={false}
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
