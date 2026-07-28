import { Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: `Terms governing your use of the ${site.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-3">Legal</p>
        <h1 className="text-[length:var(--text-display-3)] text-ink">
          Terms of Use
        </h1>
        <div className="prose-brand mt-10 max-w-none">
          <p>
            These terms govern your use of the {site.name} website. By using the
            site you accept them.
          </p>

          <h2>Information on this site</h2>
          <p>
            We work hard to keep product information, specifications and
            performance figures accurate, but they are provided for general
            guidance. Specifications, lead times and availability can change.
            Nothing on this site is a formal offer — a binding price and scope
            come from a written quotation issued by our sales team.
          </p>

          <h2>Quotations and site assessments</h2>
          <p>
            Prices depend on area, specification, substrate condition and
            preparation required. Indicative figures given before a site
            assessment are estimates. Written quotations are valid for the period
            stated on the document.
          </p>

          <h2>Intellectual property</h2>
          <p>
            All content on this site — including text, photography, the FloorCode
            name, logo and tagline — belongs to {site.name} unless stated
            otherwise. Client logos and marks shown in project photography remain
            the property of their respective owners and appear as a record of
            work we have delivered.
          </p>

          <h2>Third-party links</h2>
          <p>
            We link to external organisations, including the bodies we are
            members of. We are not responsible for the content or practices of
            those sites.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the extent permitted by law, {site.name} is not liable for any
            loss arising from reliance on information published on this website.
            This does not affect your rights under any contract or written
            quotation between us.
          </p>

          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of Zimbabwe.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms:{" "}
            <a href={`mailto:${site.email.general}`}>{site.email.general}</a> ·{" "}
            {site.phone.landline}
          </p>
        </div>
      </div>
    </Section>
  );
}
