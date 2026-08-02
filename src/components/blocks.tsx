import Image from "next/image";
import Link from "next/link";
import type { Faq, Step, Testimonial } from "@/content/types";
import { Rule } from "./ui";

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-lg text-ink transition-colors hover:text-accent-text [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              aria-hidden
              className="relative h-4 w-4 shrink-0 text-accent-text"
            >
              <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="pb-5 pr-8 text-ink-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title} className="bg-surface p-6 lg:p-8">
          <span className="font-display text-3xl text-accent-text">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg text-ink">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li
          key={t.author + t.quote.slice(0, 12)}
          className="flex flex-col border border-border bg-surface-raised p-7"
        >
          <Quote />
          <blockquote className="mt-4 flex-1 text-ink">“{t.quote}”</blockquote>
          <footer className="mt-6">
            <Rule className="mb-3" />
            <p className="text-sm font-medium text-ink">{t.author}</p>
            {t.role && <p className="text-sm text-ink-muted">{t.role}</p>}
          </footer>
        </li>
      ))}
    </ul>
  );
}

function Quote() {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 28 20"
      className="text-accent-text"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 20V11.4C0 5.3 3.4 1.1 9.4 0l1 2.6C6.8 3.7 5 5.9 5 9h4.6v11H0Zm17 0V11.4C17 5.3 20.4 1.1 26.4 0l1 2.6C23.8 3.7 22 5.9 22 9h4.6v11H17Z" />
    </svg>
  );
}

export function BenefitList({
  items,
  columns = 2,
}: {
  items: string[];
  columns?: 1 | 2 | 3;
}) {
  const cols = {
    1: "",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
  }[columns];
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${cols}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink-muted">
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Check() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="mt-1.5 shrink-0 text-accent-text"
    >
      <path
        d="m2 8.5 4 4L14 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CategoryCard({
  href,
  title,
  description,
  image,
  eyebrow,
}: {
  href: string;
  title: string;
  description: string;
  image: string;
  eyebrow?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden border border-border bg-surface-raised transition-colors hover:border-accent"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-surface-muted">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h3 className="text-xl text-ink transition-colors group-hover:text-accent-text">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-text">
          Explore
          <Arrow />
        </span>
      </div>
    </Link>
  );
}

export function Arrow() {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="none"
      aria-hidden
      className="transition-transform duration-200 group-hover:translate-x-1"
    >
      <path
        d="M0 5h14M10 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Alternating image + copy band used on overview sections. */
export function SplitFeature({
  image,
  imageAlt,
  reverse,
  children,
}: {
  image: string;
  imageAlt: string;
  reverse?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div
        className={`relative aspect-4/3 w-full bg-surface-muted ${reverse ? "lg:order-2" : ""}`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 45vw, 90vw"
          className="object-cover"
        />
      </div>
      <div>{children}</div>
    </div>
  );
}
