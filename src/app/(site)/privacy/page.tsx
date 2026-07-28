import { Section } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects the personal information you share through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-3">Legal</p>
        <h1 className="text-[length:var(--text-display-3)] text-ink">
          Privacy Policy
        </h1>
        <div className="prose-brand mt-10 max-w-none">
          <p>
            {site.name} respects your privacy. This policy explains what we
            collect through this website, why we collect it and what we do with
            it.
          </p>

          <h2>What we collect</h2>
          <p>
            We only collect the information you choose to give us through our
            enquiry, quote, callback and supplier registration forms. That
            typically includes your name, phone number, email address, company,
            location and a description of your project.
          </p>

          <h2>Why we collect it</h2>
          <ul>
            <li>To respond to your enquiry and prepare a quotation</li>
            <li>To arrange site visits, consultations and callbacks</li>
            <li>To evaluate supplier and vendor registrations</li>
            <li>To keep records of the work we have quoted and delivered</li>
          </ul>

          <h2>How we use it</h2>
          <p>
            Form submissions are emailed to our sales and general enquiry
            addresses. We do not sell, rent or trade your personal information.
            We share it only where necessary to deliver your project — for
            example with a supplier fulfilling a specific order — and only to
            the extent required.
          </p>

          <h2>Analytics and cookies</h2>
          <p>
            We may use website analytics to understand which pages are useful
            and how visitors reach us. Analytics data is aggregated and is not
            used to identify individuals. This site sets no advertising cookies.
          </p>

          <h2>Retention</h2>
          <p>
            We keep enquiry records for as long as needed to service the
            relationship and to meet our record-keeping obligations, after which
            they are deleted.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask us at any time what information we hold about you, ask
            us to correct it, or ask us to delete it. Email{" "}
            <a href={`mailto:${site.email.general}`}>{site.email.general}</a> or
            call {site.phone.landline} and we will action the request.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}, {site.addressLine} ·{" "}
            <a href={`mailto:${site.email.general}`}>{site.email.general}</a> ·{" "}
            {site.phone.landline}
          </p>
        </div>
      </div>
    </Section>
  );
}
