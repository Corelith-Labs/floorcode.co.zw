import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  actions,
  breadcrumbs,
  size = "md",
  priority,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
  breadcrumbs?: { label: string; href: string }[];
  size?: "sm" | "md" | "lg";
  priority?: boolean;
}) {
  const heights = {
    sm: "min-h-[22rem]",
    md: "min-h-[30rem]",
    lg: "min-h-[38rem] lg:min-h-[42rem]",
  };

  return (
    <section className={`relative isolate flex items-end ${heights[size]}`}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/60 to-black/25"
      />

      <div className="container-page w-full py-14 sm:py-16 lg:py-20">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-neutral-300">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden className="text-neutral-500">
                      /
                    </span>
                  )}
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          // eyebrow sits on the dark overlay, so full brand red reads best
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl text-[length:var(--text-display-2)] text-white">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-lg text-neutral-200">{intro}</p>
        )}
        {actions && (
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        )}
      </div>
    </section>
  );
}
