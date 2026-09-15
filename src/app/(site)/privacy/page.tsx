import { LegalDocument } from "@/components/LegalDocument";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, stores, protects and discloses personal information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalDocument doc={privacyPolicy} />;
}
