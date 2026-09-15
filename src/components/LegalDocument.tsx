import { Section } from "@/components/ui";
import type { LegalBlock, LegalDoc } from "@/content/legal";
import {
  bankingDetails,
  companyInfoFields,
  type LegalField,
} from "@/lib/legal-config";

/**
 * Renders a client legal document. The block list is generated from the source
 * .docx, so this component only decides presentation — it never alters wording.
 */
export function LegalDocument({ doc }: { doc: LegalDoc }) {
  return (
    <Section>
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-3">Legal</p>
        <h1 className="text-[length:var(--text-display-3)] text-ink">
          {doc.title}
        </h1>
        <dl className="mt-6 space-y-1 text-sm text-ink-muted">
          {doc.meta.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </dl>

        <div className="prose-brand mt-10 max-w-none">
          {doc.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if ("h2" in block) return <h2>{block.h2}</h2>;
  if ("h3" in block) return <h3>{block.h3}</h3>;
  if ("p" in block) return <p>{block.p}</p>;
  if ("ul" in block) {
    return (
      <ul>
        {block.ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if ("lines" in block) {
    // A single source paragraph that used line breaks to lay out a short list
    // of labelled details. Kept as one block so the spacing matches the source.
    return (
      <p>
        {block.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    );
  }
  return block.slot === "companyInfo" ? <CompanyInfo /> : <BankingDetails />;
}

function FieldList({ fields }: { fields: LegalField[] }) {
  return (
    <>
      {fields.map((f) => (
        <span key={f.label} className="block">
          {f.label}: {f.value}
        </span>
      ))}
    </>
  );
}

function CompanyInfo() {
  return (
    <p>
      <FieldList fields={companyInfoFields()} />
    </p>
  );
}

function BankingDetails() {
  const details = bankingDetails();
  if (!details) return null;

  return (
    <>
      <p>
        <strong>FloorCode Zimbabwe Banking Details</strong>
      </p>
      {details.shared.length > 0 && (
        <p>
          <FieldList fields={details.shared} />
        </p>
      )}
      {details.accounts.map((account) => (
        <p key={account.fields.map((f) => f.value).join("|")}>
          <FieldList fields={account.fields} />
        </p>
      ))}
    </>
  );
}
