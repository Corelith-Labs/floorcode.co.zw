"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Download, X } from "lucide-react";
import {
  MatDesign,
  areaSqm,
  describeDesign,
  estimatePrice,
  formatPrice,
  getCarpetColor,
  getEdgeColor,
  getMaterial,
  needsApproval,
} from "@/content/mats";
import { submitEnquiry } from "@/app/actions";
import { initialFormState, type FormState } from "@/lib/form-state";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { renderDesignJpeg, renderDesignPng } from "./exportDesign";

type Props = {
  open: boolean;
  design: MatDesign;
  onClose: () => void;
};

export default function QuoteModal({ open, design, onClose }: Props) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [quantity, setQuantity] = useState(1);
  const [state, setState] = useState<FormState>(initialFormState);
  const [sending, setSending] = useState(false);

  const carpet = getCarpetColor(design.carpetColorId);
  const edge = getEdgeColor(design.edgeColorId);
  const material = getMaterial(design.materialId);
  const unit = estimatePrice(design);
  const total = unit * quantity;
  const isCircle = design.shape === "circle";
  const textCount = design.elements.filter((e) => e.type === "text").length;
  const imageCount = design.elements.filter((e) => e.type === "image").length;
  const summary = describeDesign(design, quantity);

  // Escape closes; the backdrop click is handled below.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const canSubmit = form.name.trim() && form.phone.trim();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || sending) return;
    setSending(true);
    try {
      const data = new FormData();
      data.set("form_kind", "quote");
      data.set("source", "mat-designer");
      data.set("interest", "Branded Mats");
      data.set("name", form.name);
      data.set("company", form.company);
      data.set("email", form.email);
      data.set("phone", form.phone);
      data.set("message", form.notes);
      data.set("quantity", String(quantity));
      data.set("design_summary", summary);
      data.set("design_preview", await renderDesignJpeg(design));
      setState(await submitEnquiry(initialFormState, data));
    } catch (error) {
      console.error("Mat designer quote failed", error);
      setState({
        status: "error",
        message:
          "Something went wrong sending your design. Please try again, or send it to us on WhatsApp.",
      });
    } finally {
      setSending(false);
    }
  };

  const downloadPng = async () => {
    const dataUrl = await renderDesignPng(design);
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "floorcode-mat-design.png";
    a.click();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-1000/50 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Request a quotation"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>

            {state.status === "success" ? (
              <div className="flex flex-col items-center px-8 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <h2 className="mt-6 font-display text-2xl text-ink">
                  Design received
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
                  {state.message} We&rsquo;ll come back with a formal quotation
                  and a print proof of your design.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={downloadPng}
                    className="inline-flex items-center gap-2 border border-border-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent-text"
                  >
                    <Download className="h-4 w-4" strokeWidth={2} /> Download proof
                  </button>
                  <button
                    onClick={onClose}
                    className="bg-accent-fill px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-0 sm:grid-cols-[1fr_250px]">
                <div className="p-7">
                  <p className="eyebrow text-accent-text">Request a quotation</p>
                  <h2 className="mt-1.5 font-display text-2xl text-ink">
                    Nearly there.
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    We&rsquo;ll confirm artwork, pricing and lead time — usually
                    within 2 business hours.
                  </p>

                  <div className="mt-6 space-y-3.5">
                    <Field label="Full name" required>
                      <input
                        value={form.name}
                        onChange={set("name")}
                        autoComplete="name"
                        className={inputCls}
                        placeholder="Jane Moyo"
                      />
                    </Field>
                    <Field label="Company">
                      <input
                        value={form.company}
                        onChange={set("company")}
                        autoComplete="organization"
                        className={inputCls}
                        placeholder="Acme Hotels"
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-3.5">
                      <Field label="Phone" required>
                        <input
                          value={form.phone}
                          onChange={set("phone")}
                          type="tel"
                          autoComplete="tel"
                          className={inputCls}
                          placeholder="+263 …"
                        />
                      </Field>
                      <Field label="Email">
                        <input
                          type="email"
                          value={form.email}
                          onChange={set("email")}
                          autoComplete="email"
                          className={inputCls}
                          placeholder="jane@acme.co.zw"
                        />
                      </Field>
                    </div>
                    <Field label="Notes">
                      <textarea
                        value={form.notes}
                        onChange={set("notes")}
                        rows={2}
                        className={`${inputCls} resize-none`}
                        placeholder="Delivery address, deadlines, anything else…"
                      />
                    </Field>
                  </div>

                  {state.status === "error" && state.message && (
                    <p role="alert" className="mt-4 text-sm text-accent-text">
                      {state.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={!canSubmit || sending}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-accent-fill px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {sending ? "Sending your design…" : "Send my design"}
                    {!sending && <ArrowRight className="h-4 w-4" strokeWidth={2} />}
                  </button>

                  <div className="mt-3 text-center">
                    <WhatsAppLink
                      label="Mat designer — send design"
                      message={`Hi FloorCode, I've designed a custom mat on your website:\n\n${summary}\n\nPlease send me a firm quote.`}
                      unstyled
                      className="text-sm text-accent-text underline underline-offset-4"
                    >
                      Or send it on WhatsApp
                    </WhatsAppLink>
                  </div>
                </div>

                <aside className="border-t border-border bg-surface-muted p-7 sm:border-l sm:border-t-0">
                  <p className="eyebrow">Your mat</p>
                  <dl className="mt-4 space-y-2.5 text-sm">
                    <SummaryRow
                      label="Size"
                      value={
                        isCircle
                          ? `⌀ ${design.widthCm} cm`
                          : `${design.widthCm} × ${design.heightCm} cm`
                      }
                    />
                    <SummaryRow label="Area" value={`${areaSqm(design).toFixed(2)} m²`} />
                    <SummaryRow label="Material" value={material.name} />
                    <SummaryRow label="Rate" value={`$${material.ratePerSqm}/m²`} />
                    <SummaryRow label="Carpet" value={carpet.name} swatch={carpet.hex} />
                    <SummaryRow label="Edge" value={edge.name} swatch={edge.hex} />
                    <SummaryRow label="Logos" value={imageCount ? String(imageCount) : "—"} />
                    <SummaryRow
                      label="Text"
                      value={textCount ? `${textCount} line(s)` : "—"}
                    />
                    <div className="pt-2">
                      <div className="mb-1.5 text-xs text-neutral-500">Quantity</div>
                      <div className="flex items-center gap-3">
                        <QtyButton
                          label="Decrease quantity"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        >
                          −
                        </QtyButton>
                        <span className="w-6 text-center font-medium tabular-nums text-ink">
                          {quantity}
                        </span>
                        <QtyButton
                          label="Increase quantity"
                          onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                        >
                          +
                        </QtyButton>
                      </div>
                    </div>
                  </dl>
                  <div className="mt-5 border-t border-border pt-4">
                    <div className="text-xs text-neutral-500">Estimated total</div>
                    <div className="mt-0.5 font-display text-2xl tabular-nums text-ink">
                      {formatPrice(total)}
                    </div>
                    <div className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                      {needsApproval(design)
                        ? "Over 6 m² — requires manual approval. Indicative only, excl. delivery."
                        : "Indicative, excl. delivery. Final quote follows artwork review."}
                    </div>
                  </div>
                </aside>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputCls =
  "w-full border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent placeholder:text-neutral-400";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink-muted">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}

function SummaryRow({
  label,
  value,
  swatch,
}: {
  label: string;
  value: string;
  swatch?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-neutral-500">{label}</dt>
      <dd className="flex items-center gap-2 text-right font-medium text-ink">
        {swatch && (
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{ background: swatch, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.12)" }}
          />
        )}
        {value}
      </dd>
    </div>
  );
}

function QtyButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="h-8 w-8 border border-border-strong font-medium text-ink transition-colors hover:border-accent hover:text-accent-text"
    >
      {children}
    </button>
  );
}
