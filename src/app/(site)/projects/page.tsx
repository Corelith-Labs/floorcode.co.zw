import { PageHero } from "@/components/PageHero";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Projects & Case Studies",
  description:
    "Over 102 flooring projects completed across Zimbabwe and beyond since 2019 — food-grade epoxy, branded mats, rubber flooring, carpeting and turf for corporate, industrial, medical and residential clients.",
  path: "/projects",
  image: "/images/projects/borrowdale-01.webp",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <PageHero
        eyebrow="Our Work"
        title="Highlights from recent projects"
        intro={`${site.stats.projects} projects completed nationwide since ${site.founded} — for corporate, industrial, medical and residential clients.`}
        image="/images/projects/borrowdale-01.webp"
        imageAlt="Completed resin floor in a corporate reception area"
        priority
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
        ]}
        actions={
          <>
            <ButtonLink href="/quote" size="lg">
              Get a Similar Floor
            </ButtonLink>
            <ButtonLink href="/contact" variant="inverse" size="lg">
              Book a Site Visit
            </ButtonLink>
          </>
        }
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Project Records"
              title="Every record is a promise delivered"
              intro="Our portfolio reflects not just the work we do, but the trust our clients place in us — across retail, hospitality, health, education, industry and government."
            />
          </div>
          <ul className="grid grid-cols-2 gap-6 self-end lg:col-span-5">
            <li>
              <p className="font-display text-4xl text-accent-text">
                {site.stats.projects}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Projects completed since {site.founded}
              </p>
            </li>
            <li>
              <p className="font-display text-4xl text-accent-text">2025</p>
              <p className="mt-1 text-sm text-ink-muted">
                Best Flooring Company, Zimbabwe National Excellence Awards
              </p>
            </li>
          </ul>
        </div>

        <div className="mt-14">
          <ProjectsExplorer />
        </div>
      </Section>

      <Section tone="inverse">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-display-3)] text-white">
              Want a floor like one of these?
            </h2>
            <p className="mt-4 text-neutral-300">
              Tell us which project caught your eye and we&rsquo;ll specify the
              same system for your space.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/quote" size="lg">
              Get a Similar Floor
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
