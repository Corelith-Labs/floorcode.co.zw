import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { notFound } from "next/navigation";
import { ButtonLink, Rule, Section } from "@/components/ui";
import { Arrow } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { posts, postsBySlug, sortedPosts } from "@/content/blog";
import { getProduct } from "@/content/products";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { site } from "@/content/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = postsBySlug.get(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = postsBySlug.get(slug);
  if (!post) notFound();

  const related = getProduct(post.relatedProduct ?? "");
  const more = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            image: `${site.url}${post.image}`,
            datePublished: post.date,
            author: { "@type": "Organization", name: site.name },
            publisher: {
              "@type": "Organization",
              name: site.name,
              url: site.url,
            },
            mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          },
        ]}
      />

      <article>
        <header className="border-b border-border bg-surface-muted">
          <div className="container-page py-12 sm:py-16">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                <li>
                  <Link href="/" className="transition-colors hover:text-accent-text">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href="/blog"
                    className="transition-colors hover:text-accent-text"
                  >
                    Blog
                  </Link>
                </li>
              </ol>
            </nav>
            <p className="eyebrow mb-4">{post.category}</p>
            <h1 className="max-w-4xl text-[length:var(--text-display-2)] text-ink">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-ink-muted">
              {post.excerpt}
            </p>
            <p className="mt-6 text-sm text-ink-muted">
              {formatDate(post.date)} · {post.readingTime}
            </p>
          </div>
        </header>

        <div className="relative aspect-16/9 max-h-[32rem] w-full bg-surface-muted">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <Section>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="prose-brand max-w-none lg:col-span-8">
              {post.body.map((block, i) => {
                if ("h2" in block) return <h2 key={i}>{block.h2}</h2>;
                if ("p" in block) return <p key={i}>{block.p}</p>;
                return (
                  <ul key={i}>
                    {block.ul.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              })}

              <div className="mt-12 border border-accent bg-accent-soft p-7">
                <h2 className="mt-0 text-2xl text-ink">Ready to talk?</h2>
                <p className="mt-3 text-ink-muted">
                  Call {site.phone.landline}, email{" "}
                  <a
                    href={`mailto:${site.email.general}`}
                    className="link-accent"
                  >
                    {site.email.general}
                  </a>
                  , or send us the details and we&rsquo;ll come back with a
                  quote.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/quote">Request a Free Quote</ButtonLink>
                  <WhatsAppLink
              label="Chat on WhatsApp"
              variant="whatsapp"
            >
              Chat on WhatsApp
            </WhatsAppLink>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-8">
                {related && (
                  <div className="border border-border bg-surface-raised">
                    <div className="relative aspect-16/10 bg-surface-muted">
                      <Image
                        src={related.cardImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 30vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <p className="eyebrow mb-2">Related product</p>
                      <h2 className="text-lg text-ink">{related.name}</h2>
                      <p className="mt-2 text-sm text-ink-muted">
                        {related.summary}
                      </p>
                      <Link
                        href={`/products/${related.slug}`}
                        className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-text"
                      >
                        Explore range
                        <Arrow />
                      </Link>
                    </div>
                  </div>
                )}

                <div className="border border-border p-6">
                  <p className="eyebrow mb-4">Keep reading</p>
                  <ul className="space-y-4">
                    {more.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/blog/${p.slug}`}
                          className="group block text-sm"
                        >
                          <span className="block text-ink transition-colors group-hover:text-accent-text">
                            {p.title}
                          </span>
                          <span className="mt-1 block text-xs text-ink-muted">
                            {p.category} · {p.readingTime}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Rule className="my-5" />
                  <Link
                    href="/blog"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-accent-text"
                  >
                    All articles
                    <Arrow />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Section>
      </article>
    </>
  );
}
