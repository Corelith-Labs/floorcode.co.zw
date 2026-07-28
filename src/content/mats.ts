/**
 * Mat designer model + catalogue.
 *
 * Rates, sizes and rules are transcribed from
 * `information/FloorCode_Zimbabwe_Product_Price_Master_2026_Updated.xlsx`
 * (sheets "Product Master", "Mat Size Matrix" and "System Setup Notes",
 * prepared 2026-07-24).
 *
 * Pricing rule from the workbook: area = width × depth, price = area × rate.
 * Currency is USD; FloorCode Zimbabwe is not VAT registered, so no tax applies.
 */

export type MatShape = "rect" | "rounded" | "circle";

/* --------------------------------- pricing -------------------------------- */

export type Material = {
  id: string;
  /** SKU from the Product Master sheet. */
  sku: string;
  name: string;
  ratePerSqm: number;
  description: string;
  placement: string;
  leadTime: string;
  /** False for the plain mat, which is supplied without branding. */
  branding: boolean;
};

export const MATERIALS: Material[] = [
  {
    id: "berberpoint",
    sku: "MAT-BP920-BR",
    name: "Berberpoint 920",
    ratePerSqm: 125,
    description: "Indoor logo mat, logo cut and inlaid into the pile",
    placement: "Indoor / covered",
    leadTime: "3 working days after artwork approval",
    branding: true,
  },
  {
    id: "cushionfall",
    sku: "MAT-CF-BR",
    name: "Cushion Fall",
    ratePerSqm: 185,
    description: "All-weather logo mat for exposed entrances",
    placement: "Outdoor / exposed",
    leadTime: "3 working days after artwork approval",
    branding: true,
  },
  {
    id: "plain",
    sku: "MAT-PLAIN",
    name: "Plain Custom Mat",
    ratePerSqm: 100,
    description: "Custom-sized mat with no branding",
    placement: "Depends on material",
    leadTime: "3 working days",
    branding: false,
  },
];

export function getMaterial(id: string): Material {
  return MATERIALS.find((m) => m.id === id) ?? MATERIALS[0];
}

/** Standard sizes, from the "Mat Size Matrix" sheet (metres → cm). */
export type MatSizePreset = {
  id: string;
  label: string;
  widthCm: number;
  heightCm: number;
};

export const SIZE_PRESETS: MatSizePreset[] = [
  { id: "S-0808", label: "0.8 × 0.8", widthCm: 80, heightCm: 80 },
  { id: "S-1008", label: "1.0 × 0.8", widthCm: 100, heightCm: 80 },
  { id: "S-1010", label: "1.0 × 1.0", widthCm: 100, heightCm: 100 },
  { id: "S-1510", label: "1.5 × 1.0", widthCm: 150, heightCm: 100 },
  { id: "S-1512", label: "1.5 × 1.2", widthCm: 150, heightCm: 120 },
  { id: "S-1515", label: "1.5 × 1.5", widthCm: 150, heightCm: 150 },
  { id: "S-2010", label: "2.0 × 1.0", widthCm: 200, heightCm: 100 },
  { id: "S-2012", label: "2.0 × 1.2", widthCm: 200, heightCm: 120 },
  { id: "S-2015", label: "2.0 × 1.5", widthCm: 200, heightCm: 150 },
  { id: "S-3515", label: "3.5 × 1.5", widthCm: 350, heightCm: 150 },
];

export const MIN_DIM_CM = 40;
export const MAX_DIM_CM = 600;

/**
 * The workbook flags oversized, unusually detailed or multi-colour designs for
 * manual approval, so anything past this area is shown as indicative only.
 */
export const APPROVAL_AREA_SQM = 6;

/* --------------------------------- colours -------------------------------- */

export type CarpetColor = { id: string; name: string; hex: string; shade: string };

export const CARPET_COLORS: CarpetColor[] = [
  { id: "onyx", name: "Onyx", hex: "#1b1b1d", shade: "#0d0d0f" },
  { id: "graphite", name: "Graphite", hex: "#3d3f42", shade: "#2a2c2f" },
  { id: "pewter", name: "Pewter", hex: "#6d7076", shade: "#54575c" },
  { id: "silver", name: "Silver Birch", hex: "#a9aaa6", shade: "#8f918c" },
  { id: "espresso", name: "Espresso", hex: "#3b2c22", shade: "#291e17" },
  { id: "walnut", name: "Walnut", hex: "#5c4431", shade: "#453324" },
  { id: "camel", name: "Camel", hex: "#a07d4e", shade: "#84663d" },
  { id: "sand", name: "Sandstone", hex: "#c2ab84", shade: "#a8926c" },
  { id: "bordeaux", name: "Bordeaux", hex: "#5e1f28", shade: "#46171e" },
  { id: "crimson", name: "Crimson", hex: "#8e1f24", shade: "#6f181c" },
  { id: "terracotta", name: "Terracotta", hex: "#a75032", shade: "#8a4128" },
  { id: "marigold", name: "Marigold", hex: "#c98a1e", shade: "#a87217" },
  { id: "forest", name: "Forest", hex: "#1f3a2a", shade: "#152a1e" },
  { id: "emerald", name: "Emerald", hex: "#146d4a", shade: "#0e5439" },
  { id: "sage", name: "Sage", hex: "#7a8a6d", shade: "#647256" },
  { id: "midnight", name: "Midnight", hex: "#131c33", shade: "#0c1222" },
  { id: "royal", name: "Royal Blue", hex: "#1c3a7a", shade: "#142c5f" },
  { id: "petrol", name: "Petrol", hex: "#12454f", shade: "#0c333b" },
  { id: "plum", name: "Plum", hex: "#452038", shade: "#331729" },
  { id: "ivory", name: "Ivory", hex: "#e2d8c3", shade: "#cbbfa6" },
];

export type EdgeColor = { id: string; name: string; hex: string };

export const EDGE_COLORS: EdgeColor[] = [
  { id: "black", name: "Black", hex: "#141414" },
  { id: "anthracite", name: "Anthracite", hex: "#2e2e30" },
  { id: "brown", name: "Umber", hex: "#3a2b1f" },
  { id: "navy", name: "Navy", hex: "#151c2e" },
];

/** Artwork palette. Brand red leads, then a practical production spread. */
export const PRESET_COLORS = [
  "#ffffff",
  "#c7c7c7",
  "#1d1d1f",
  "#ff3131",
  "#c02128",
  "#e8b93a",
  "#f28c28",
  "#2f7d4f",
  "#1d7a46",
  "#2a6fb0",
  "#1e2a5a",
  "#7a3b8f",
];

/* --------------------------------- elements -------------------------------- */

export type ShapeKind = "rect" | "ellipse" | "line" | "frame" | "ring" | "star";

export const SHAPE_KINDS: { id: ShapeKind; name: string }[] = [
  { id: "rect", name: "Rectangle" },
  { id: "ellipse", name: "Ellipse" },
  { id: "line", name: "Line" },
  { id: "frame", name: "Frame" },
  { id: "ring", name: "Ring" },
  { id: "star", name: "Star" },
];

export const STAR_PATH =
  "M50 2 L61.8 35.5 L97 35.5 L68.5 57 L79.4 91 L50 70 L20.6 91 L31.5 57 L3 35.5 L38.2 35.5 Z";

type ElementBase = {
  id: string;
  /** Centre position as a fraction of the mat face (0–1). */
  x: number;
  y: number;
  rotation: number;
  opacity: number;
  hidden?: boolean;
  locked?: boolean;
};

export type ImageElement = ElementBase & {
  type: "image";
  dataUrl: string;
  fileName: string;
  aspect: number;
  /** Width as a fraction of the mat face width. */
  w: number;
};

export type TextAlign = "left" | "center" | "right";

export type TextElement = ElementBase & {
  type: "text";
  content: string;
  /** Font size as a fraction of the mat face height. */
  size: number;
  color: string;
  /** Key into FONT_STACKS. */
  font: string;
  bold: boolean;
  italic: boolean;
  uppercase: boolean;
  /** Letter spacing in em. */
  letterSpacing: number;
  align: TextAlign;
};

export type ShapeElement = ElementBase & {
  type: "shape";
  shape: ShapeKind;
  w: number;
  h: number;
  fill: string;
};

export type MatElement = ImageElement | TextElement | ShapeElement;

/** Typefaces offered for mat lettering — brand faces first. */
export const FONTS: { id: string; name: string; stack: string }[] = [
  { id: "display", name: "Questrial", stack: "var(--font-questrial), sans-serif" },
  { id: "sans", name: "Jost", stack: "var(--font-jost), sans-serif" },
  { id: "grotesk", name: "Helvetica / Arial", stack: "Arial, Helvetica, sans-serif" },
  { id: "serif", name: "Georgia", stack: "Georgia, 'Times New Roman', serif" },
  { id: "mono", name: "Monospace", stack: "'Courier New', monospace" },
];

export function fontStack(id: string): string {
  return (FONTS.find((f) => f.id === id) ?? FONTS[0]).stack;
}

export type MatDesign = {
  sizeId: string;
  widthCm: number;
  heightCm: number;
  shape: MatShape;
  materialId: string;
  carpetColorId: string;
  edgeColorId: string;
  elements: MatElement[];
};

export const DEFAULT_DESIGN: MatDesign = {
  sizeId: "S-1510",
  widthCm: 150,
  heightCm: 100,
  shape: "rect",
  materialId: "berberpoint",
  carpetColorId: "onyx",
  edgeColorId: "black",
  elements: [],
};

export function newId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function makeText(partial?: Partial<TextElement>): TextElement {
  return {
    id: newId(),
    type: "text",
    content: "Your text",
    x: 0.5,
    y: 0.5,
    rotation: 0,
    opacity: 1,
    size: 0.14,
    color: "#ffffff",
    font: "display",
    bold: false,
    italic: false,
    uppercase: true,
    letterSpacing: 0.06,
    align: "center",
    ...partial,
  };
}

export function makeShape(
  shape: ShapeKind,
  partial?: Partial<ShapeElement>,
): ShapeElement {
  const defaults: Record<ShapeKind, { w: number; h: number }> = {
    rect: { w: 0.3, h: 0.3 },
    ellipse: { w: 0.3, h: 0.42 },
    line: { w: 0.4, h: 0.012 },
    frame: { w: 0.6, h: 0.7 },
    ring: { w: 0.5, h: 0.7 },
    star: { w: 0.22, h: 0.31 },
  };
  return {
    id: newId(),
    type: "shape",
    shape,
    x: 0.5,
    y: 0.5,
    rotation: 0,
    opacity: 1,
    fill: "#ffffff",
    ...defaults[shape],
    ...partial,
  };
}

/* -------------------------------- templates ------------------------------- */

export type Template = {
  id: string;
  name: string;
  description: string;
  build: () => MatElement[];
};

export const TEMPLATES: Template[] = [
  {
    id: "classic",
    name: "Classic centre",
    description: "Company name with a tagline underneath",
    build: () => [
      makeText({ content: "YOUR COMPANY", y: 0.44, size: 0.16, letterSpacing: 0.06 }),
      makeText({
        content: "Harare, Zimbabwe",
        y: 0.64,
        size: 0.06,
        letterSpacing: 0.14,
      }),
    ],
  },
  {
    id: "framed",
    name: "Framed",
    description: "A keyline border around your name",
    build: () => [
      makeShape("frame", { w: 0.88, h: 0.82 }),
      makeText({ content: "YOUR COMPANY", y: 0.44, size: 0.1, letterSpacing: 0.08 }),
      makeText({
        content: "welcome",
        y: 0.6,
        size: 0.07,
        uppercase: false,
        italic: true,
        letterSpacing: 0.02,
      }),
    ],
  },
  {
    id: "badge",
    name: "Badge",
    description: "Circular crest with a star",
    build: () => [
      makeShape("ring", { w: 0.52, h: 0.74 }),
      makeText({ content: "YOUR", y: 0.42, size: 0.08, letterSpacing: 0.1 }),
      makeText({ content: "COMPANY", y: 0.53, size: 0.08, letterSpacing: 0.1 }),
      makeShape("star", { w: 0.05, h: 0.07, x: 0.5, y: 0.66 }),
    ],
  },
  {
    id: "welcome",
    name: "Big welcome",
    description: "A bold greeting with a divider",
    build: () => [
      makeText({ content: "WELCOME", y: 0.42, size: 0.2, letterSpacing: 0.04 }),
      makeShape("line", { w: 0.34, h: 0.012, y: 0.58 }),
      makeText({
        content: "Your Company",
        y: 0.68,
        size: 0.07,
        letterSpacing: 0.1,
      }),
    ],
  },
  {
    id: "logo-lockup",
    name: "Logo + name",
    description: "Space for your logo above a company name",
    build: () => [
      makeText({ content: "YOUR COMPANY", y: 0.74, size: 0.09, letterSpacing: 0.1 }),
      makeShape("line", { w: 0.26, h: 0.008, y: 0.64 }),
    ],
  },
];

/* --------------------------------- helpers -------------------------------- */

export function areaSqm(
  design: Pick<MatDesign, "widthCm" | "heightCm" | "shape">,
): number {
  const w = design.widthCm / 100;
  const h = design.heightCm / 100;
  if (design.shape === "circle") {
    const d = Math.min(w, h);
    return Math.PI * (d / 2) ** 2;
  }
  return w * h;
}

export function estimatePrice(design: MatDesign): number {
  // Rounded to 2dp — the workbook specifies 2-decimal price precision.
  return Math.round(areaSqm(design) * getMaterial(design.materialId).ratePerSqm * 100) / 100;
}

export function needsApproval(design: MatDesign): boolean {
  return areaSqm(design) > APPROVAL_AREA_SQM;
}

export function formatPrice(value: number): string {
  return `US$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getCarpetColor(id: string): CarpetColor {
  return CARPET_COLORS.find((c) => c.id === id) ?? CARPET_COLORS[0];
}

export function getEdgeColor(id: string): EdgeColor {
  return EDGE_COLORS.find((c) => c.id === id) ?? EDGE_COLORS[0];
}

export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Relative luminance (0–1) of a hex colour. */
export function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const chan = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return (
    0.2126 * chan((n >> 16) & 255) +
    0.7152 * chan((n >> 8) & 255) +
    0.0722 * chan(n & 255)
  );
}

/** WCAG contrast ratio between two hex colours. */
export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Human-readable spec, used for the quote email and the WhatsApp message. */
export function describeDesign(design: MatDesign, quantity = 1): string {
  const material = getMaterial(design.materialId);
  const carpet = getCarpetColor(design.carpetColorId);
  const edge = getEdgeColor(design.edgeColorId);
  const unit = estimatePrice(design);
  const texts = design.elements.filter((e) => e.type === "text") as TextElement[];
  const images = design.elements.filter((e) => e.type === "image") as ImageElement[];

  return [
    `Material: ${material.name} (${material.sku}) — ${formatPrice(material.ratePerSqm)}/m²`,
    design.shape === "circle"
      ? `Size: ⌀ ${design.widthCm} cm`
      : `Size: ${design.widthCm} × ${design.heightCm} cm (${design.shape === "rounded" ? "softened corners" : "square corners"})`,
    `Area: ${areaSqm(design).toFixed(3)} m²`,
    `Carpet colour: ${carpet.name}`,
    `Rubber edge: ${edge.name}`,
    images.length
      ? `Logo artwork: ${images.map((i) => i.fileName).join(", ")}`
      : "Logo artwork: none uploaded",
    texts.length
      ? `Lettering: ${texts.map((t) => `"${t.uppercase ? t.content.toUpperCase() : t.content}"`).join(", ")}`
      : "Lettering: none",
    `Quantity: ${quantity}`,
    `Indicative unit price: ${formatPrice(unit)}`,
    `Indicative total: ${formatPrice(unit * quantity)}`,
    `Lead time: ${material.leadTime}`,
    needsApproval(design)
      ? "NOTE: over 6 m² — requires manual approval before the price is confirmed."
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}
