"use client";

import { useCallback, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Circle,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Lock,
  LockOpen,
  Minus,
  Square,
  SquareDashed,
  Star,
  Trash2,
  Type,
  UploadCloud,
} from "lucide-react";
import {
  ImageElement,
  MatDesign,
  MatElement,
  ShapeKind,
  makeShape,
  makeText,
  newId,
} from "@/content/mats";

const MAX_LOGO_BYTES = 6 * 1024 * 1024;

type Props = {
  design: MatDesign;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAdd: (el: MatElement) => void;
  onPatch: (id: string, patch: Partial<MatElement>) => void;
  onRemove: (id: string) => void;
  onReorder: (id: string, dir: 1 | -1) => void;
};

const SHAPE_BUTTONS: { kind: ShapeKind; title: string; icon: React.ReactNode }[] = [
  { kind: "rect", title: "Rectangle", icon: <Square className="h-4 w-4" strokeWidth={2} /> },
  { kind: "ellipse", title: "Ellipse", icon: <Circle className="h-4 w-4" strokeWidth={2} /> },
  { kind: "line", title: "Line", icon: <Minus className="h-4 w-4" strokeWidth={2.5} /> },
  { kind: "frame", title: "Frame", icon: <SquareDashed className="h-4 w-4" strokeWidth={2} /> },
  {
    kind: "ring",
    title: "Ring",
    icon: <span className="block h-4 w-4 rounded-full border-2 border-current" aria-hidden />,
  },
  { kind: "star", title: "Star", icon: <Star className="h-4 w-4" strokeWidth={2} /> },
];

export default function LeftPanel({
  design,
  selectedId,
  onSelect,
  onAdd,
  onPatch,
  onRemove,
  onReorder,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const readFile = useCallback(
    (file: File) => {
      setError(null);
      if (!file.type.startsWith("image/")) {
        setError("Please choose an image file (PNG, JPG, SVG or WebP).");
        return;
      }
      if (file.size > MAX_LOGO_BYTES) {
        setError("That file is over 6 MB — please upload a smaller version.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const img = new Image();
        img.onload = () => {
          const el: ImageElement = {
            id: newId(),
            type: "image",
            dataUrl,
            fileName: file.name,
            aspect: img.naturalWidth / img.naturalHeight || 1,
            w: 0.42,
            x: 0.5,
            y: 0.5,
            rotation: 0,
            opacity: 1,
          };
          onAdd(el);
        };
        img.onerror = () => setError("That image couldn't be read. Try another file.");
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    },
    [onAdd],
  );

  // Topmost element first in the list
  const layers = [...design.elements].reverse();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border p-3">
        <PanelLabel>Insert</PanelLabel>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onAdd(makeText())}
            className="flex items-center gap-2 border border-border px-3 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent-text"
          >
            <Type className="h-4 w-4" strokeWidth={2} /> Text
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) readFile(file);
            }}
            className={`flex items-center gap-2 border px-3 py-2.5 text-sm font-medium transition-colors ${
              dragOver
                ? "border-accent bg-accent-soft text-accent-text"
                : "border-border hover:border-accent hover:text-accent-text"
            }`}
          >
            {dragOver ? (
              <UploadCloud className="h-4 w-4" strokeWidth={2} />
            ) : (
              <ImageIcon className="h-4 w-4" strokeWidth={2} />
            )}
            Logo
          </button>
        </div>
        <div className="mt-2 grid grid-cols-6 gap-1.5">
          {SHAPE_BUTTONS.map((s) => (
            <button
              key={s.kind}
              title={s.title}
              aria-label={`Add ${s.title.toLowerCase()}`}
              onClick={() => onAdd(makeShape(s.kind))}
              className="flex items-center justify-center border border-border py-2 text-ink-muted transition-colors hover:border-accent hover:text-accent-text"
            >
              {s.icon}
            </button>
          ))}
        </div>
        {error && (
          <p role="alert" className="mt-2 text-xs text-accent-text">
            {error}
          </p>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) readFile(file);
            e.target.value = "";
          }}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <PanelLabel>Layers</PanelLabel>
        {layers.length === 0 ? (
          <p className="px-1 py-2 text-xs leading-relaxed text-neutral-500">
            Nothing on the mat yet. Add text, upload your logo, or start from a
            template.
          </p>
        ) : (
          <ul className="space-y-1">
            {layers.map((el) => {
              const selected = el.id === selectedId;
              return (
                <li key={el.id}>
                  <div
                    onClick={() => onSelect(el.id)}
                    className={`group flex cursor-pointer items-center gap-2 border px-2 py-1.5 transition-colors ${
                      selected
                        ? "border-accent bg-accent-soft"
                        : "border-transparent hover:bg-surface-muted"
                    }`}
                  >
                    <LayerThumb el={el} />
                    <span
                      className={`min-w-0 flex-1 truncate text-xs font-medium ${
                        el.hidden ? "text-neutral-400 line-through" : "text-ink"
                      }`}
                    >
                      {layerLabel(el)}
                    </span>
                    <div
                      className={`flex items-center gap-0.5 ${
                        selected
                          ? ""
                          : "pointer-events-none opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100"
                      }`}
                    >
                      <LayerAction title="Move up" onClick={() => onReorder(el.id, 1)}>
                        <ArrowUp className="h-3 w-3" strokeWidth={2} />
                      </LayerAction>
                      <LayerAction title="Move down" onClick={() => onReorder(el.id, -1)}>
                        <ArrowDown className="h-3 w-3" strokeWidth={2} />
                      </LayerAction>
                      <LayerAction
                        title={el.locked ? "Unlock" : "Lock"}
                        onClick={() => onPatch(el.id, { locked: !el.locked })}
                      >
                        {el.locked ? (
                          <Lock className="h-3 w-3 text-accent-text" strokeWidth={2} />
                        ) : (
                          <LockOpen className="h-3 w-3" strokeWidth={2} />
                        )}
                      </LayerAction>
                      <LayerAction
                        title={el.hidden ? "Show" : "Hide"}
                        onClick={() => onPatch(el.id, { hidden: !el.hidden })}
                      >
                        {el.hidden ? (
                          <EyeOff className="h-3 w-3" strokeWidth={2} />
                        ) : (
                          <Eye className="h-3 w-3" strokeWidth={2} />
                        )}
                      </LayerAction>
                      <LayerAction title="Delete" onClick={() => onRemove(el.id)}>
                        <Trash2 className="h-3 w-3" strokeWidth={2} />
                      </LayerAction>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function PanelLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 px-1 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500">
      {children}
    </div>
  );
}

function LayerAction({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      title={title}
      aria-label={title}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="p-1 text-ink-muted transition-colors hover:bg-border hover:text-ink"
    >
      {children}
    </button>
  );
}

function LayerThumb({ el }: { el: MatElement }) {
  if (el.type === "image") {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden border border-border bg-surface-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={el.dataUrl} alt="" className="max-h-full max-w-full object-contain" />
      </span>
    );
  }
  if (el.type === "text") {
    return (
      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-surface-muted text-ink-muted">
        <Type className="h-3 w-3" strokeWidth={2} />
      </span>
    );
  }
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-surface-muted">
      <span className="h-3 w-3" style={{ background: el.fill }} />
    </span>
  );
}

function layerLabel(el: MatElement): string {
  if (el.type === "image") return el.fileName;
  if (el.type === "text") return el.content || "Text";
  return SHAPE_BUTTONS.find((s) => s.kind === el.shape)?.title ?? "Shape";
}
