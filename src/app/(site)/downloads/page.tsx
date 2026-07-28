import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { downloads, availableDownloads } from "@/content/downloads";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Downloads — Company Profile & Catalogues",
  description:
    "Download the FloorCode Zimbabwe company profile and product catalogues covering branded mats, epoxy flooring, rubber flooring, artificial turf and putting greens.",
  path: "/downloads",
  image: "/images/products/putting/garden-green-wide.webp",
});

export default function DownloadsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Downloads", path: "/downloads" },
        ])}
      />

      <PageHero
        eyebrow="Downloads"
        title="Company profile and product catalogues"
        intro="Everything you need for a tender pack, a specification or a boardroom presentation — free to download, no form required."
        image="/images/services/consult-materials-range.webp"
        imageAlt="Display of flooring material samples and rolls"
        priority
        size="sm"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Downloads", href: "/downloads" },
        ]}
      />

      <Section>
        <SectionHeading
          eyebrow={`${availableDownloads.length} available`}
          title="Documents"
          intro="Catalogues still in production are marked below — request one and we'll send it the moment it's ready, or email you the current range in the meantime."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((doc) => {
            const ready = Boolean(doc.file);
            return (
              <li
                key={doc.slug}
                className={`flex flex-col border bg-surface-raised ${
                  ready ? "border-border" : "border-dashed border-border"
                }`}
              >
                <div className="relative aspect-16/10 bg-surface-muted">
                  <Image
                    src={doc.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className={`object-cover ${ready ? "" : "opacity-50 saturate-0"}`}
                  />
                  <span className="absolute left-0 top-0 bg-neutral-1000 px-3 py-1.5 text-[0.65rem] uppercase tracking-wider text-white">
                    {doc.kind}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg text-ink">{doc.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {doc.description}
                  </p>

                  {ready ? (
                    <div className="mt-6">
                      <a
                        href={doc.file}
                        download
                        className="inline-flex h-11 items-center justify-center gap-2 bg-accent-fill px-6 text-[0.95rem] font-medium text-white transition-colors hover:bg-accent-hover"
                      >
                        <DownloadIcon />
                        Download PDF
                      </a>
                      <p className="mt-2 text-xs text-ink-muted">
                        PDF · {doc.size}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6">
                      <a
                        href={`mailto:${site.email.sales}?subject=${encodeURIComponent(
                          `Request: ${doc.title}`,
                        )}`}
                        className="inline-flex h-11 items-center justify-center border border-border-strong px-6 text-[0.95rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent-text"
                      >
                        Request this document
                      </a>
                      <p className="mt-2 text-xs text-ink-muted">
                        In production — request a copy and we&rsquo;ll send it
                        through.
                      </p>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Can't Find It?"
              title="Ask us for a specific document"
              intro="Technical data sheets, safety data sheets, build-up drawings, BOQ input or a tailored capability statement — tell us what your tender needs."
            />
            <ButtonLink href="/contact" variant="secondary" className="mt-8">
              Contact Us
            </ButtonLink>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              kind="enquiry"
              source="downloads"
              submitLabel="Request Document"
              fields={["name", "company", "phone", "email", "message"]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 1v9m0 0L4.5 6.5M8 10l3.5-3.5M1.5 12v2.5h13V12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
