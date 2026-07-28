import {
  MatDesign,
  STAR_PATH,
  ShapeElement,
  TextElement,
  fontStack,
  getCarpetColor,
  getEdgeColor,
} from "@/content/mats";

const EDGE_CM = 2.5;
const PX_PER_CM = 6;

/** Renders the design to a PNG data URL — print proof and quote attachment. */
export async function renderDesignPng(design: MatDesign): Promise<string> {
  const isCircle = design.shape === "circle";
  const matW = design.widthCm;
  const matH = isCircle ? design.widthCm : design.heightCm;

  const w = Math.round(matW * PX_PER_CM);
  const h = Math.round(matH * PX_PER_CM);
  const edge = Math.round(EDGE_CM * PX_PER_CM);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unsupported");

  const carpet = getCarpetColor(design.carpetColorId);
  const edgeColor = getEdgeColor(design.edgeColorId);

  const outerRadius = isCircle
    ? Math.min(w, h) / 2
    : design.shape === "rounded"
      ? Math.min(w, h) * 0.09
      : 4;

  // Rubber edge
  matPath(ctx, 0, 0, w, h, outerRadius);
  ctx.fillStyle = edgeColor.hex;
  ctx.fill();

  // Carpet surface — also the clip for everything printed onto it
  const innerRadius = isCircle
    ? Math.min(w, h) / 2 - edge
    : Math.max(2, outerRadius - edge * 0.6);
  matPath(ctx, edge, edge, w - edge * 2, h - edge * 2, innerRadius);
  ctx.fillStyle = carpet.hex;
  ctx.fill();

  ctx.save();
  matPath(ctx, edge, edge, w - edge * 2, h - edge * 2, innerRadius);
  ctx.clip();

  // Pile shading + speckle
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "rgba(255,255,255,0.08)");
  grad.addColorStop(1, "rgba(0,0,0,0.18)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.05;
  for (let i = 0; i < (w * h) / 220; i++) {
    const x = pseudoRandom(i * 2) * w;
    const y = pseudoRandom(i * 2 + 1) * h;
    ctx.fillStyle = i % 2 ? "#000" : "#fff";
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  ctx.globalAlpha = 1;

  // Elements are positioned relative to the inner carpet surface
  const innerX = edge;
  const innerY = edge;
  const innerW = w - edge * 2;
  const innerH = h - edge * 2;

  for (const el of design.elements) {
    if (el.hidden) continue;
    ctx.save();
    ctx.globalAlpha = el.opacity;
    ctx.translate(innerX + el.x * innerW, innerY + el.y * innerH);
    ctx.rotate((el.rotation * Math.PI) / 180);

    if (el.type === "image") {
      const img = await loadImage(el.dataUrl);
      const lw = el.w * innerW;
      const lh = lw / el.aspect;
      ctx.drawImage(img, -lw / 2, -lh / 2, lw, lh);
    } else if (el.type === "text") {
      drawText(ctx, el, innerH);
    } else {
      drawShape(ctx, el, innerW, innerH);
    }
    ctx.restore();
  }
  ctx.restore();

  return canvas.toDataURL("image/png");
}

/** Same render, as a JPEG — small enough to ride along with a form submission. */
export async function renderDesignJpeg(design: MatDesign, quality = 0.85) {
  const png = await renderDesignPng(design);
  const img = await loadImage(png);
  const maxW = 1200;
  const scale = Math.min(1, maxW / img.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

/**
 * next/font exposes its generated family through a CSS custom property, so
 * resolve any `var(--font-…)` before handing the stack to the canvas.
 */
function resolveFont(id: string): string {
  return fontStack(id).replace(/var\((--[\w-]+)\)/g, (_m, name) => {
    const resolved = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    return resolved || "sans-serif";
  });
}

function drawText(ctx: CanvasRenderingContext2D, el: TextElement, innerH: number) {
  const size = el.size * innerH;
  ctx.font = `${el.italic ? "italic " : ""}${el.bold ? "700" : "400"} ${size}px ${resolveFont(el.font)}`;
  ctx.fillStyle = el.color;
  ctx.textAlign = el.align;
  ctx.textBaseline = "middle";
  if ("letterSpacing" in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
      `${el.letterSpacing * size}px`;
  }
  const raw = el.uppercase ? el.content.toUpperCase() : el.content;
  const lines = raw.split("\n");
  const lineHeight = size * 1.15;
  const totalH = lineHeight * (lines.length - 1);
  lines.forEach((line, i) => {
    ctx.fillText(line, 0, -totalH / 2 + i * lineHeight);
  });
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  el: ShapeElement,
  innerW: number,
  innerH: number,
) {
  const sw = el.w * innerW;
  const sh = el.h * innerH;
  const strokeW = Math.max(2, Math.min(sw, sh) * 0.1);
  ctx.fillStyle = el.fill;
  ctx.strokeStyle = el.fill;
  ctx.lineWidth = strokeW;

  switch (el.shape) {
    case "rect":
    case "line":
      ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
      break;
    case "ellipse":
      ctx.beginPath();
      ctx.ellipse(0, 0, sw / 2, sh / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "frame":
      ctx.strokeRect(
        -sw / 2 + strokeW / 2,
        -sh / 2 + strokeW / 2,
        sw - strokeW,
        sh - strokeW,
      );
      break;
    case "ring":
      ctx.beginPath();
      ctx.ellipse(0, 0, (sw - strokeW) / 2, (sh - strokeW) / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case "star": {
      const path = new Path2D(STAR_PATH);
      ctx.save();
      ctx.translate(-sw / 2, -sh / 2);
      ctx.scale(sw / 100, sh / 100);
      ctx.fill(path);
      ctx.restore();
      break;
    }
  }
}

function matPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  if (r >= Math.min(w, h) / 2) {
    ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  } else {
    ctx.roundRect(x, y, w, h, r);
  }
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
