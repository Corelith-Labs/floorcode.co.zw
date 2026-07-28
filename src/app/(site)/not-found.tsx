import Link from "next/link";
import { ButtonLink, Section } from "@/components/ui";
import { products } from "@/content/products";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section>
      <div className="mx-auto max-w-2xl py-10 text-center">
        <p className="font-display text-[length:var(--text-display-1)] text-accent-text">
          404
        </p>
        <h1 className="mt-4 text-[length:var(--text-display-3)] text-ink">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mt-4 text-ink-muted">
          The link may be out of date. Try one of our product ranges, or get in
          touch and we&rsquo;ll point you the right way.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact Us
          </ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-2">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/products/${p.slug}`}
                className="inline-block border border-border-strong px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-accent hover:text-accent-text"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
