"use server";

import { sendMail } from "@/lib/mail";
import { site } from "@/content/site";
import { formWebhookToken, formWebhookUrl } from "@/lib/config";
import type { FormState } from "@/lib/form-state";

type FormKind = "enquiry" | "quote" | "callback" | "supplier";

const subjects: Record<FormKind, string> = {
  enquiry: "Website enquiry",
  quote: "Quote request",
  callback: "Callback request",
  supplier: "Supplier registration",
};

const recipients: Record<FormKind, string> = {
  enquiry: site.email.general,
  quote: site.email.sales,
  callback: site.email.sales,
  supplier: site.email.general,
};

/**
 * Field labels, in the order they should appear in the notification email.
 * Anything not listed here is appended afterwards, so adding a field to a form
 * doesn't silently drop it from the email.
 */
const labels: Record<string, string> = {
  name: "Name",
  company: "Company",
  phone: "Phone",
  email: "Email",
  location: "Location",
  interest: "Interest",
  area: "Approximate area (m²)",
  spaceType: "Type of space",
  callTime: "Preferred call time",
  productRange: "Product range offered",
  website: "Website",
  message: "Message",
};

export async function submitEnquiry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // Honeypot: real users never fill a hidden field.
  if (formData.get("company_website")) {
    return { status: "success", message: successMessage("enquiry") };
  }

  const kind = (formData.get("form_kind") as FormKind) ?? "enquiry";

  const name = str(formData.get("name"));
  const phone = str(formData.get("phone"));
  const email = str(formData.get("email"));

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please tell us your name.";
  if (!phone) fieldErrors.phone = "We need a phone number to reach you.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "That email address doesn't look right.";
  }
  if (kind === "supplier" && !email) {
    fieldErrors.email = "An email address is required for supplier enquiries.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  // The mat builder ships a base64 preview. It belongs in the webhook payload
  // and as an attachment-style link, never inline in a plain-text email body.
  const designPreview = str(formData.get("design_preview"));

  const entries: [string, string][] = [];
  const seen = new Set(["form_kind", "company_website", "design_preview"]);
  for (const key of Object.keys(labels)) {
    const value = str(formData.get(key));
    seen.add(key);
    if (value) entries.push([labels[key], value]);
  }
  for (const [key, value] of formData.entries()) {
    if (seen.has(key)) continue;
    const v = str(value);
    if (v) entries.push([key, v]);
  }

  const source = str(formData.get("source")) || "website";
  const body = [
    `${subjects[kind]} from the FloorCode website`,
    `Source: ${source}`,
    "",
    ...entries.map(([k, v]) => `${k}: ${v}`),
  ].join("\n");

  // Structured payload for the configurable webhook. Raw field names are kept
  // alongside the labelled version so downstream systems can map either.
  const fields: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (key === "form_kind" || key === "company_website") continue;
    if (key === "design_preview") continue;
    const v = str(value);
    if (v) fields[key] = v;
  }

  const payload = {
    kind,
    source,
    subject: `${subjects[kind]} — ${name}`,
    recipient: recipients[kind],
    submittedAt: new Date().toISOString(),
    fields,
    labelled: Object.fromEntries(entries),
    text: body,
    ...(designPreview
      ? { designPreview: { mimeType: "image/jpeg", dataUrl: designPreview } }
      : {}),
  };

  // Email and webhook are independent destinations — a site can use either or
  // both. The submission only fails if every configured destination fails.
  const results = await Promise.allSettled([
    sendMail({
      to: recipients[kind],
      subject: payload.subject,
      text: body,
      replyTo: email || undefined,
      attachment: designPreview
        ? { filename: "mat-design.jpg", dataUrl: designPreview }
        : undefined,
    }),
    postToWebhook(payload),
  ]);

  const failures = results.filter((r) => r.status === "rejected");
  if (failures.length === results.length) {
    for (const f of failures) {
      console.error("Enquiry submission failed", (f as PromiseRejectedResult).reason);
    }
    return {
      status: "error",
      message: `Something went wrong sending your message. Please call ${site.phone.landline} or email ${site.email.general} and we'll pick it up straight away.`,
    };
  }
  for (const f of failures) {
    console.warn(
      "Enquiry delivered, but one destination failed",
      (f as PromiseRejectedResult).reason,
    );
  }

  return { status: "success", message: successMessage(kind) };
}

/** POSTs the submission to FORM_WEBHOOK_URL, if one is configured. */
async function postToWebhook(payload: unknown) {
  if (!formWebhookUrl) return { delivered: false as const };

  const res = await fetch(formWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(formWebhookToken
        ? { Authorization: `Bearer ${formWebhookToken}` }
        : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(
      `Form webhook returned ${res.status}: ${await res.text().catch(() => "")}`,
    );
  }
  return { delivered: true as const };
}

function successMessage(kind: FormKind) {
  switch (kind) {
    case "quote":
      return "Thank you! Your quote request is in. We typically respond within 2 business hours.";
    case "callback":
      return "Thank you! We'll call you back at your preferred time.";
    case "supplier":
      return "Thank you! Your supplier details have been received. Our procurement team will be in touch.";
    default:
      return "Thank you! We'll get back to you shortly.";
  }
}

function str(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}
