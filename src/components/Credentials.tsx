import Image from "next/image";
import { awards, certifications, memberships } from "@/content/credentials";
import { Rule } from "./ui";

export function AwardsPanel() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {awards.map((award) => (
        <li
          key={award.title}
          className="relative border border-accent bg-accent-soft p-8"
        >
          <Trophy />
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-accent-text">
            {award.year} Winner
          </p>
          <h3 className="mt-2 text-2xl text-ink">{award.title}</h3>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            {award.awardedBy}
          </p>
          <Rule className="my-4" />
          <p className="text-sm leading-relaxed text-ink-muted">
            {award.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function CertificationsGrid() {
  return (
    <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((cert) => (
        <li key={cert.name} className="bg-surface p-7">
          <Badge />
          <h3 className="mt-4 text-lg text-ink">{cert.name}</h3>
          <p className="mt-0.5 text-xs uppercase tracking-wider text-accent-text">
            {cert.issuer}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {cert.detail}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function MembershipsGrid({ featureWfca = true }: { featureWfca?: boolean }) {
  const featured = memberships.find((m) => m.featured);
  const rest = memberships.filter((m) => !m.featured);

  return (
    <div className="space-y-8">
      {featureWfca && featured && (
        <div className="flex flex-col items-center gap-8 border border-border bg-surface-raised p-8 sm:flex-row sm:p-10">
          <span className="flex h-24 w-52 shrink-0 items-center justify-center bg-white px-5">
            <Image
              src={featured.logo}
              alt={featured.name}
              width={400}
              height={120}
              className="h-auto w-full object-contain"
            />
          </span>
          <div>
            <p className="eyebrow mb-2">Proud Member</p>
            <h3 className="text-2xl text-ink">{featured.name}</h3>
            <p className="mt-3 max-w-2xl text-ink-muted">{featured.blurb}</p>
            {featured.href && (
              <a
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium link-accent"
              >
                Visit {featured.abbr}
              </a>
            )}
          </div>
        </div>
      )}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(featureWfca ? rest : memberships).map((m) => (
          <li
            key={m.abbr}
            className="flex flex-col border border-border bg-surface-raised p-6"
          >
            <span className="flex h-16 items-center justify-start bg-white px-4">
              <Image
                src={m.logo}
                alt={m.name}
                width={320}
                height={100}
                className="h-10 w-auto object-contain"
              />
            </span>
            <h3 className="mt-5 text-base text-ink">{m.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {m.blurb}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Compact logo strip for the homepage. */
export function MembershipStrip() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      {memberships.map((m) => (
        <li key={m.abbr} className="flex items-center bg-white px-4 py-3">
          <Image
            src={m.logo}
            alt={m.name}
            width={320}
            height={100}
            className="h-9 w-auto object-contain sm:h-11"
          />
        </li>
      ))}
    </ul>
  );
}

function Trophy() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      className="text-accent-text"
      aria-hidden
    >
      <path
        d="M7 3h10v5a5 5 0 0 1-10 0V3ZM7 5H4v1a4 4 0 0 0 3.2 3.9M17 5h3v1a4 4 0 0 1-3.2 3.9M12 13v4M8.5 21h7l-.7-4h-5.6l-.7 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

function Badge() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      className="text-accent-text"
      aria-hidden
    >
      <circle cx="12" cy="9" r="6.2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m9.3 7.5 2 2 3.4-3.4M8 14.4 6.5 22l5.5-2.6L17.5 22 16 14.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
