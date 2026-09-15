import { LegalDocument } from "@/components/LegalDocument";
import { termsAndConditions } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `Terms governing the supply of goods and services by ${site.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalDocument doc={termsAndConditions} />;
}
