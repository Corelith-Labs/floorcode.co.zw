import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "inverse";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent-fill text-white hover:bg-accent-hover",
  secondary:
    "border border-border-strong text-ink hover:border-accent hover:text-accent-text",
  ghost: "text-ink hover:text-accent-text",
  // Near-black on WhatsApp green reads 10:1; white on it is only 2:1.
  whatsapp: "bg-whatsapp text-neutral-1000 hover:brightness-95",
  inverse: "bg-white text-neutral-1000 hover:bg-neutral-200",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-8 text-base",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
) {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      {...props}
      className={`${buttonClass(variant, size)} ${className}`}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  href,
  external,
  children,
  ...rest
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  href: string;
  external?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href">) {
  const cls = `${buttonClass(variant, size)} ${className}`;
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Section({
  children,
  className = "",
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "muted" | "inverse";
  id?: string;
}) {
  const tones = {
    default: "bg-surface",
    muted: "bg-surface-muted",
    inverse: "bg-neutral-1000 text-white",
  };
  return (
    <section
      id={id}
      data-tone={tone}
      className={`${tones[tone]} py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  inverse,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  inverse?: boolean;
}) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2
        className={`text-[length:var(--text-display-3)] ${inverse ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-lg ${inverse ? "text-neutral-300" : "text-ink-muted"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/** Thin red rule used throughout the brand kit as a divider accent. */
export function Rule({ className = "" }: { className?: string }) {
  return <span className={`block h-px w-14 bg-accent ${className}`} />;
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center border border-border-strong px-3 py-1 text-xs tracking-wide text-ink-muted uppercase">
      {children}
    </span>
  );
}
