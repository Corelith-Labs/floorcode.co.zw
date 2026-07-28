"use client";

import { useActionState, useId } from "react";
import { WhatsAppLink } from "./WhatsAppLink";
import { useFormStatus } from "react-dom";
import { submitEnquiry } from "@/app/actions";
import { initialFormState, type FormState } from "@/lib/form-state";
import { enquiryInterests, site } from "@/content/site";
import { Button } from "./ui";

type Field =
  | "name"
  | "company"
  | "phone"
  | "email"
  | "location"
  | "interest"
  | "area"
  | "spaceType"
  | "callTime"
  | "productRange"
  | "website"
  | "message";

const presets: Record<string, Field[]> = {
  enquiry: ["name", "phone", "email", "interest", "message"],
  quote: [
    "name",
    "company",
    "phone",
    "email",
    "location",
    "interest",
    "area",
    "spaceType",
    "message",
  ],
  callback: ["name", "phone", "callTime", "interest", "message"],
  supplier: [
    "name",
    "company",
    "phone",
    "email",
    "website",
    "productRange",
    "message",
  ],
};

export function EnquiryForm({
  kind = "enquiry",
  fields,
  source,
  defaultInterest,
  submitLabel,
  compact = false,
  showWhatsapp = true,
}: {
  kind?: "enquiry" | "quote" | "callback" | "supplier";
  fields?: Field[];
  source?: string;
  defaultInterest?: string;
  submitLabel?: string;
  compact?: boolean;
  showWhatsapp?: boolean;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(
    submitEnquiry,
    initialFormState,
  );
  const uid = useId();
  const active = fields ?? presets[kind];

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="border border-accent bg-accent-soft p-8 text-center"
      >
        <p className="font-display text-2xl text-ink">Message received</p>
        <p className="mt-3 text-ink-muted">{state.message}</p>
        {showWhatsapp && (
          <WhatsAppLink
              label="Chat on WhatsApp instead"
              variant="whatsapp"
              size="sm"
              className="mt-6"
            >
              Chat on WhatsApp instead
            </WhatsAppLink>
        )}
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="form_kind" value={kind} />
      {source && <input type="hidden" name="source" value={source} />}
      {/* Honeypot — visually hidden, never focusable. */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-hp`}>Leave this empty</label>
        <input
          id={`${uid}-hp`}
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={compact ? "space-y-5" : "grid gap-5 sm:grid-cols-2"}>
        {active.map((field) => (
          <FieldControl
            key={field}
            field={field}
            uid={uid}
            error={state.fieldErrors?.[field]}
            defaultInterest={defaultInterest}
            fullWidth={compact || field === "message"}
          />
        ))}
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-accent-text">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Submit label={submitLabel ?? defaultLabel(kind)} />
        {showWhatsapp && (
          <WhatsAppLink
              label="Chat on WhatsApp"
              variant="secondary"
              size="md"
            >
              Chat on WhatsApp
            </WhatsAppLink>
        )}
      </div>

      <p className="text-xs text-ink-muted">
        We typically respond within 2 business hours. Prefer to call?{" "}
        <a
          href={site.phone.landlineHref}
          className="link-accent"
        >
          {site.phone.landline}
        </a>
      </p>
    </form>
  );
}

function defaultLabel(kind: string) {
  switch (kind) {
    case "quote":
      return "Request My Quote";
    case "callback":
      return "Request My Callback";
    case "supplier":
      return "Submit Supplier Details";
    default:
      return "Send Message";
  }
}

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="md">
      {pending ? "Sending…" : label}
    </Button>
  );
}

const inputClass =
  "h-11 w-full border border-border bg-surface px-3.5 text-[0.95rem] text-ink transition-colors placeholder:text-neutral-400 focus:border-accent focus:outline-none";

function FieldControl({
  field,
  uid,
  error,
  defaultInterest,
  fullWidth,
}: {
  field: Field;
  uid: string;
  error?: string;
  defaultInterest?: string;
  fullWidth?: boolean;
}) {
  const id = `${uid}-${field}`;
  const wrap = (children: React.ReactNode, label: string, required = false) => (
    <div className={fullWidth ? "sm:col-span-2" : undefined}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-ink"
      >
        {label}
        {required && <span className="ml-0.5 text-accent-text">*</span>}
        {!required && (
          <span className="ml-1 text-xs font-normal text-ink-muted">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-accent-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );

  switch (field) {
    case "name":
      return wrap(
        <input
          id={id}
          name="name"
          required
          autoComplete="name"
          className={inputClass}
          placeholder="Your full name"
          aria-invalid={!!error}
        />,
        "Full name",
        true,
      );
    case "company":
      return wrap(
        <input
          id={id}
          name="company"
          autoComplete="organization"
          className={inputClass}
          placeholder="Company or organisation"
        />,
        "Company",
      );
    case "phone":
      return wrap(
        <input
          id={id}
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          className={inputClass}
          placeholder="+263 …"
          aria-invalid={!!error}
        />,
        "Phone number",
        true,
      );
    case "email":
      return wrap(
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          placeholder="you@company.com"
          aria-invalid={!!error}
        />,
        "Email",
      );
    case "location":
      return wrap(
        <input
          id={id}
          name="location"
          className={inputClass}
          placeholder="Suburb, city"
        />,
        "Location",
      );
    case "website":
      return wrap(
        <input
          id={id}
          name="website"
          type="url"
          className={inputClass}
          placeholder="https://"
        />,
        "Website",
      );
    case "area":
      return wrap(
        <input
          id={id}
          name="area"
          type="number"
          min="1"
          className={inputClass}
          placeholder="e.g. 150"
        />,
        "Approximate area (m²)",
      );
    case "spaceType":
      return wrap(
        <input
          id={id}
          name="spaceType"
          className={inputClass}
          placeholder="e.g. warehouse, gym, reception"
        />,
        "Type of space",
      );
    case "productRange":
      return wrap(
        <input
          id={id}
          name="productRange"
          className={inputClass}
          placeholder="e.g. rubber tiles, epoxy resins, adhesives"
        />,
        "Product range you supply",
      );
    case "callTime":
      return wrap(
        <select id={id} name="callTime" className={inputClass} defaultValue="">
          <option value="" disabled>
            Select a time
          </option>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Anytime</option>
        </select>,
        "Preferred call time",
      );
    case "interest":
      return wrap(
        <select
          id={id}
          name="interest"
          className={inputClass}
          defaultValue={defaultInterest ?? ""}
        >
          <option value="" disabled>
            What are you interested in?
          </option>
          {enquiryInterests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>,
        "What are you interested in?",
      );
    case "message":
      return wrap(
        <textarea
          id={id}
          name="message"
          rows={5}
          className={`${inputClass} h-auto py-3 leading-relaxed`}
          placeholder="Tell us about the space, the timeline and anything else that helps us quote accurately."
        />,
        "Message / description",
      );
  }
}
