import type { Metadata, Viewport } from "next";
import { Questrial, Jost } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

/**
 * Root layout: document shell, fonts and site-wide metadata only.
 *
 * Header/footer chrome lives in `(site)/layout.tsx` so the mat designer under
 * `(studio)` can own the full viewport.
 */
const questrial = Questrial({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-questrial",
  display: "swap",
});

/**
 * The brand kit specifies Questrial for headers and Century Gothic for body
 * copy. Century Gothic isn't web-licensable, so Jost — a geometric Futura
 * derivative like Century Gothic itself — stands in for it.
 */
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Award-Winning Custom Flooring Experts`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "flooring Zimbabwe",
    "branded mats Zimbabwe",
    "epoxy flooring Harare",
    "rubber flooring Zimbabwe",
    "artificial turf Zimbabwe",
    "flooring contractors Harare",
  ],
  openGraph: {
    type: "website",
    locale: "en_ZW",
    siteName: site.name,
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

// Light mode only — see the note in globals.css.
export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZW"
      data-scroll-behavior="smooth"
      className={`${questrial.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
