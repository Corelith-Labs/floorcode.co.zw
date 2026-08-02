import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TrustBar } from "@/components/TrustBar";
import { FloatingActions } from "@/components/FloatingActions";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";

/** Marketing chrome: sticky header, footer and the persistent contact actions. */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={localBusinessJsonLd()} />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <TrustBar />
      <Footer />
      <FloatingActions />
    </div>
  );
}
