import Image from "next/image";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Rule, Section, SectionHeading } from "@/components/ui";
import { BenefitList, SplitFeature } from "@/components/blocks";
import { AwardsPanel, CertificationsGrid, MembershipsGrid } from "@/components/Credentials";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "About Us — Awards, Certifications & Memberships",
  description:
    "FloorCode Zimbabwe began as The Mat Guys in 2019. Today we're an award-winning flooring company, proud member of the World Floor Covering Association, with FIDIC, ZIE and UNDP-credentialed people behind every project.",
  path: "/about",
  image: "/images/about/team-portrait.webp",
});

const values = [
  {
    title: "Precision",
    body: "The finish is decided before the first coat goes down. We prepare properly, set out carefully and don't cut the steps nobody sees.",
  },
  {
    title: "Durability",
    body: "We specify for the traffic the floor will actually take, not the traffic that makes the quote look cheaper.",
  },
  {
    title: "Design",
    body: "Function first, but a floor sets the tone of a space. Colour, texture and branding are part of the specification, not an afterthought.",
  },
  {
    title: "Transparency",
    body: "Honest advice, itemised pricing and no hidden agendas — including telling you when you don't need what you asked for.",
  },
];

const gallery = [
  {
    src: "/images/floorcode/crew-epoxy-mixing.webp",
    alt: "FloorCode crew mixing epoxy resin on site in branded workwear",
  },
  {
    src: "/images/floorcode/crew-rubber-tiles-indoor.webp",
    alt: "FloorCode crew laying interlocking rubber tiles indoors",
  },
  {
    src: "/images/floorcode/crew-site-survey.webp",
    alt: "FloorCode crew setting out and measuring a site before installation",
  },
  {
    src: "/images/floorcode/crew-floor-grinding.webp",
    alt: "FloorCode crew grinding and preparing a warehouse floor",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About Us"
        title="From The Mat Guys to Zimbabwe's award-winning flooring company"
        intro={`Founded in ${site.founded}. ${site.stats.projects} projects delivered. One standard, everywhere we work.`}
        image="/images/floorcode/crew-epoxy-mixing.webp"
        imageAlt="FloorCode Zimbabwe team in branded uniform at their stand"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
        ]}
        actions={
          <>
            <ButtonLink href="/downloads" size="lg">
              Download Company Profile
            </ButtonLink>
            <ButtonLink href="/projects" variant="inverse" size="lg">
              See Our Work
            </ButtonLink>
          </>
        }
      />

      {/* Story */}
      <Section>
        <SplitFeature
          image="/images/floorcode/expo-stand.webp"
          imageAlt="FloorCode Zimbabwe stand being set up at a trade exhibition"
        >
          <p className="eyebrow mb-3">Who We Are</p>
          <h2 className="text-[length:var(--text-display-3)] text-ink">
            We started with mats. We ended up doing floors.
          </h2>
          <Rule className="my-6" />
          <div className="space-y-4 text-lg leading-relaxed text-ink-muted">
            <p>
              FloorCode Zimbabwe began in {site.founded} as{" "}
              <strong className="font-medium text-ink">
                {site.formerName}
              </strong>{" "}
              — a small operation making custom branded entrance mats for
              Harare businesses. Clients kept asking the same follow-up
              question: <em>can you do the rest of the floor too?</em>
            </p>
            <p>
              So we learned to. Epoxy systems, rubber, turf, carpet, vinyl,
              laminate and tile — supplied and installed by our own crews, with
              a qualified civil engineer specifying the build-ups. Today
              we&rsquo;ve delivered more than 102 projects nationwide and across
              the border into Mozambique.
            </p>
            <p>
              The name changed. The obsession with what happens under your feet
              didn&rsquo;t.
            </p>
          </div>
        </SplitFeature>
      </Section>

      {/* Mission & vision */}
      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="border-t-2 border-accent pt-6">
            <h2 className="text-2xl text-ink">Our Mission</h2>
            <p className="mt-4 text-ink-muted">
              To deliver high-quality, sustainable flooring solutions that
              perform for the life of the building — combining function, design
              and durability in every installation.
            </p>
          </div>
          <div className="border-t-2 border-accent pt-6">
            <h2 className="text-2xl text-ink">Our Vision</h2>
            <p className="mt-4 text-ink-muted">
              To become Zimbabwe&rsquo;s most trusted and innovative flooring
              brand — the company architects specify, contractors call and
              clients recommend.
            </p>
          </div>
          <div className="border-t-2 border-accent pt-6">
            <h2 className="text-2xl text-ink">Our Promise</h2>
            <p className="mt-4 tagline text-sm text-ink">Quality, Precision Underfoot</p>
            <p className="mt-4 text-ink-muted">
              It&rsquo;s on our logo because it&rsquo;s the standard we measure
              every job against.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading
          eyebrow="How We Work"
          title="What we hold ourselves to"
        />
        <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li key={value.title} className="bg-surface p-7">
              <h3 className="text-lg text-ink">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {value.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Awards */}
      <Section tone="muted" id="awards">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards"
          intro="Independent recognition of the standard we hold across every project."
        />
        <div className="mt-12">
          <AwardsPanel />
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certifications">
        <SectionHeading
          eyebrow="Certified. Committed. Credible."
          title="Professional standards you can trust"
          intro="Our people hold international engineering, integrity and project management credentials — which is why our specifications stand up to scrutiny."
        />
        <div className="mt-12">
          <CertificationsGrid />
        </div>
      </Section>

      {/* Memberships */}
      <Section tone="muted" id="memberships">
        <SectionHeading
          eyebrow="Memberships & Affiliations"
          title="The bodies we belong to"
        />
        <div className="mt-12">
          <MembershipsGrid />
        </div>
      </Section>

      {/* Team */}
      <Section id="team">
        <SectionHeading
          eyebrow="Our Team"
          title="The people behind the floors"
          intro="Trained installers, a qualified civil engineer and a sales team that will tell you what a floor actually needs."
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {gallery.map((img) => (
            <li key={img.src} className="relative aspect-4/5 bg-surface-muted">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </Section>

      {/* Why us */}
      <Section tone="inverse">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Why FloorCode</p>
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Why clients keep coming back
            </h2>
            <Rule className="my-6" />
            <p className="text-neutral-300">
              Internationally accredited teams with expertise in epoxy, rubber,
              carpet and branded flooring — serving retail, hospitality, health,
              education, industrial and government clients.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/quote" size="lg">
                Request a Quote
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
          <div className="lg:col-span-7 [&_li]:text-neutral-300">
            <BenefitList
              columns={1}
              items={[
                `${site.stats.projects} projects completed nationwide since ${site.founded}`,
                "Best Flooring Company — Zimbabwe National Excellence Awards 2025",
                "Proud member of the World Floor Covering Association",
                "Qualified civil engineer specifying every system",
                "FIDIC, ZIE, UNDP and PMI-credentialed team",
                "Cross-border delivery capability, proven in Mozambique",
                "Own installation crews — no subcontracted quality gaps",
                "Maintenance plans that keep the floor performing after handover",
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
