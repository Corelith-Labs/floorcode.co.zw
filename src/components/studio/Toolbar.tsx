"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  LayoutTemplate,
  Maximize,
  Minus,
  Plus,
  Redo2,
  Undo2,
} from "lucide-react";
import { TEMPLATES, formatPrice } from "@/content/mats";
import { Logo } from "@/components/Logo";

type Props = {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  zoom: number;
  onZoom: (z: number) => void;
  price: number;
  priceDetail: string;
  saved: boolean;
  onApplyTemplate: (id: string) => void;
  onQuote: () => void;
};

export default function Toolbar({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  zoom,
  onZoom,
  price,
  priceDetail,
  saved,
  onApplyTemplate,
  onQuote,
}: Props) {
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!templatesOpen) return;
    const close = (e: PointerEvent) => {
      if (!popRef.current?.contains(e.target as Node)) setTemplatesOpen(false);
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [templatesOpen]);

  return (
    <header className="relative z-30 flex shrink-0 items-center gap-2 border-b border-border bg-surface px-3 py-2 sm:px-4">
      <Link
        href="/mat-builder"
        className="flex items-center gap-1.5 px-1 py-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
        aria-label="Back to the mat builder overview"
      >
        <ChevronLeft className="h-4 w-4 shrink-0" strokeWidth={2} />
        <Logo className="hidden h-7 w-auto sm:block sm:h-7" />
      </Link>

      <span className="mx-1 h-5 w-px bg-border" />

      <IconButton title="Undo (Ctrl+Z)" disabled={!canUndo} onClick={onUndo}>
        <Undo2 className="h-4 w-4" strokeWidth={2} />
      </IconButton>
      <IconButton title="Redo (Ctrl+Shift+Z)" disabled={!canRedo} onClick={onRedo}>
        <Redo2 className="h-4 w-4" strokeWidth={2} />
      </IconButton>

      <span className="mx-1 hidden h-5 w-px bg-border sm:block" />

      <div className="hidden items-center gap-0.5 sm:flex">
        <IconButton title="Zoom out" onClick={() => onZoom(Math.max(0.5, zoom - 0.25))}>
          <Minus className="h-4 w-4" strokeWidth={2} />
        </IconButton>
        <span className="w-12 text-center text-xs font-medium tabular-nums text-ink-muted">
          {Math.round(zoom * 100)}%
        </span>
        <IconButton title="Zoom in" onClick={() => onZoom(Math.min(2, zoom + 0.25))}>
          <Plus className="h-4 w-4" strokeWidth={2} />
        </IconButton>
        <IconButton title="Fit to screen" onClick={() => onZoom(1)}>
          <Maximize className="h-3.5 w-3.5" strokeWidth={2} />
        </IconButton>
      </div>

      <span className="mx-1 hidden h-5 w-px bg-border sm:block" />

      <div className="relative" ref={popRef}>
        <button
          onClick={() => setTemplatesOpen((o) => !o)}
          aria-expanded={templatesOpen}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-sm transition-colors ${
            templatesOpen
              ? "bg-accent-soft text-accent-text"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <LayoutTemplate className="h-4 w-4" strokeWidth={2} />
          <span className="hidden md:inline">Templates</span>
        </button>
        {templatesOpen && (
          <div className="absolute left-0 top-full mt-2 w-64 border border-border bg-surface p-2 shadow-lg">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  onApplyTemplate(t.id);
                  setTemplatesOpen(false);
                }}
                className="w-full px-3 py-2.5 text-left transition-colors hover:bg-surface-muted"
              >
                <div className="text-sm font-medium text-ink">{t.name}</div>
                <div className="text-xs text-ink-muted">{t.description}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-3">
        <span
          className={`hidden items-center gap-1 text-xs text-neutral-500 transition-opacity sm:flex ${
            saved ? "opacity-100" : "opacity-0"
          }`}
        >
          <Check className="h-3.5 w-3.5 text-success" strokeWidth={2.5} /> Saved
        </span>
        <div className="hidden text-right sm:block">
          <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
            {priceDetail}
          </div>
          <div className="font-display text-base leading-tight tabular-nums text-ink">
            {formatPrice(price)}
          </div>
        </div>
        <button
          onClick={onQuote}
          className="group flex items-center gap-1.5 bg-accent-fill px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Get a quote
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </button>
      </div>
    </header>
  );
}

function IconButton({
  title,
  disabled,
  onClick,
  children,
}: {
  title: string;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      title={title}
      aria-label={title}
      disabled={disabled}
      onClick={onClick}
      className="p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}
