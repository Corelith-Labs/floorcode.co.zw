"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { navigation, type NavItem } from "./nav-data";
import { buttonClass } from "./ui";
import { site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Route change closes everything. Adjusted during render rather than in an
  // effect so the menus never flash open on the new page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (item: NavItem) =>
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-surface/95 backdrop-blur transition-shadow ${
        scrolled ? "border-border shadow-sm" : "border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent-fill focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo priority />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={scheduleClose}
        >
          {navigation.map((item) => {
            const active = isActive(item);
            if (!item.children) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3 py-2 text-[0.95rem] transition-colors ${
                    active ? "text-accent-text" : "text-ink hover:text-accent-text"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }
            const isOpen = open === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpen(item.label);
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpen(isOpen ? null : item.label)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-[0.95rem] transition-colors ${
                    active || isOpen
                      ? "text-accent-text"
                      : "text-ink hover:text-accent-text"
                  }`}
                >
                  {item.label}
                  <Chevron open={isOpen} />
                </button>

                {isOpen && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                  >
                    <div className="grid grid-cols-2 gap-1 border border-border bg-surface-raised p-3 shadow-[var(--shadow-card)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href + child.label}
                          href={child.href}
                          className="group block px-3 py-2.5 transition-colors hover:bg-surface-muted"
                        >
                          <span className="block text-sm font-medium text-ink transition-colors group-hover:text-accent-text">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="mt-0.5 block text-xs leading-snug text-ink-muted">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phone.landlineHref}
            className="hidden text-sm text-ink-muted transition-colors hover:text-accent-text xl:block"
          >
            {site.phone.landline}
          </a>
          {/* Desktop only — below `lg` the fixed Call / Get a Quote bar at the
              bottom of the viewport covers this, so repeating it beside the
              hamburger is redundant.

              The visibility lives on this wrapper, not on the link: `buttonClass`
              already sets `inline-flex`, and Tailwind emits `.inline-flex` after
              `.hidden`, so a `hidden` on the link itself would silently lose. */}
          <span className="hidden lg:block">
            <Link href="/quote" className={buttonClass("primary", "sm")}>
              Get a Quote
            </Link>
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center text-ink lg:hidden"
          >
            <Burger open={mobileOpen} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-surface lg:hidden">
          <nav aria-label="Mobile" className="container-page py-4">
            {navigation.map((item) => (
              <div key={item.label} className="border-b border-border py-1">
                <Link
                  href={item.href}
                  className="block py-3 text-lg text-ink transition-colors hover:text-accent-text"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mb-2 flex flex-col gap-0.5 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="py-1.5 text-sm text-ink-muted transition-colors hover:text-accent-text"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/quote"
              className={`${buttonClass("primary", "md")} mt-5 w-full`}
            >
              Request a Free Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="10"
      height="7"
      viewBox="0 0 10 7"
      fill="none"
      aria-hidden
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M1 1.5 5 5.5 9 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="square">
        {open ? (
          <>
            <line x1="3" y1="2" x2="19" y2="14" />
            <line x1="19" y1="2" x2="3" y2="14" />
          </>
        ) : (
          <>
            <line x1="1" y1="2" x2="21" y2="2" />
            <line x1="1" y1="8" x2="21" y2="8" />
            <line x1="1" y1="14" x2="21" y2="14" />
          </>
        )}
      </g>
    </svg>
  );
}
