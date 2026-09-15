/**
 * Values the client's legal documents reference but that must not be committed.
 *
 * Two reasons a field lands here rather than in `src/content/legal.ts`:
 *   1. The source .docx ships an unfilled `[INSERT ...]` placeholder, so the
 *      real value has to come from somewhere.
 *   2. The value is a live banking detail. Those are read from the environment
 *      so `git grep` never finds an account number in a tracked file.
 *
 * Set these in `.env.local` (gitignored). See `.env.example` for the key list.
 * A field left unset is omitted from the rendered page rather than printed
 * empty or as a placeholder.
 */

import { site } from "@/content/site";

export type LegalField = { label: string; value: string };

/** Drops fields with no configured value so nothing renders half-filled. */
function present(fields: (LegalField | null)[]): LegalField[] {
  return fields.filter((f): f is LegalField => f !== null && f.value !== "");
}

function env(key: string): LegalField | null {
  const value = process.env[key]?.trim();
  return value ? { label: "", value } : null;
}

function field(label: string, key: string): LegalField | null {
  const f = env(key);
  return f ? { label, value: f.value } : null;
}

/**
 * Clause 2 of the Terms. Legal and trading names are stated in the document
 * itself; the rest fills the placeholders the client left open.
 */
export function companyInfoFields(): LegalField[] {
  return present([
    { label: "Legal Name", value: site.legalName },
    { label: "Trading Name", value: site.name },
    { label: "Website", value: site.url.replace(/^https?:\/\//, "") },
    { label: "Email", value: site.email.sales },
    { label: "Telephone", value: site.phone.mobile },
    { label: "Physical Address", value: site.addressLine },
    field("Company Registration Number", "FLOORCODE_COMPANY_REG_NO"),
  ]);
}

export type BankAccount = { fields: LegalField[] };

/**
 * Clause 9 of the Terms. Returns null when no account is configured, which
 * keeps the heading off the page instead of rendering an empty block.
 */
export function bankingDetails(): {
  shared: LegalField[];
  accounts: BankAccount[];
} | null {
  const shared = present([
    field("Bank", "FLOORCODE_BANK_NAME"),
    field("Branch", "FLOORCODE_BANK_BRANCH"),
    field("Branch Code", "FLOORCODE_BANK_BRANCH_CODE"),
    field("Bank Address", "FLOORCODE_BANK_ADDRESS"),
    field("SWIFT/BIC", "FLOORCODE_BANK_SWIFT"),
  ]);

  const accounts = (
    [
      ["USD", "FLOORCODE_BANK_USD_ACCOUNT_NAME", "FLOORCODE_BANK_USD_ACCOUNT_NUMBER"],
      ["ZWG", "FLOORCODE_BANK_ZWG_ACCOUNT_NAME", "FLOORCODE_BANK_ZWG_ACCOUNT_NUMBER"],
    ] as const
  )
    .map(([currency, nameKey, numberKey]) => ({
      fields: present([
        field("Account Name", nameKey),
        field("Account Number", numberKey),
        { label: "Currency", value: currency },
      ]),
    }))
    // An account is only real once it has a number against it.
    .filter((a) => a.fields.some((f) => f.label === "Account Number"));

  if (accounts.length === 0) return null;
  return { shared, accounts };
}
