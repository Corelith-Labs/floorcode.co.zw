import { PageHero } from "@/components/PageHero";
import { Rule, Section, SectionHeading } from "@/components/ui";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact FloorCode Zimbabwe in Harare. Call ${site.phone.landline}, WhatsApp ${site.phone.mobile}, or email ${site.email.general}. Open Mon–Fri 8AM–5PM, Sat 9AM–1PM.`,
  path: "/contact",
  image: "/images/services/consult-site-manager.webp",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        eyebrow="Contact"
        title="Let's build better floors, together"
        intro="Whether you're looking for expert flooring advice, a detailed quotation or a custom design consultation — our team is ready to help."
        image="/images/services/consult-site-manager.webp"
        imageAlt="FloorCode site manager on a project reviewing works"
        priority
        size="sm"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
        actions={
          <WhatsAppLink
              label="WhatsApp Chat Now"
              variant="whatsapp"
              size="lg"
            >
              WhatsApp Chat Now
            </WhatsAppLink>
        }
      />

      {/* Details */}
      <Section>
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          <Detail title="Our Office">
            <p className="text-ink">{site.name}</p>
            <p className="text-ink-muted">{site.addressLine}</p>
            <p className="mt-2 text-sm text-ink-muted">
              Serving clients across the nation
            </p>
          </Detail>

          <Detail title="Call Us">
            <p>
              <span className="block text-xs text-ink-muted">Landline</span>
              <a
                href={site.phone.landlineHref}
                className="text-ink transition-colors hover:text-accent-text"
              >
                {site.phone.landline}
              </a>
            </p>
            <p className="mt-3">
              <span className="block text-xs text-ink-muted">
                Mobile / WhatsApp
              </span>
              <a
                href={site.phone.mobileHref}
                className="text-ink transition-colors hover:text-accent-text"
              >
                {site.phone.mobile}
              </a>
            </p>
          </Detail>

          <Detail title="Email Us">
            <EmailRow label="General enquiries" address={site.email.general} />
            <EmailRow label="Quotes & sales" address={site.email.sales} />
            <EmailRow label="Client support" address={site.email.support} />
          </Detail>

          <Detail title="Working Hours">
            <ul className="space-y-2">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="block text-xs text-ink-muted">{h.days}</span>
                  <span className="text-ink">{h.time}</span>
                </li>
              ))}
            </ul>
          </Detail>
        </div>
      </Section>

      {/* Forms */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Quick Contact"
              title="Send us your project details"
              intro="Want a quote or need to send us project details? Fill this in and we'll respond — typically within 2 business hours."
            />
            <div className="mt-8 border border-border bg-surface p-6 sm:p-8">
              <EnquiryForm
                kind="quote"
                source="contact:quick"
                submitLabel="Send My Message"
                showWhatsapp={false}
                fields={[
                  "name",
                  "phone",
                  "email",
                  "location",
                  "interest",
                  "message",
                ]}
              />
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Request a Callback"
              title="Too busy to call us?"
              intro="Let us call you back at your convenience. Tell us when suits and what it's about."
            />
            <div className="mt-8 border border-border bg-surface p-6 sm:p-8">
              <EnquiryForm
                kind="callback"
                source="contact:callback"
                compact
                showWhatsapp={false}
              />
            </div>

            <div className="mt-8 border border-accent bg-accent-soft p-7">
              <h2 className="text-xl text-ink">Chat with us instantly</h2>
              <Rule className="my-4" />
              <p className="text-ink-muted">
                Prefer to type? Message our team on WhatsApp and we&rsquo;ll
                pick it up during working hours.
              </p>
              <WhatsAppLink
              label="WhatsApp Chat Now"
              variant="whatsapp"
              className="mt-5"
            >
              WhatsApp Chat Now
            </WhatsAppLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Map */}
      <section aria-label="Our location">
        <div className="container-page pb-16 sm:pb-20 lg:pb-24">
          <SectionHeading
            eyebrow="Find Us"
            title="Based in Harare, working nationwide"
            intro="We run projects across Harare, Chitungwiza, Ruwa, Norton and further afield — and have delivered across the border in Mozambique."
          />
          <div className="mt-10 aspect-16/9 max-h-[30rem] w-full border border-border bg-surface-muted">
            <iframe
              title="FloorCode Zimbabwe location in Harare"
              src="https://www.google.com/maps?q=Harare,%20Zimbabwe&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
          <p className="mt-3 text-xs text-ink-muted">
            Exact street address and pin to be confirmed — call{" "}
            <a
              href={site.phone.landlineHref}
              className="link-accent"
            >
              {site.phone.landline}
            </a>{" "}
            for directions.
          </p>
        </div>
      </section>
    </>
  );
}

function Detail({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface p-7">
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent-text">
        {title}
      </h2>
      <div className="text-[0.95rem]">{children}</div>
    </div>
  );
}

function EmailRow({ label, address }: { label: string; address: string }) {
  return (
    <p className="mb-3 last:mb-0">
      <span className="block text-xs text-ink-muted">{label}</span>
      <a
        href={`mailto:${address}`}
        className="break-all text-ink transition-colors hover:text-accent-text"
      >
        {address}
      </a>
    </p>
  );
}
