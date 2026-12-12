"use client";

// PDF -> PowerPoint in the browser. Each page becomes one slide:
//  - "editable": the page is drawn twice with PDF.js, once as it is and once with its text left out.
//    The text-free drawing is the slide's picture (shapes, table lines, shading, photos stay exact)
//    and the text goes back on top as real PowerPoint text boxes (pdfToPptxCore.ts). Text that
//    can't become a text box (rotated, unreadable) is copied back into the picture, so nothing is
//    lost. A scanned page has no text, so it simply stays a picture.
//  - "picture": every slide is just the page as a picture, looking exactly like the PDF.
// Nothing leaves the device: PDF.js and pptxgenjs both run here.

import { openPdf, PdfError } from "@/utils/pdf/pdfjs";
import {
  buildDeck,
  deckTitle,
  groupBlocks,
  groupLines,
  isBlankWhite,
  isReadableText,
  itemPixelBox,
  MAX_PDF_TO_PPTX_PAGES,
  restoreUnboxedText,
  textColorFromDiff,
  type FontFamilyKind,
  type PageTextItem,
  type PptxMode,
  type SlidePage,
} from "./pdfToPptxCore";

export { MAX_PDF_TO_PPTX_PAGES };
export type { PptxMode };

// Long side of each slide picture, and a cap on its pixels (memory on phones).
const PICTURE_LONG_SIDE = 2000;
const MAX_PICTURE_PIXELS = 4_200_000;
const MAX_RENDER_SCALE = 4;
const PPTX_MIME = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

export interface PdfToPptxProgress {
  phase: "reading" | "building";
  page: number;
  pageCount: number;
}

export interface PdfToPptxOptions {
  mode: PptxMode;
  signal?: AbortSignal;
  onProgress?: (progress: PdfToPptxProgress) => void;
}

export interface PdfToPptxResult {
  blob: Blob;
  pageCount: number;
  textBoxes: number;
  // Pages that became a picture only (no text could be made editable: usually scans).
  pictureOnlyPages: number[];
}

interface PdfObjects {
  has(id: string): boolean;
  get(id: string): unknown;
}

interface FontInfo {
  name: string;
  bold: boolean;
  italic: boolean;
  family: FontFamilyKind;
}

const BOLD_NAME = /bold|black|heavy|semibold|demi/i;
const ITALIC_NAME = /italic|oblique/i;

function readFontInfo(objects: PdfObjects, fontName: string): FontInfo {
  let font: { name?: string; bold?: boolean; italic?: boolean; fallbackName?: string } | null = null;
  try {
    font = objects.has(fontName) ? (objects.get(fontName) as typeof font) : null;
  } catch {
    font = null;
  }
  const name = font?.name ?? "";
  const fallback = font?.fallbackName ?? "";
  return {
    name,
    bold: !!font?.bold || BOLD_NAME.test(name),
    italic: !!font?.italic || ITALIC_NAME.test(name),
    family: fallback === "serif" ? "serif" : fallback === "monospace" ? "mono" : "sans",
  };
}

type Matrix = [number, number, number, number, number, number];
const multiply = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

function cancelled(): DOMException {
  return new DOMException("Cancelled", "AbortError");
}

function newCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("canvas_unavailable");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  return { canvas, ctx };
}

// Mostly flat colour (documents, diagrams) compresses far better and sharper as PNG; photos as JPEG.
function encodePicture(canvas: HTMLCanvasElement, data: Uint8ClampedArray): string {
  let same = 0;
  let total = 0;
  for (let i = 4; i < data.length; i += 4 * 7) {
    total++;
    if (data[i] === data[i - 4] && data[i + 1] === data[i - 3] && data[i + 2] === data[i - 2]) same++;
  }
  const flat = total > 0 && same / total > 0.85;
  const url = flat ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.9);
  return url.replace(/^data:/, "");
}

async function readPage(
  doc: Awaited<ReturnType<typeof openPdf>>["doc"],
  pageNumber: number,
  mode: PptxMode,
): Promise<SlidePage> {
  const page = await doc.getPage(pageNumber);
  try {
    const viewport1 = page.getViewport({ scale: 1 });
    const longest = Math.max(viewport1.width, viewport1.height);
    let scale = Math.min(MAX_RENDER_SCALE, PICTURE_LONG_SIDE / longest);
    if (viewport1.width * viewport1.height * scale * scale > MAX_PICTURE_PIXELS) {
      scale = Math.sqrt(MAX_PICTURE_PIXELS / (viewport1.width * viewport1.height));
    }
    const viewport = page.getViewport({ scale });
    const width = Math.max(1, Math.round(viewport.width));
    const height = Math.max(1, Math.round(viewport.height));

    const full = newCanvas(width, height);
    await page.render({ canvas: full.canvas, canvasContext: full.ctx, viewport }).promise;

    if (mode === "picture") {
      const data = full.ctx.getImageData(0, 0, width, height).data;
      const background = encodePicture(full.canvas, data);
      full.canvas.width = full.canvas.height = 0;
      return { widthPt: viewport1.width, heightPt: viewport1.height, background, blocks: [] };
    }

    // The same page with no text drawn at all.
    const bare = newCanvas(width, height);
    const hide = bare.ctx as CanvasRenderingContext2D & { fillText: unknown; strokeText: unknown };
    hide.fillText = () => {};
    hide.strokeText = () => {};
    await page.render({ canvas: bare.canvas, canvasContext: bare.ctx, viewport }).promise;

    const withText = full.ctx.getImageData(0, 0, width, height);
    const withoutText = bare.ctx.getImageData(0, 0, width, height);
    full.canvas.width = full.canvas.height = 0;

    // Fonts are loaded by now (rendering needs them), so their real names and styles can be read.
    const content = await page.getTextContent();
    const fonts = new Map<string, FontInfo>();
    const items: PageTextItem[] = [];
    const boxes: ReturnType<typeof itemPixelBox>[] = [];
    const toTop = viewport1.transform as Matrix;
    // Whitespace-only pieces: PDF.js sometimes reports part of a word's drawing (an accented
    // letter, for one) under a neighbouring space, so a space next to a text box counts as part of it.
    const spaces: { x: number; baseline: number; width: number }[] = [];
    for (const raw of content.items) {
      if (!("str" in raw)) continue;
      const m = multiply(toTop, raw.transform as Matrix);
      // Only upright, left-to-right text becomes a text box; anything else stays in the picture.
      const upright = m[0] > 0 && m[3] < 0 && Math.abs(m[1]) < 1e-3 * m[0] && Math.abs(m[2]) < 1e-3 * Math.abs(m[3]);
      if (!upright || raw.width <= 0) continue;
      if (!raw.str.trim()) {
        spaces.push({ x: m[4], baseline: m[5], width: raw.width });
        continue;
      }
      if (!isReadableText(raw.str)) continue;
      if (raw.fontName && !fonts.has(raw.fontName)) fonts.set(raw.fontName, readFontInfo(page.commonObjs as unknown as PdfObjects, raw.fontName));
      const font = fonts.get(raw.fontName);
      const piece = { x: m[4], baseline: m[5], width: raw.width, size: Math.abs(m[3]), italic: !!font?.italic };
      if (piece.size < 1) continue;
      const box = itemPixelBox(piece, scale);
      // No change where the text should be: it wasn't drawn as text (or is hidden), so leave it be.
      const color = textColorFromDiff(withText.data, withoutText.data, width, box);
      if (!color) continue;
      boxes.push(box);
      items.push({ str: raw.str, ...piece, bold: !!font?.bold, fontName: font?.name ?? "", family: font?.family ?? "sans", color });
    }

    for (const space of spaces) {
      const next = items.find((i) => Math.abs(i.baseline - space.baseline) <= 0.33 * i.size && (Math.abs(i.x + i.width - space.x) <= 0.5 * i.size || Math.abs(space.x + space.width - i.x) <= 0.5 * i.size));
      if (next) boxes.push(itemPixelBox({ ...space, size: next.size, italic: next.italic }, scale));
    }

    restoreUnboxedText(withText.data, withoutText.data, width, boxes);
    let background: string | null = null;
    if (!isBlankWhite(withoutText.data)) {
      bare.ctx.putImageData(withoutText, 0, 0);
      background = encodePicture(bare.canvas, withoutText.data);
    }
    bare.canvas.width = bare.canvas.height = 0;

    return { widthPt: viewport1.width, heightPt: viewport1.height, background, blocks: groupBlocks(groupLines(items)) };
  } finally {
    page.cleanup();
  }
}

export async function convertPdfToPptx(file: File, options: PdfToPptxOptions): Promise<PdfToPptxResult> {
  const { doc, destroy } = await openPdf(file, { maxPages: MAX_PDF_TO_PPTX_PAGES });
  const pages: SlidePage[] = [];
  try {
    if (doc.numPages === 0) throw new PdfError("pdf_invalid");
    for (let n = 1; n <= doc.numPages; n++) {
      if (options.signal?.aborted) throw cancelled();
      options.onProgress?.({ phase: "reading", page: n, pageCount: doc.numPages });
      pages.push(await readPage(doc, n, options.mode));
      // Let the page repaint (progress, Cancel) between pages.
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  } finally {
    await destroy();
  }

  if (options.signal?.aborted) throw cancelled();
  options.onProgress?.({ phase: "building", page: pages.length, pageCount: pages.length });
  const { default: PptxGenJS } = await import("pptxgenjs");
  const pptx = new PptxGenJS();
  buildDeck(pptx as unknown as Parameters<typeof buildDeck>[0], pages, { title: deckTitle(file.name) });
  const written = (await pptx.write({ outputType: "blob", compression: true })) as Blob;
  const blob = new Blob([written], { type: PPTX_MIME });
  if (options.signal?.aborted) throw cancelled();

  return {
    blob,
    pageCount: pages.length,
    textBoxes: pages.reduce((n, p) => n + p.blocks.length, 0),
    pictureOnlyPages: options.mode === "editable" ? pages.flatMap((p, i) => (p.blocks.length === 0 ? [i + 1] : [])) : [],
  };
}
