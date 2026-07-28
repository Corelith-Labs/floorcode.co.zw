"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  MatDesign,
  MatElement,
  STAR_PATH,
  ShapeElement,
  TextElement,
  clamp,
  fontStack,
  getCarpetColor,
  getEdgeColor,
} from "@/content/mats";

const EDGE_CM = 2.5;
const SNAP_PX = 7;

type Interaction = {
  mode: "move" | "resize" | "rotate";
  id: string;
  startClientX: number;
  startClientY: number;
  el: MatElement;
  centerX: number;
  centerY: number;
  startDist: number;
  startAngle: number;
};

type Props = {
  design: MatDesign;
  zoom: number;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onChange: (id: string, patch: Partial<MatElement>, transient: boolean) => void;
  onCommit: () => void;
};

export default function Canvas({
  design,
  zoom,
  selectedId,
  onSelect,
  onChange,
  onCommit,
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [guides, setGuides] = useState({ v: false, h: false });
  const interaction = useRef<Interaction | null>(null);

  // Measure once synchronously after mount, then keep in step with the element.
  // The initial read matters: the stage is sized by flex layout, and waiting on
  // the first ResizeObserver callback would leave the mat unrendered until
  // something happened to resize it.
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const r = el.getBoundingClientRect();
      setBox((prev) =>
        prev.w === r.width && prev.h === r.height
          ? prev
          : { w: r.width, h: r.height },
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const isCircle = design.shape === "circle";
  const matW = design.widthCm;
  const matH = isCircle ? design.widthCm : design.heightCm;

  const fit =
    box.w && box.h ? Math.min((box.w * 0.84) / matW, (box.h * 0.82) / matH) : 0;
  const scale = fit * zoom;
  const pxW = matW * scale;
  const pxH = matH * scale;
  const edgePx = Math.max(EDGE_CM * scale, 5);

  const carpet = getCarpetColor(design.carpetColorId);
  const edge = getEdgeColor(design.edgeColorId);

  const radius = isCircle
    ? "50%"
    : design.shape === "rounded"
      ? `${Math.min(pxW, pxH) * 0.09}px`
      : `${Math.max(2, scale * 0.6)}px`;
  const innerRadius = isCircle
    ? "50%"
    : design.shape === "rounded"
      ? `${Math.min(pxW, pxH) * 0.09 - edgePx * 0.6}px`
      : `${Math.max(1, scale * 0.3)}px`;

  /* ------------------------------ interactions ------------------------------ */

  const begin = useCallback(
    (
      e: React.PointerEvent,
      el: MatElement,
      mode: Interaction["mode"],
      anchorEl?: HTMLElement,
    ) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      onSelect(el.id);
      if (el.locked) return;
      const anchor = anchorEl ?? (e.currentTarget as HTMLElement);
      const rect = anchor.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const act: Interaction = {
        mode,
        id: el.id,
        startClientX: e.clientX,
        startClientY: e.clientY,
        el,
        centerX,
        centerY,
        startDist: Math.hypot(e.clientX - centerX, e.clientY - centerY),
        startAngle:
          (Math.atan2(e.clientY - centerY, e.clientX - centerX) * 180) / Math.PI,
      };
      interaction.current = act;

      const onMove = (ev: PointerEvent) => {
        const surface = surfaceRef.current;
        if (!surface) return;
        const srect = surface.getBoundingClientRect();

        if (act.mode === "move") {
          const dx = (ev.clientX - act.startClientX) / srect.width;
          const dy = (ev.clientY - act.startClientY) / srect.height;
          let nx = clamp(act.el.x + dx, 0, 1);
          let ny = clamp(act.el.y + dy, 0, 1);
          // Snap to the mat's centre lines
          const snapV = Math.abs(nx - 0.5) < SNAP_PX / srect.width;
          const snapH = Math.abs(ny - 0.5) < SNAP_PX / srect.height;
          if (snapV) nx = 0.5;
          if (snapH) ny = 0.5;
          setGuides({ v: snapV, h: snapH });
          onChange(act.id, { x: nx, y: ny }, true);
        } else if (act.mode === "resize") {
          const dist = Math.hypot(ev.clientX - act.centerX, ev.clientY - act.centerY);
          const factor = act.startDist > 0 ? dist / act.startDist : 1;
          if (act.el.type === "text") {
            onChange(
              act.id,
              { size: clamp(act.el.size * factor, 0.02, 0.6) } as Partial<TextElement>,
              true,
            );
          } else if (act.el.type === "image") {
            onChange(act.id, { w: clamp(act.el.w * factor, 0.03, 1.4) }, true);
          } else {
            onChange(
              act.id,
              {
                w: clamp(act.el.w * factor, 0.01, 1.4),
                h: clamp(act.el.h * factor, 0.004, 1.4),
              } as Partial<ShapeElement>,
              true,
            );
          }
        } else {
          const angle =
            (Math.atan2(ev.clientY - act.centerY, ev.clientX - act.centerX) * 180) /
            Math.PI;
          let rot = act.el.rotation + angle - act.startAngle;
          rot = ((rot % 360) + 360) % 360;
          // Snap to 45° stops; hold Shift for 15° steps
          if (ev.shiftKey) {
            rot = Math.round(rot / 15) * 15;
          } else {
            const nearest = Math.round(rot / 45) * 45;
            if (Math.abs(rot - nearest) < 4) rot = nearest;
          }
          onChange(act.id, { rotation: rot % 360 }, true);
        }
      };

      const onUp = () => {
        interaction.current = null;
        setGuides({ v: false, h: false });
        window.removeEventListener("pointermove", onMove);
        onCommit();
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp, { once: true });
    },
    [onSelect, onChange, onCommit],
  );

  /* -------------------------------- rendering ------------------------------- */

  return (
    <div
      ref={stageRef}
      className="dot-grid relative h-full w-full touch-none select-none overflow-hidden"
      onPointerDown={() => onSelect(null)}
    >
      {scale > 0 && (
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: pxW, height: pxH }}
        >
          {/* Floor shadow */}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: radius,
              boxShadow:
                "0 24px 48px -16px rgba(0,0,0,0.35), 0 8px 20px -10px rgba(0,0,0,0.25)",
            }}
          />

          {/* Rubber edge */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              borderRadius: radius,
              background: `linear-gradient(135deg, ${edge.hex} 0%, ${lighten(edge.hex, 1.35)} 45%, ${edge.hex} 100%)`,
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.12), inset 0 -2px 3px rgba(0,0,0,0.5)",
            }}
          >
            {/* Carpet surface */}
            <div
              ref={surfaceRef}
              className="carpet-texture absolute overflow-hidden"
              style={{
                inset: edgePx,
                borderRadius: innerRadius,
                backgroundColor: carpet.hex,
                boxShadow: `inset 0 0 ${edgePx * 2.5}px rgba(0,0,0,0.4), inset 0 2px 4px rgba(0,0,0,0.35)`,
              }}
            >
              {/* Pile sheen */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.10) 0%, transparent 55%), linear-gradient(160deg, transparent 40%, ${carpet.shade}59 100%)`,
                }}
              />

              {design.elements.map((el) =>
                el.hidden ? null : (
                  <ElementView
                    key={el.id}
                    el={el}
                    pxW={pxW - edgePx * 2}
                    pxH={pxH - edgePx * 2}
                    selected={el.id === selectedId}
                    onPointerDown={(e, anchor) => begin(e, el, "move", anchor)}
                    onResizeStart={(e, anchor) => begin(e, el, "resize", anchor)}
                    onRotateStart={(e, anchor) => begin(e, el, "rotate", anchor)}
                  />
                ),
              )}

              {/* Snap guides */}
              {guides.v && (
                <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-px bg-accent" />
              )}
              {guides.h && (
                <div className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-accent" />
              )}

              {/* Print-into-pile effect */}
              <div className="carpet-texture pointer-events-none absolute inset-0 opacity-40 mix-blend-soft-light" />
            </div>
          </div>

          {/* Dimensions callout */}
          <div className="pointer-events-none absolute -bottom-8 left-0 right-0 flex items-center justify-center gap-2 text-[11px] font-medium tracking-wide text-neutral-500">
            <span className="h-px w-8 bg-border-strong" />
            {isCircle ? `⌀ ${matW} cm` : `${matW} × ${matH} cm`}
            <span className="h-px w-8 bg-border-strong" />
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------- element view ------------------------------ */

function ElementView({
  el,
  pxW,
  pxH,
  selected,
  onPointerDown,
  onResizeStart,
  onRotateStart,
}: {
  el: MatElement;
  pxW: number;
  pxH: number;
  selected: boolean;
  onPointerDown: (e: React.PointerEvent, anchor: HTMLElement) => void;
  onResizeStart: (e: React.PointerEvent, anchor: HTMLElement) => void;
  onRotateStart: (e: React.PointerEvent, anchor: HTMLElement) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  let content: React.ReactNode = null;
  let widthPx: number | undefined;
  let heightPx: number | undefined;

  if (el.type === "image") {
    widthPx = el.w * pxW;
    heightPx = widthPx / el.aspect;
    content = (
      // The customer's own upload, held as a data URL — next/image can't help here.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={el.dataUrl}
        alt=""
        draggable={false}
        className="h-full w-full"
        style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.2))" }}
      />
    );
  } else if (el.type === "text") {
    content = (
      <div
        style={{
          fontFamily: fontStack(el.font),
          fontSize: el.size * pxH,
          fontWeight: el.bold ? 700 : 400,
          fontStyle: el.italic ? "italic" : "normal",
          color: el.color,
          letterSpacing: `${el.letterSpacing}em`,
          textTransform: el.uppercase ? "uppercase" : "none",
          textAlign: el.align,
          whiteSpace: "pre",
          lineHeight: 1.15,
          textShadow: "0 1px 1px rgba(0,0,0,0.2)",
        }}
      >
        {el.content || "Your text"}
      </div>
    );
  } else {
    widthPx = el.w * pxW;
    heightPx = el.h * pxH;
    content = <ShapeView el={el} widthPx={widthPx} heightPx={heightPx} />;
  }

  return (
    <div
      ref={wrapperRef}
      className={el.locked ? "absolute" : "absolute cursor-grab active:cursor-grabbing"}
      style={{
        left: `${el.x * 100}%`,
        top: `${el.y * 100}%`,
        width: widthPx,
        height: heightPx,
        transform: `translate(-50%, -50%) rotate(${el.rotation}deg)`,
        opacity: el.opacity,
      }}
      onPointerDown={(e) => onPointerDown(e, wrapperRef.current!)}
    >
      {content}

      {selected && (
        <>
          <div className="pointer-events-none absolute -inset-1 ring-[1.5px] ring-accent" />
          {!el.locked && (
            <>
              {(["nw", "ne", "sw", "se"] as const).map((corner) => (
                <div
                  key={corner}
                  className="absolute z-10 h-2.5 w-2.5 rounded-full border-[1.5px] border-accent bg-white shadow-sm"
                  style={{
                    ...(corner.includes("n") ? { top: -9 } : { bottom: -9 }),
                    ...(corner.includes("w") ? { left: -9 } : { right: -9 }),
                    cursor:
                      corner === "nw" || corner === "se"
                        ? "nwse-resize"
                        : "nesw-resize",
                  }}
                  onPointerDown={(e) => onResizeStart(e, wrapperRef.current!)}
                />
              ))}
              <div
                className="absolute left-1/2 z-10 h-3 w-3 -translate-x-1/2 cursor-crosshair rounded-full border-[1.5px] border-accent bg-white shadow-sm"
                style={{ top: -26 }}
                onPointerDown={(e) => onRotateStart(e, wrapperRef.current!)}
              />
              <div
                className="pointer-events-none absolute left-1/2 h-[14px] w-px -translate-x-1/2 bg-accent"
                style={{ top: -14 }}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

function ShapeView({
  el,
  widthPx,
  heightPx,
}: {
  el: ShapeElement;
  widthPx: number;
  heightPx: number;
}) {
  const strokePx = Math.max(2, Math.min(widthPx, heightPx) * 0.1);
  switch (el.shape) {
    case "rect":
    case "line":
      return <div className="h-full w-full" style={{ background: el.fill }} />;
    case "ellipse":
      return (
        <div className="h-full w-full rounded-full" style={{ background: el.fill }} />
      );
    case "frame":
      return (
        <div
          className="h-full w-full"
          style={{ border: `${strokePx}px solid ${el.fill}` }}
        />
      );
    case "ring":
      return (
        <div
          className="h-full w-full rounded-full"
          style={{ border: `${strokePx}px solid ${el.fill}` }}
        />
      );
    case "star":
      return (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path d={STAR_PATH} fill={el.fill} />
        </svg>
      );
  }
}

function lighten(hex: string, factor: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * factor));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * factor));
  const b = Math.min(255, Math.round((n & 255) * factor));
  return `rgb(${r}, ${g}, ${b})`;
}
