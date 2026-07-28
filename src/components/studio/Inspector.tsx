"use client";

import {
  AlertTriangle,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  CaseUpper,
  Copy,
  Italic,
  Trash2,
} from "lucide-react";
import {
  CARPET_COLORS,
  EDGE_COLORS,
  FONTS,
  MATERIALS,
  MatDesign,
  MatElement,
  MAX_DIM_CM,
  MIN_DIM_CM,
  PRESET_COLORS,
  SIZE_PRESETS,
  ShapeElement,
  TextElement,
  clamp,
  contrastRatio,
  formatPrice,
  getCarpetColor,
} from "@/content/mats";

type Props = {
  design: MatDesign;
  selected: MatElement | null;
  updateDesign: (patch: Partial<MatDesign>) => void;
  patchElement: (id: string, patch: Partial<MatElement>) => void;
  onDuplicate: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function Inspector({
  design,
  selected,
  updateDesign,
  patchElement,
  onDuplicate,
  onRemove,
}: Props) {
  return (
    <div className="flex h-full flex-col overflow-y-auto">
      {selected ? (
        <ElementInspector
          key={selected.id}
          design={design}
          el={selected}
          patch={(p) => patchElement(selected.id, p)}
          onDuplicate={() => onDuplicate(selected.id)}
          onRemove={() => onRemove(selected.id)}
        />
      ) : (
        <MatInspector design={design} update={updateDesign} />
      )}
    </div>
  );
}

/* ------------------------------ mat settings ------------------------------ */

function MatInspector({
  design,
  update,
}: {
  design: MatDesign;
  update: (patch: Partial<MatDesign>) => void;
}) {
  const isCircle = design.shape === "circle";
  const activeCarpet = getCarpetColor(design.carpetColorId);

  const setDim = (key: "widthCm" | "heightCm", raw: string) => {
    const v = Number(raw);
    if (Number.isNaN(v)) return;
    update({ sizeId: "custom", [key]: v });
  };

  return (
    <div className="space-y-6 p-4">
      <div>
        <Label>Material</Label>
        <div className="space-y-2">
          {MATERIALS.map((m) => (
            <button
              key={m.id}
              onClick={() => update({ materialId: m.id })}
              className={`flex w-full items-center justify-between gap-3 border px-3.5 py-3 text-left transition-colors ${
                design.materialId === m.id
                  ? "border-accent bg-accent-soft"
                  : "border-border hover:border-border-strong"
              }`}
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">{m.name}</span>
                <span className="block truncate text-xs text-ink-muted">
                  {m.description}
                </span>
              </span>
              <span
                className={`shrink-0 text-sm font-medium tabular-nums ${
                  design.materialId === m.id ? "text-accent-text" : "text-ink-muted"
                }`}
              >
                ${m.ratePerSqm}
                <span className="text-xs">/m²</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label>Mat shape</Label>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { id: "rect", label: "Rectangle" },
              { id: "rounded", label: "Softened" },
              { id: "circle", label: "Circle" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              onClick={() =>
                update(
                  s.id === "circle"
                    ? { shape: s.id, heightCm: design.widthCm }
                    : { shape: s.id },
                )
              }
              className={`flex flex-col items-center gap-2 border px-2 py-3 text-xs font-medium transition-colors ${
                design.shape === s.id
                  ? "border-accent bg-accent-soft text-accent-text"
                  : "border-border text-ink-muted hover:border-border-strong"
              }`}
            >
              <span
                className={`block border-[1.5px] border-current ${
                  s.id === "circle"
                    ? "h-5 w-5 rounded-full"
                    : s.id === "rounded"
                      ? "h-4 w-7 rounded-md"
                      : "h-4 w-7"
                }`}
              />
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {!isCircle && (
        <div>
          <Label>Standard sizes (m)</Label>
          <div className="flex flex-wrap gap-1.5">
            {SIZE_PRESETS.map((p) => (
              <button
                key={p.id}
                title={p.id}
                onClick={() =>
                  update({ sizeId: p.id, widthCm: p.widthCm, heightCm: p.heightCm })
                }
                className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                  design.sizeId === p.id
                    ? "border-accent bg-accent-soft text-accent-text"
                    : "border-border text-ink-muted hover:border-border-strong"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <Label>{isCircle ? "Diameter (cm)" : "Width (cm)"}</Label>
          <input
            type="number"
            min={MIN_DIM_CM}
            max={MAX_DIM_CM}
            value={Math.round(design.widthCm)}
            onChange={(e) =>
              isCircle
                ? update({
                    sizeId: "custom",
                    widthCm: Number(e.target.value),
                    heightCm: Number(e.target.value),
                  })
                : setDim("widthCm", e.target.value)
            }
            onBlur={() => {
              const w = clamp(design.widthCm, MIN_DIM_CM, MAX_DIM_CM);
              update(isCircle ? { widthCm: w, heightCm: w } : { widthCm: w });
            }}
            className={inputCls}
          />
        </label>
        {!isCircle && (
          <label className="block">
            <Label>Depth (cm)</Label>
            <input
              type="number"
              min={MIN_DIM_CM}
              max={MAX_DIM_CM}
              value={Math.round(design.heightCm)}
              onChange={(e) => setDim("heightCm", e.target.value)}
              onBlur={() =>
                update({ heightCm: clamp(design.heightCm, MIN_DIM_CM, MAX_DIM_CM) })
              }
              className={inputCls}
            />
          </label>
        )}
      </div>

      <div>
        <Label>
          Carpet — <span className="normal-case text-ink">{activeCarpet.name}</span>
        </Label>
        <div className="grid grid-cols-8 gap-y-2.5">
          {CARPET_COLORS.map((c) => (
            <Swatch
              key={c.id}
              hex={c.hex}
              name={c.name}
              active={design.carpetColorId === c.id}
              onClick={() => update({ carpetColorId: c.id })}
            />
          ))}
        </div>
      </div>

      <div>
        <Label>Rubber edge</Label>
        <div className="flex gap-2.5">
          {EDGE_COLORS.map((c) => (
            <Swatch
              key={c.id}
              hex={c.hex}
              name={c.name}
              active={design.edgeColorId === c.id}
              onClick={() => update({ edgeColorId: c.id })}
              size={26}
            />
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-neutral-500">
        Priced by area at {formatPrice(MATERIALS[0].ratePerSqm)}/m² and up, in USD
        with no VAT. Colour is confirmed against physical samples before
        production.
      </p>
    </div>
  );
}

/* ---------------------------- element settings ---------------------------- */

function ElementInspector({
  design,
  el,
  patch,
  onDuplicate,
  onRemove,
}: {
  design: MatDesign;
  el: MatElement;
  patch: (p: Partial<MatElement>) => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  const carpet = getCarpetColor(design.carpetColorId);

  return (
    <div className="space-y-5 p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium capitalize text-ink">
          {el.type === "image" ? "Logo" : el.type}
        </div>
        <div className="flex gap-1">
          <button
            title="Duplicate (Ctrl+D)"
            aria-label="Duplicate"
            onClick={onDuplicate}
            className="p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <Copy className="h-4 w-4" strokeWidth={2} />
          </button>
          <button
            title="Delete (Del)"
            aria-label="Delete"
            onClick={onRemove}
            className="p-2 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <Trash2 className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      {el.type === "text" && <TextControls el={el} patch={patch} carpetHex={carpet.hex} />}
      {el.type === "shape" && <ShapeControls el={el} patch={patch} />}
      {el.type === "image" && (
        <div>
          <Label>Size</Label>
          <input
            type="range"
            min={0.05}
            max={1.2}
            step={0.01}
            value={el.w}
            aria-label="Logo size"
            onChange={(e) => patch({ w: Number(e.target.value) })}
            className="w-full"
          />
        </div>
      )}

      <div>
        <Label>Rotation — {Math.round(el.rotation)}°</Label>
        <input
          type="range"
          min={0}
          max={359}
          step={1}
          value={Math.round(el.rotation)}
          aria-label="Rotation"
          onChange={(e) => patch({ rotation: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <Label>Opacity — {Math.round(el.opacity * 100)}%</Label>
        <input
          type="range"
          min={0.1}
          max={1}
          step={0.01}
          value={el.opacity}
          aria-label="Opacity"
          onChange={(e) => patch({ opacity: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      <p className="text-xs leading-relaxed text-neutral-500">
        Drag to move, corners to resize, the top handle to rotate. Arrow keys
        nudge; hold Shift for bigger steps.
      </p>
    </div>
  );
}

function TextControls({
  el,
  patch,
  carpetHex,
}: {
  el: TextElement;
  patch: (p: Partial<TextElement>) => void;
  carpetHex: string;
}) {
  const ratio = contrastRatio(el.color, carpetHex);
  return (
    <>
      <div>
        <Label>Content</Label>
        <textarea
          value={el.content}
          rows={2}
          onChange={(e) => patch({ content: e.target.value })}
          className={`${inputCls} resize-none`}
          placeholder="Your text"
        />
      </div>

      <div>
        <Label>Typeface</Label>
        <select
          value={el.font}
          onChange={(e) => patch({ font: e.target.value })}
          className={inputCls}
        >
          {FONTS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-1.5">
        <ToggleButton title="Bold" active={el.bold} onClick={() => patch({ bold: !el.bold })}>
          <Bold className="h-4 w-4" strokeWidth={2.5} />
        </ToggleButton>
        <ToggleButton
          title="Italic"
          active={el.italic}
          onClick={() => patch({ italic: !el.italic })}
        >
          <Italic className="h-4 w-4" strokeWidth={2} />
        </ToggleButton>
        <ToggleButton
          title="Uppercase"
          active={el.uppercase}
          onClick={() => patch({ uppercase: !el.uppercase })}
        >
          <CaseUpper className="h-4 w-4" strokeWidth={2} />
        </ToggleButton>
        <span className="mx-1 w-px bg-border" />
        {(
          [
            { id: "left", icon: AlignLeft },
            { id: "center", icon: AlignCenter },
            { id: "right", icon: AlignRight },
          ] as const
        ).map((a) => (
          <ToggleButton
            key={a.id}
            title={`Align ${a.id}`}
            active={el.align === a.id}
            onClick={() => patch({ align: a.id })}
          >
            <a.icon className="h-4 w-4" strokeWidth={2} />
          </ToggleButton>
        ))}
      </div>

      <div>
        <Label>Size</Label>
        <input
          type="range"
          min={0.03}
          max={0.4}
          step={0.005}
          value={el.size}
          aria-label="Text size"
          onChange={(e) => patch({ size: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      <div>
        <Label>Letter spacing</Label>
        <input
          type="range"
          min={-0.05}
          max={0.4}
          step={0.005}
          value={el.letterSpacing}
          aria-label="Letter spacing"
          onChange={(e) => patch({ letterSpacing: Number(e.target.value) })}
          className="w-full"
        />
      </div>

      <ColorField label="Colour" value={el.color} onChange={(color) => patch({ color })} />

      {ratio < 2 && (
        <div className="flex items-start gap-2 border border-accent bg-accent-soft px-3 py-2.5 text-xs leading-relaxed text-ink">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text" strokeWidth={2} />
          Low contrast against the carpet — this may be hard to read on the
          finished mat.
        </div>
      )}
    </>
  );
}

function ShapeControls({
  el,
  patch,
}: {
  el: ShapeElement;
  patch: (p: Partial<ShapeElement>) => void;
}) {
  return (
    <>
      <div>
        <Label>Width</Label>
        <input
          type="range"
          min={0.01}
          max={1.2}
          step={0.005}
          value={el.w}
          aria-label="Shape width"
          onChange={(e) => patch({ w: Number(e.target.value) })}
          className="w-full"
        />
      </div>
      <div>
        <Label>Height</Label>
        <input
          type="range"
          min={0.004}
          max={1.2}
          step={0.005}
          value={el.h}
          aria-label="Shape height"
          onChange={(e) => patch({ h: Number(e.target.value) })}
          className="w-full"
        />
      </div>
      <ColorField label="Fill" value={el.fill} onChange={(fill) => patch({ fill })} />
    </>
  );
}

/* -------------------------------- primitives ------------------------------- */

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500">
      {children}
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex flex-wrap items-center gap-2">
        {PRESET_COLORS.map((c) => (
          <Swatch
            key={c}
            hex={c}
            name={c}
            active={value === c}
            onClick={() => onChange(c)}
            size={24}
          />
        ))}
        <label
          title="Custom colour"
          className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border-strong"
          style={{
            background:
              "conic-gradient(#ff3131, #e8b93a, #2f7d4f, #2a6fb0, #7a3b8f, #ff3131)",
          }}
        >
          <span className="sr-only">Custom colour</span>
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full opacity-0"
          />
        </label>
      </div>
    </div>
  );
}

function Swatch({
  hex,
  name,
  active,
  onClick,
  size = 30,
}: {
  hex: string;
  name: string;
  active: boolean;
  onClick: () => void;
  size?: number;
}) {
  return (
    <button
      title={name}
      aria-label={name}
      aria-pressed={active}
      onClick={onClick}
      className="relative rounded-full transition-transform hover:scale-110"
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: hex,
          boxShadow:
            "inset 0 1px 2px rgba(255,255,255,0.25), inset 0 -1px 2px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.08)",
        }}
      />
      {active && (
        <span className="absolute -inset-1 rounded-full border-[1.5px] border-accent" />
      )}
    </button>
  );
}

function ToggleButton({
  title,
  active,
  onClick,
  children,
}: {
  title: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      title={title}
      aria-label={title}
      aria-pressed={active}
      onClick={onClick}
      className={`border p-2 transition-colors ${
        active
          ? "border-accent bg-accent-soft text-accent-text"
          : "border-border text-ink-muted hover:border-border-strong hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

const inputCls =
  "w-full border border-border bg-surface px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent placeholder:text-neutral-400";
