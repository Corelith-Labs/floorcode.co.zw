import { trustPoints } from "@/content/credentials";

/**
 * Projects, awards and membership at a glance.
 *
 * Rendered once from the site layout so it appears on every marketing page
 * rather than only the homepage.
 */
export function TrustBar() {
  return (
    <div className="border-t border-neutral-800 bg-neutral-1000">
      <div className="container-page grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {trustPoints.map((point) => (
          <div key={point.label} className="px-2 py-8 lg:px-6">
            <p className="font-display text-4xl text-accent-text">{point.stat}</p>
            <p className="mt-2 text-sm leading-snug text-neutral-400">
              {point.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
