"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppLink } from "./WhatsAppLink";
import { site } from "@/content/site";

/**
 * Persistent contact affordances required by the brief:
 * a floating WhatsApp button on every page (desktop + mobile), plus a fixed
 * Call / Quote bar on small screens.
 */
export function FloatingActions() {
  const pathname = usePathname();
  const context = contextMessage(pathname);

  return (
    <>
      <WhatsAppLink
        message={context}
        label="Floating WhatsApp button"
        aria-label="Chat with us on WhatsApp"
        unstyled
        className="group fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-neutral-1000 shadow-lg transition-transform duration-200 hover:scale-110 lg:bottom-6 lg:right-6"
      >
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-neutral-1000 px-3 py-1.5 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:block">
          Chat with Us on WhatsApp
        </span>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm5.9 14c-.3.7-1.4 1.4-2 1.4-.5.1-1.1.3-3.7-1-3.1-1.5-5.1-4.9-5.3-5.1-.1-.2-1.2-1.7-1.2-3.2 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.6l1 2.4c.1.2.2.4 0 .6l-.5.6c-.2.2-.3.4-.1.7.2.4.9 1.5 2 2.4 1.3 1.2 2.4 1.5 2.7 1.7.3.1.5.1.7-.1l.9-1c.2-.3.4-.2.7-.1l2.3 1.1c.3.1.5.2.5.4.1.1.1.9-.2 1.6Z" />
        </svg>
      </WhatsAppLink>

      {/* Shown wherever the header's Get a Quote button isn't — i.e. below `lg`,
          the same range in which the nav collapses to the hamburger. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-surface lg:hidden">
        <a
          href={site.phone.mobileHref}
          className="flex h-14 items-center justify-center gap-2 text-sm font-medium text-ink"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden
          >
            <path d="M4.5 2h2.8l1.4 3.5-1.8 1.3a11 11 0 0 0 4.8 4.8l1.3-1.8L16.5 11v2.8c0 .9-.7 1.6-1.6 1.6A12.9 12.9 0 0 1 2.9 3.6C2.9 2.7 3.6 2 4.5 2Z" />
          </svg>
          Call Now
        </a>
        <Link
          href="/quote"
          className="flex h-14 items-center justify-center bg-accent-fill text-sm font-medium text-white"
        >
          Get a Quote
        </Link>
      </div>
      {/* Spacer so the fixed bar never covers the end of the page. */}
      <div className="h-14 lg:hidden" aria-hidden />
    </>
  );
}

function contextMessage(pathname: string) {
  const match = pathname.match(/^\/products\/([a-z-]+)/);
  if (match) {
    const label = match[1]
      .split("-")
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ");
    return `Hi FloorCode, I'd like a quote for ${label}. Please get in touch.`;
  }
  if (pathname.startsWith("/suppliers")) {
    return "Hi FloorCode, I'd like to talk about trade supply. Please get in touch.";
  }
  if (pathname.startsWith("/mat-builder")) {
    return "Hi FloorCode, I'm designing a custom mat and would like a quote.";
  }
  return undefined;
}
