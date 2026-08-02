import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { Arrow } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { sortedPosts } from "@/content/blog";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export const metadata = pageMetadata({
  title: "Flooring Insights & Guides",
  description:
    "Practical guides on branded mats, epoxy flooring, rubber flooring, tufted rugs, sustainable flooring, supply and maintenance in Zimbabwe — from the FloorCode team.",
  path: "/blog",
  image: "/images/products/epoxy/industrial-hall.webp",
});

export default function BlogIndex() {
  const [lead, ...rest] = sortedPosts;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <PageHero
        eyebrow="Blog"
        title="Flooring insights, guides and answers"
        intro="What we've learned specifying and installing floors across Zimbabwe — written for the people who have to make the decision."
        image="/images/products/epoxy/polished-flake-corridor.webp"
        imageAlt="Polished flake epoxy corridor reflecting overhead lighting"
        priority
        size="sm"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />

      <Section>
        {/* Featured */}
        <Link
          href={`/blog/${lead.slug}`}
          className="group grid items-center gap-8 border border-border transition-colors hover:border-accent lg:grid-cols-2"
        >
          <div className="relative aspect-16/10 bg-surface-muted lg:aspect-4/3">
            <Image
              src={lead.image}
              alt={lead.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 lg:p-10">
            <p className="eyebrow mb-3">Latest · {lead.category}</p>
            <h2 className="text-[length:var(--text-display-4)] text-ink transition-colors group-hover:text-accent-text">
              {lead.title}
            </h2>
            <p className="mt-4 text-ink-muted">{lead.excerpt}</p>
            <p className="mt-5 text-xs text-ink-muted">
              {formatDate(lead.date)} · {lead.readingTime}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-text">
              Read article
              <Arrow />
            </span>
          </div>
        </Link>

        <div className="mt-20">
          <SectionHeading title="More articles" />
        </div>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative aspect-16/10 overflow-hidden bg-surface-muted">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-5 mb-2">{post.category}</p>
                <h3 className="text-lg text-ink transition-colors group-hover:text-accent-text">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>
                <p className="mt-3 text-xs text-ink-muted">
                  {formatDate(post.date)} · {post.readingTime}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
