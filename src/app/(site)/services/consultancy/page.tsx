import { PageHero } from "@/components/PageHero";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { BenefitList, ProcessSteps, SplitFeature } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { consultancy } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Flooring Consultancy Services",
  description:
    "Independent flooring consultancy in Zimbabwe: site assessments, floor audits, material specification, cost estimation, BOQs and lifecycle planning from a qualified civil engineer.",
  path: "/services/consultancy",
  image: "/images/services/consult-site-engineer.webp",
  keywords: [
    "flooring consultant Zimbabwe",
    "floor audit Harare",
    "flooring specification Zimbabwe",
    "flooring BOQ Zimbabwe",
  ],
});

export default function ConsultancyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Flooring Consultancy", path: "/services/consultancy" },
        ])}
      />

      <PageHero
        eyebrow="Flooring Consultancy"
        title={consultancy.headline}
        intro="We go beyond installation — helping you plan, budget and execute your flooring vision with confidence."
        image="/images/services/consult-site-engineer.webp"
        imageAlt="Site engineer reviewing plans on a construction site"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Consultancy", href: "/services/consultancy" },
        ]}
        actions={
          <>
            <ButtonLink href="#book" size="lg">
              Book a Consultation
            </ButtonLink>
            <WhatsAppLink
              message="Hi FloorCode, I'd like to book a flooring consultation."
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
        <SplitFeature
          image="/images/services/consult-sample-selection.webp"
          imageAlt="Client and consultant reviewing flooring samples together"
        >
          <p className="eyebrow mb-3">Why It Matters</p>
          <h2 className="text-[length:var(--text-display-3)] text-ink">
            The floor is the one thing everybody stands on
          </h2>
          <Rule className="my-6" />
          <p className="text-lg leading-relaxed text-ink-muted">
            {consultancy.intro}
          </p>
        </SplitFeature>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="What We Do"
          title="Our consultancy services"
        />
        <div className="mt-12">
          <ProcessSteps steps={consultancy.whatWeDo} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who It's For"
              title="Who works with us"
            />
            <div className="mt-8">
              <BenefitList items={consultancy.audiences} columns={1} />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Coverage"
              title="Applications we advise on"
            />
            <div className="mt-8">
              <BenefitList items={consultancy.coverage} columns={1} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="inverse">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow mb-3">The Case For It</p>
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Why work with a flooring consultant?
            </h2>
            <ul className="mt-8 space-y-3">
              {consultancy.whyConsult.map((item) => (
                <li key={item} className="flex gap-3 text-neutral-300">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Why FloorCode</p>
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Advice with no hidden agenda
            </h2>
            <ul className="mt-8 space-y-3">
              {consultancy.credentials.map((item) => (
                <li key={item} className="flex gap-3 text-neutral-300">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="book">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Book a Consultation"
              title="Need expert flooring advice before you install?"
              intro="Tell us about the project and we'll set up the right format — a site visit, a virtual session, or a written specification."
            />
            <ul className="mt-8 space-y-3">
              {consultancy.formats.map((f) => (
                <li key={f} className="flex gap-3 text-ink-muted">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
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
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              kind="enquiry"
              source="consultancy"
              defaultInterest="Flooring Consultancy"
              submitLabel="Book My Consultation"
              fields={[
                "name",
                "company",
                "phone",
                "email",
                "location",
                "spaceType",
                "area",
                "message",
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
