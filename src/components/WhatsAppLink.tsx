"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { whatsappTrackingUrl } from "@/lib/config";
import { site, whatsappLink } from "@/content/site";
import { buttonClass } from "./ui";

/**
 * Every WhatsApp entry point on the site goes through here so a click is
 * recorded before the chat opens.
 *
 * The ping is fire-and-forget: `sendBeacon` hands the request to the browser,
 * which delivers it even as the page unloads, so navigation is never delayed or
 * blocked. If the tracking URL isn't configured, or the beacon can't be queued,
 * the link still opens WhatsApp — analytics must never cost a lead.
 */
export function WhatsAppLink({
  message,
  label,
  children,
  variant = "whatsapp",
  size = "md",
  className = "",
  unstyled,
  "aria-label": ariaLabel,
}: {
  /** Pre-filled WhatsApp message. Falls back to the generic enquiry text. */
  message?: string;
  /** Human-readable name for this button, sent with the tracking ping. */
  label: string;
  children: ReactNode;
  variant?: "whatsapp" | "secondary" | "inverse";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Skip button styling — for the floating action button and icon links. */
  unstyled?: boolean;
  "aria-label"?: string;
}) {
  const pathname = usePathname();
  const href = whatsappLink(message);

  const track = () => {
    if (!whatsappTrackingUrl) return;
    try {
      const body = JSON.stringify({
        event: "whatsapp_click",
        label,
        path: pathname,
        message: message ?? null,
        destination: site.phone.whatsapp,
        referrer: document.referrer || null,
        occurredAt: new Date().toISOString(),
      });

      const queued =
        typeof navigator.sendBeacon === "function" &&
        navigator.sendBeacon(
          whatsappTrackingUrl,
          new Blob([body], { type: "application/json" }),
        );

      if (!queued) {
        // sendBeacon refused (payload too large, or unsupported). keepalive lets
        // this survive the page unload too.
        void fetch(whatsappTrackingUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
          mode: "no-cors",
        }).catch(() => {});
      }
    } catch {
      // Tracking is best-effort; never let it interrupt the click.
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={track}
      onAuxClick={track}
      aria-label={ariaLabel}
      className={unstyled ? className : `${buttonClass(variant, size)} ${className}`}
    >
      {children}
    </a>
  );
}
