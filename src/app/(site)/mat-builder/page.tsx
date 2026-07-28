import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { FaqAccordion } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { MATERIALS, SIZE_PRESETS, formatPrice } from "@/content/mats";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Custom Mat Builder — Design Your Own Branded Mat",
  description:
    "Design your own branded entrance mat online: pick the size, material, colour and shape, drop in your logo, and see the price update live. Free design tool from FloorCode Zimbabwe.",
  path: "/mat-builder",
  image: "/images/products/mats/mugg-and-bean.webp",
  keywords: [
    "custom mat designer Zimbabwe",
    "design your own mat",
    "branded mat builder",
    "logo mat online designer Harare",
    "custom entrance mat price Zimbabwe",
  ],
});

const steps = [
  {
    title: "Design it",
    body: "Set the size, choose a material and colour, then drop in your logo and any wording.",
  },
  {
    title: "See the price",
    body: "Every change re-prices instantly against our live rate card — no waiting on a callback to find out roughly what it costs.",
  },
  {
    title: "Send it to us",
    body: "Submit the design and we come back with a firm quotation, usually within 2 business hours.",
  },
  {
    title: "Approve and we make it",
    body: "We confirm colours and artwork with you, then produce the mat in 3 working days.",
  },
];

const faqs = [
  {
    question: "Is the price shown final?",
    answer:
      "It's an accurate indication based on our current rate card: area × material rate, in USD with no VAT. Oversized mats, unusually detailed artwork and multi-colour logos can need manual approval, and delivery outside Harare adds a transport line. We confirm everything in the written quotation.",
  },
  {
    question: "What file should I upload for my logo?",
    answer:
      "A vector file (SVG) or a high-resolution transparent PNG reproduces best. We can work from most formats — if the artwork needs redrawing for production, we'll tell you before quoting.",
  },
  {
    question: "How exact is the preview?",
    answer:
      "It's a visual guide for scale, layout and proportion. Screen colour never matches yarn exactly, so we confirm the final colour against physical samples and send artwork for your approval before anything is produced.",
  },
  {
    question: "Can I get a shape that isn't offered here?",
    answer:
      "Yes. We cut mats to any outline, including your logo's silhouette. Design the closest match here, then tell us what you're really after in the message box.",
  },
  {
    question: "How long does production take?",
    answer:
      "Three working days from artwork approval for standard orders. Larger runs typically take four to seven working days.",
  },
  {
    question: "Do you deliver?",
    answer:
      "Yes, nationwide. Work outside Harare carries a transport and mobilisation line, which we itemise in the quotation.",
  },
];

export default function MatBuilderPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Mat Builder", path: "/mat-builder" },
          ]),
          faqJsonLd(faqs),
        ]}
      />

      <PageHero
        eyebrow="Mat Builder"
        title="Design your own branded mat"
        intro="Set the size, pick the material, drop in your logo — and watch the price update as you go."
        image="/images/products/mats/mugg-and-bean.webp"
        imageAlt="Branded entrance mat with a printed logo at a commercial doorway"
        size="sm"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Mat Builder", href: "/mat-builder" },
        ]}
        actions={
          <ButtonLink href="/mat-builder/studio" size="lg">
            Open the Mat Designer
          </ButtonLink>
        }
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Designer"
              title="A proper design tool, in your browser"
              intro="Not a form — a workspace. Drag, resize and rotate your logo and lettering on a life-like mat, with undo, layers and templates."
            />
            <Rule className="my-6" />
            <ul className="space-y-3">
              {[
                "Standard sizes straight off our rate card, or any custom size",
                "20 carpet colours and four rubber edge finishes",
                "Upload your logo, add lettering, shapes and keylines",
                "Live pricing as you design — no waiting for a callback",
                "Contrast warnings so your branding stays readable underfoot",
                "Download a print proof, or send the design straight to sales",
              ].map((item) => (
                <li
                  key={item}
                  className="relative pl-6 text-ink-muted before:absolute before:left-0 before:top-3 before:h-px before:w-3.5 before:bg-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink href="/mat-builder/studio" size="lg" className="mt-8">
              Start designing
            </ButtonLink>
          </div>
          <div className="lg:col-span-7">
            <Image
              src="/images/products/mats/beauty-bar-inlay.webp"
              alt="Custom branded entrance mat with an inlaid logo"
              width={1200}
              height={900}
              className="w-full border border-border object-cover"
            />
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="How It Works"
          title="From sketch to doormat in four steps"
        />
        <ol className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-surface-muted p-6">
              <span className="font-display text-3xl text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Rate Card"
              title="What the builder is pricing against"
              intro="These are our current confirmed rates. Every mat is priced by area — width × depth × the material rate."
            />
            <Rule className="my-6" />
            <p className="text-sm text-ink-muted">
              Prices are in US dollars. FloorCode Zimbabwe is not VAT
              registered, so no tax is added.
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              Standard sizes:{" "}
              {SIZE_PRESETS.map((s) => s.label).join(" · ")} m — or any size
              between 0.4 m and 6 m.
            </p>
          </div>
          <div className="lg:col-span-7">
            <dl className="grid gap-px border border-border bg-border">
              {MATERIALS.map((m) => (
                <div
                  key={m.id}
                  className="flex flex-wrap items-baseline justify-between gap-3 bg-surface p-5"
                >
                  <div>
                    <dt className="text-ink">{m.name}</dt>
                    <dd className="mt-1 text-sm text-ink-muted">
                      {m.placement} · {m.leadTime}
                    </dd>
                  </div>
                  <dd className="font-display text-2xl text-accent-text">
                    {formatPrice(m.ratePerSqm)}
                    <span className="text-sm text-ink-muted">/m²</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQs" title="Before you design" />
            <p className="mt-6 text-ink-muted">
              Something not covered?{" "}
              <a href={`mailto:${site.email.sales}`} className="link-accent">
                Email our sales team
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </Section>

      <Section tone="inverse">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Need something the builder can&rsquo;t draw?
            </h2>
            <p className="mt-4 text-neutral-300">
              Custom shapes, multi-colour inlays, anti-fatigue backing, bulk
              roll-outs across sites — talk to us and we&rsquo;ll spec it
              properly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/mat-builder/studio" size="lg">
              Open the Designer
            </ButtonLink>
            <ButtonLink href="/contact" variant="inverse" size="lg">
              Talk to Sales
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
