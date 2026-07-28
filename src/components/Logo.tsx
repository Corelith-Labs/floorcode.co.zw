import Image from "next/image";
import { site } from "@/content/site";

/**
 * The official brand lockup: `fc` mark + "floor" in ink, "code" in brand red,
 * over the letterspaced tagline. Two variants ship — the inverse repaints the
 * ink white for the dark footer while leaving brand red untouched.
 */
export function Logo({
  variant = "default",
  className = "",
  priority,
}: {
  variant?: "default" | "inverse";
  className?: string;
  priority?: boolean;
}) {
  const inverse = variant === "inverse";
  return (
    <Image
      src={
        inverse
          ? "/images/brand/floorcode-logo-inverse.svg"
          : "/images/brand/floorcode-logo.svg"
      }
      alt={`${site.name} — ${site.tagline}`}
      width={767}
      height={184}
      priority={priority}
      className={`h-11 w-auto sm:h-12 ${className}`}
    />
  );
}
