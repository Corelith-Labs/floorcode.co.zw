"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_DESIGN,
  MatDesign,
  MatElement,
  TEMPLATES,
  areaSqm,
  estimatePrice,
  getMaterial,
  newId,
} from "@/content/mats";
import { useHistory } from "@/lib/useHistory";
import Canvas from "@/components/studio/Canvas";
import Toolbar from "@/components/studio/Toolbar";
import LeftPanel from "@/components/studio/LeftPanel";
import Inspector from "@/components/studio/Inspector";
import QuoteModal from "@/components/studio/QuoteModal";

const STORAGE_KEY = "floorcode-mat-design-v1";

export default function Studio() {
  const { state: design, update, commit, undo, redo, reset, canUndo, canRedo } =
    useHistory<MatDesign>(DEFAULT_DESIGN);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [lastSaved, setLastSaved] = useState<MatDesign | null>(null);
  const restored = useRef(false);

  /* ------------------------------ persistence ------------------------------ */

  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MatDesign;
        if (parsed && Array.isArray(parsed.elements))
          reset({ ...DEFAULT_DESIGN, ...parsed });
      }
    } catch {
      // Corrupt or unavailable storage — start fresh.
    }
  }, [reset]);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(design));
        setLastSaved(design);
      } catch {
        // Quota exceeded (large uploaded logos) — skip autosave silently.
      }
    }, 600);
    return () => clearTimeout(t);
  }, [design]);

  /* -------------------------------- mutations ------------------------------ */

  const updateDesign = useCallback(
    (patch: Partial<MatDesign>) => update((d) => ({ ...d, ...patch })),
    [update],
  );

  const addElement = useCallback(
    (el: MatElement) => {
      update((d) => ({ ...d, elements: [...d.elements, el] }));
      setSelectedId(el.id);
    },
    [update],
  );

  const patchElement = useCallback(
    (id: string, patch: Partial<MatElement>, transient = false) => {
      update(
        (d) => ({
          ...d,
          elements: d.elements.map((e) =>
            e.id === id ? ({ ...e, ...patch } as MatElement) : e,
          ),
        }),
        transient,
      );
    },
    [update],
  );

  const removeElement = useCallback(
    (id: string) => {
      update((d) => ({ ...d, elements: d.elements.filter((e) => e.id !== id) }));
      setSelectedId((s) => (s === id ? null : s));
    },
    [update],
  );

  const duplicateElement = useCallback(
    (id: string) => {
      const el = design.elements.find((e) => e.id === id);
      if (!el) return;
      addElement({
        ...el,
        id: newId(),
        x: Math.min(0.95, el.x + 0.04),
        y: Math.min(0.95, el.y + 0.05),
      } as MatElement);
    },
    [design.elements, addElement],
  );

  const reorderElement = useCallback(
    (id: string, dir: 1 | -1) => {
      update((d) => {
        const idx = d.elements.findIndex((e) => e.id === id);
        const to = idx + dir;
        if (idx < 0 || to < 0 || to >= d.elements.length) return d;
        const next = [...d.elements];
        [next[idx], next[to]] = [next[to], next[idx]];
        return { ...d, elements: next };
      });
    },
    [update],
  );

  const applyTemplate = useCallback(
    (id: string) => {
      const tpl = TEMPLATES.find((t) => t.id === id);
      if (!tpl) return;
      update((d) => ({ ...d, elements: tpl.build() }));
      setSelectedId(null);
    },
    [update],
  );

  /* -------------------------------- shortcuts ------------------------------ */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      )
        return;

      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        redo();
        return;
      }
      if (mod && e.key.toLowerCase() === "d" && selectedId) {
        e.preventDefault();
        duplicateElement(selectedId);
        return;
      }
      if (!selectedId) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        removeElement(selectedId);
        return;
      }
      if (e.key === "Escape") {
        setSelectedId(null);
        return;
      }
      const step = e.shiftKey ? 0.02 : 0.005;
      const nudge: Record<string, [number, number]> = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
      };
      if (nudge[e.key]) {
        e.preventDefault();
        const el = design.elements.find((x) => x.id === selectedId);
        if (!el || el.locked) return;
        const [dx, dy] = nudge[e.key];
        patchElement(selectedId, {
          x: Math.min(1, Math.max(0, el.x + dx)),
          y: Math.min(1, Math.max(0, el.y + dy)),
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    selectedId,
    design.elements,
    undo,
    redo,
    duplicateElement,
    removeElement,
    patchElement,
  ]);

  /* --------------------------------- render -------------------------------- */

  const price = useMemo(() => estimatePrice(design), [design]);
  const selected = design.elements.find((e) => e.id === selectedId) ?? null;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-surface-muted">
      <Toolbar
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        zoom={zoom}
        onZoom={setZoom}
        price={price}
        priceDetail={`${getMaterial(design.materialId).name} · ${areaSqm(design).toFixed(2)} m²`}
        saved={lastSaved === design}
        onApplyTemplate={applyTemplate}
        onQuote={() => setQuoteOpen(true)}
      />

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <aside className="order-2 hidden w-60 shrink-0 border-r border-border bg-surface lg:order-1 lg:block">
          <LeftPanel
            design={design}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAdd={addElement}
            onPatch={(id, p) => patchElement(id, p)}
            onRemove={removeElement}
            onReorder={reorderElement}
          />
        </aside>

        <main className="order-1 min-h-[42vh] flex-1 lg:order-2 lg:min-h-0">
          <Canvas
            design={design}
            zoom={zoom}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onChange={(id, patch, transient) => patchElement(id, patch, transient)}
            onCommit={commit}
          />
        </main>

        <aside className="order-3 max-h-[45vh] w-full shrink-0 overflow-y-auto border-t border-border bg-surface lg:max-h-none lg:w-72 lg:border-l lg:border-t-0">
          <Inspector
            design={design}
            selected={selected}
            updateDesign={updateDesign}
            patchElement={(id, p) => patchElement(id, p)}
            onDuplicate={duplicateElement}
            onRemove={removeElement}
          />
        </aside>

        {/* Insert bar for small screens, where the left panel is hidden */}
        <div className="order-4 border-t border-border bg-surface lg:hidden">
          <LeftPanel
            design={design}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAdd={addElement}
            onPatch={(id, p) => patchElement(id, p)}
            onRemove={removeElement}
            onReorder={reorderElement}
          />
        </div>
      </div>

      <QuoteModal
        open={quoteOpen}
        design={design}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
