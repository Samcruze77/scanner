// PDF -> PowerPoint: the parts that don't need a browser, so they can be tested in Node.
//
// Each PDF page becomes one slide. The page's artwork (shapes, table lines, shading, photos) is a
// picture behind the slide, drawn with the text left out (pdfToPptx.ts does the drawing), and the
// text is put back on top as real, editable PowerPoint text boxes at the same place, size, weight
// and colour. This module turns the page's positioned text into those text boxes and writes the
// .pptx with pptxgenjs.
//
// All positions here are in PDF points (1/72 inch) measured from the page's top-left corner.

export const MAX_PDF_TO_PPTX_PAGES = 100;

// PowerPoint's own limits for the slide size, in inches.
const MIN_SLIDE_IN = 1;
const MAX_SLIDE_IN = 56;

export type PptxMode = "editable" | "picture";
export type FontFamilyKind = "sans" | "serif" | "mono";

// One piece of text as PDF.js reports it, already turned upright and into top-left points.
export interface PageTextItem {
  str: string;
  x: number;
  // The baseline, from the top of the page.
  baseline: number;
  width: number;
  size: number;
  bold: boolean;
  italic: boolean;
  // The font's own name, e.g. "ABCDEF+Arial-BoldMT" (may be empty).
  fontName: string;
  family: FontFamilyKind;
  // "RRGGBB".
  color: string;
}

export interface TextRun {
  text: string;
  bold: boolean;
  italic: boolean;
  color: string;
}

// A run of text on one baseline that belongs together (a table cell or a column is its own line).
export interface TextLine {
  x: number;
  baseline: number;
  width: number;
  size: number;
  face: string;
  runs: TextRun[];
}

// One text box: one line, or several left-aligned lines of a paragraph at an even pitch.
export interface TextBlock {
  x: number;
  firstBaseline: number;
  // Distance between baselines in the block (for a single line, a normal 1.2 x size).
  pitch: number;
  size: number;
  face: string;
  width: number;
  lines: TextLine[];
}

export interface SlidePage {
  widthPt: number;
  heightPt: number;
  // "image/png;base64,..." or "image/jpeg;base64,...", or null for a plain white page.
  background: string | null;
  blocks: TextBlock[];
}

// ---- fonts -----------------------------------------------------------------------------------------

// Fonts that come with Windows, macOS or Office, under the name PowerPoint knows them by. A PDF
// font whose name matches one of these keeps it; anything else gets the closest common font.
const KNOWN_FACES: [RegExp, string][] = [
  [/^(arial|helvetica|arialmt|liberationsans|nimbussans)/, "Arial"],
  [/^arialnarrow/, "Arial Narrow"],
  [/^calibri/, "Calibri"],
  [/^cambria/, "Cambria"],
  [/^candara/, "Candara"],
  [/^consolas/, "Consolas"],
  [/^constantia/, "Constantia"],
  [/^corbel/, "Corbel"],
  [/^aptos/, "Aptos"],
  [/^(timesnewroman|times|liberationserif|nimbusroman|tinos)/, "Times New Roman"],
  [/^georgia/, "Georgia"],
  [/^garamond|^ebgaramond/, "Garamond"],
  [/^bookantiqua|^palatino/, "Palatino Linotype"],
  [/^verdana/, "Verdana"],
  [/^tahoma/, "Tahoma"],
  [/^trebuchet/, "Trebuchet MS"],
  [/^segoeui/, "Segoe UI"],
  [/^centurygothic/, "Century Gothic"],
  [/^gillsans/, "Gill Sans MT"],
  [/^lucidaconsole/, "Lucida Console"],
  [/^lucidasans/, "Lucida Sans"],
  [/^comicsans/, "Comic Sans MS"],
  [/^impact/, "Impact"],
  [/^(couriernew|courier|liberationmono|nimbusmono|cousine)/, "Courier New"],
];

const FALLBACK_FACE: Record<FontFamilyKind, string> = { sans: "Arial", serif: "Times New Roman", mono: "Courier New" };

// "ABCDEF+Arial-BoldMT" -> "Arial"; unknown fonts -> Arial, Times New Roman or Courier New by kind.
export function fontFaceFor(fontName: string, family: FontFamilyKind): string {
  const bare = fontName
    .replace(/^[A-Z]{6}\+/, "")
    .toLowerCase()
    .replace(/[\s_-]+/g, "")
    .replace(/,.*$/, "");
  for (const [pattern, face] of KNOWN_FACES) if (pattern.test(bare)) return face;
  return FALLBACK_FACE[family];
}

// How PowerPoint lays out lines, measured in real PowerPoint (export to PDF, then read back).
// Exact line spacing ("exactly 12.6 pt") is rounded to whole points, so over a paragraph the lines
// drift; spacing as a multiple of single spacing is not rounded. Single spacing is 1.2 x the font
// size in every font tried (Arial, Times New Roman, Calibri, Courier New), so a multiple of
// pitch / (1.2 x size) gives the PDF's exact pitch.
export const SINGLE_SPACING = 1.2;

export function spacingMultiple(size: number, pitch: number): number {
  return Math.round((pitch / (SINGLE_SPACING * size)) * 10000) / 10000;
}

// The part of single spacing that sits below the baseline, per font, when lines are at or under
// single spacing (fitted to the measurements; other fonts use Arial's).
const BELOW_BASELINE: Record<string, number> = {
  "Times New Roman": 0.256,
  Calibri: 0.262,
  "Courier New": 0.302,
};

// Where PowerPoint puts the first baseline below the top of a text box with no inner margin, for a
// given font, size and line-spacing multiple: within about 0.1 pt in the measurements.
export function baselineOffset(face: string, size: number, multiple: number): number {
  if (multiple > 1) return 0.905 * multiple * size;
  const below = BELOW_BASELINE[face] ?? 0.253;
  return Math.max(0.9 * multiple, SINGLE_SPACING * multiple - below) * size;
}

// ---- grouping text ------------------------------------------------------------------------------

// A gap wider than this (in font sizes) between two pieces on one baseline starts a new text box.
// A joined gap becomes one space (about a quarter of the size), so anything much wider (a bullet
// and its text, table columns, tab stops) would pull the rest of the line to the left.
const COLUMN_GAP = 0.55;
// A gap wider than this (but not a column gap) gets a space when neither side has one.
const WORD_GAP = 0.2;

function sameStyle(a: TextRun, b: TextRun): boolean {
  return a.bold === b.bold && a.italic === b.italic && a.color === b.color;
}

function pushRun(runs: TextRun[], run: TextRun): void {
  const last = runs[runs.length - 1];
  if (last && sameStyle(last, run)) last.text += run.text;
  else runs.push({ ...run });
}

// Groups pieces into lines: same baseline (within a third of the size), left to right, split at
// column-sized gaps. Lines come out top to bottom, then left to right.
export function groupLines(items: PageTextItem[]): TextLine[] {
  const usable = items.filter((i) => i.str.length > 0 && i.size >= 1 && Number.isFinite(i.x) && Number.isFinite(i.baseline));
  const sorted = [...usable].sort((a, b) => a.baseline - b.baseline || a.x - b.x);
  const rows: PageTextItem[][] = [];
  for (const item of sorted) {
    const row = rows[rows.length - 1];
    if (row && Math.abs(row[0].baseline - item.baseline) <= Math.max(row[0].size, item.size) * 0.33) row.push(item);
    else rows.push([item]);
  }

  const lines: TextLine[] = [];
  for (const row of rows) {
    row.sort((a, b) => a.x - b.x);
    let current: { items: PageTextItem[]; end: number } | null = null;
    const segments: PageTextItem[][] = [];
    for (const item of row) {
      const size = Math.max(item.size, current?.items[0].size ?? 0);
      if (current && item.x - current.end <= COLUMN_GAP * size) {
        current.items.push(item);
        current.end = Math.max(current.end, item.x + item.width);
      } else {
        current = { items: [item], end: item.x + item.width };
        segments.push(current.items);
      }
    }
    for (const segment of segments) {
      const runs: TextRun[] = [];
      let end = -Infinity;
      for (const item of segment) {
        const prev = runs[runs.length - 1];
        const gap = item.x - end;
        if (prev && gap > WORD_GAP * item.size && !/\s$/.test(prev.text) && !/^\s/.test(item.str)) {
          pushRun(runs, { text: " ", bold: prev.bold, italic: prev.italic, color: prev.color });
        }
        pushRun(runs, { text: item.str, bold: item.bold, italic: item.italic, color: item.color });
        end = Math.max(end, item.x + item.width);
      }
      // A letter and its accent can come as two characters ("e" + U+0301); PowerPoint draws those
      // badly, so they are joined into the single accented letter. Trailing/leading spaces would
      // shift nothing but look odd when the box is edited.
      for (const run of runs) run.text = run.text.normalize("NFC");
      if (runs.length) {
        runs[0].text = runs[0].text.replace(/^\s+/, "");
        runs[runs.length - 1].text = runs[runs.length - 1].text.replace(/\s+$/, "");
      }
      const text = runs.map((r) => r.text).join("");
      if (!text.trim()) continue;
      // The most-used size and font in the line decide the box's.
      const bySize = new Map<number, number>();
      const byFace = new Map<string, number>();
      for (const item of segment) {
        const n = item.str.trim().length;
        const s = Math.round(item.size * 2) / 2;
        bySize.set(s, (bySize.get(s) ?? 0) + n);
        const face = fontFaceFor(item.fontName, item.family);
        byFace.set(face, (byFace.get(face) ?? 0) + n);
      }
      const top = <T>(m: Map<T, number>) => [...m.entries()].sort((a, b) => b[1] - a[1])[0][0];
      const first = segment[0];
      lines.push({
        x: first.x,
        baseline: segment.reduce((sum, i) => sum + i.baseline, 0) / segment.length,
        width: end - first.x,
        size: top(bySize),
        face: top(byFace),
        runs: runs.filter((r) => r.text.length > 0),
      });
    }
  }
  return lines;
}

// Joins lines into paragraph boxes where that keeps every line exactly in place: the same font and
// size, the same left edge, and the same distance between baselines. Anything else (centred or
// right-aligned lines, table cells, headings) stays a box of its own, which also keeps it in place.
export function groupBlocks(lines: TextLine[]): TextBlock[] {
  const blocks: TextBlock[] = [];
  const ordered = [...lines].sort((a, b) => a.baseline - b.baseline || a.x - b.x);
  for (const line of ordered) {
    let joined = false;
    for (let i = blocks.length - 1; i >= 0 && !joined; i--) {
      const block = blocks[i];
      const last = block.lines[block.lines.length - 1];
      const gap = line.baseline - last.baseline;
      if (gap <= 0) continue;
      if (gap > 2.2 * block.size) continue;
      if (line.face !== block.face || Math.abs(line.size - block.size) > 0.05 * block.size) continue;
      if (Math.abs(line.x - block.x) > 0.5 * block.size) continue;
      if (gap < 0.95 * block.size) continue;
      // Every line of a box sits exactly one pitch below the one before, so a line only joins
      // when one even pitch (first to last line) still puts every line of the box within a
      // fraction of a point of where it was. Otherwise small differences add up over a long box
      // and the lower lines drift away. Word alternates e.g. 12.60/12.72 pt, which this allows.
      const pitch = (line.baseline - block.firstBaseline) / block.lines.length;
      const tolerance = Math.max(0.25, 0.02 * block.size);
      if (block.lines.length > 1 && Math.abs(pitch - block.pitch) > 0.08 * block.pitch) continue;
      if (block.lines.some((l, k) => Math.abs(block.firstBaseline + k * pitch - l.baseline) > tolerance)) continue;
      block.lines.push(line);
      block.pitch = pitch;
      block.width = Math.max(block.width, line.x - block.x + line.width);
      joined = true;
    }
    if (!joined) {
      blocks.push({ x: line.x, firstBaseline: line.baseline, pitch: 1.2 * line.size, size: line.size, face: line.face, width: line.width, lines: [line] });
    }
  }
  return blocks;
}

// ---- slide size --------------------------------------------------------------------------------

// Inches per PDF point for the deck: 1/72 when the first page fits PowerPoint's slide-size limits,
// otherwise scaled so it does (a poster becomes 56 inches wide, a tiny label 1 inch).
export function deckScale(widthPt: number, heightPt: number): number {
  const w = widthPt / 72;
  const h = heightPt / 72;
  let k = 1 / 72;
  const longest = Math.max(w, h);
  const shortest = Math.min(w, h);
  if (longest > MAX_SLIDE_IN) k *= MAX_SLIDE_IN / longest;
  else if (shortest < MIN_SLIDE_IN) k *= Math.min(MIN_SLIDE_IN / shortest, MAX_SLIDE_IN / longest);
  return k;
}

// ---- writing the deck ----------------------------------------------------------------------------

// The parts of pptxgenjs used here, so a test can pass the real library in Node.
interface PptxSlideLike {
  background?: { data?: string; path?: string; color?: string };
  addImage(options: Record<string, unknown>): unknown;
  addText(text: unknown, options: Record<string, unknown>): unknown;
}
interface PptxLike {
  title: string;
  author: string;
  company: string;
  layout: string;
  defineLayout(layout: { name: string; width: number; height: number }): void;
  addSlide(): PptxSlideLike;
}

const round = (n: number, places = 3) => Math.round(n * 10 ** places) / 10 ** places;

// The slide size is the most common page size (a deck has one), so a few odd pages are the ones
// scaled to fit, not the rest.
export function commonPageSize(pages: { widthPt: number; heightPt: number }[]): { widthPt: number; heightPt: number } {
  const counts = new Map<string, { widthPt: number; heightPt: number; n: number }>();
  for (const p of pages) {
    const key = `${Math.round(p.widthPt)}x${Math.round(p.heightPt)}`;
    const entry = counts.get(key) ?? { widthPt: p.widthPt, heightPt: p.heightPt, n: 0 };
    entry.n++;
    counts.set(key, entry);
  }
  // Map keeps insertion order, so a tie goes to the size that comes first.
  return [...counts.values()].reduce((best, e) => (e.n > best.n ? e : best));
}

export function buildDeck(pptx: PptxLike, pages: SlidePage[], options: { title: string }): void {
  if (pages.length === 0) throw new Error("no_pages");
  const size = commonPageSize(pages);
  const k = deckScale(size.widthPt, size.heightPt);
  const slideW = round(size.widthPt * k, 4);
  const slideH = round(size.heightPt * k, 4);
  pptx.defineLayout({ name: "PDF", width: slideW, height: slideH });
  pptx.layout = "PDF";
  pptx.title = options.title;
  pptx.author = "";
  pptx.company = "";

  for (const page of pages) {
    const slide = pptx.addSlide();
    // A page of a different size is scaled to fit the slide and centred.
    const fit = Math.min(slideW / (page.widthPt * k), slideH / (page.heightPt * k));
    const s = k * fit;
    const offsetX = (slideW - page.widthPt * s) / 2;
    const offsetY = (slideH - page.heightPt * s) / 2;
    const sameShape = Math.abs(offsetX) < 0.005 && Math.abs(offsetY) < 0.005;

    if (page.background) {
      // A full-slide background can't be moved by accident while editing the text on top.
      // pptxgenjs names a background's file from `path` (its data wins over the path).
      const file = page.background.startsWith("image/jpeg") ? "page.jpg" : "page.png";
      if (sameShape) slide.background = { data: page.background, path: file };
      else slide.addImage({ data: page.background, path: file, x: round(offsetX), y: round(offsetY), w: round(page.widthPt * s), h: round(page.heightPt * s) });
    }

    for (const block of page.blocks) {
      const pt = (v: number) => v * s * 72; // page points -> slide points
      const size = Math.max(1, Math.round(pt(block.size) * 10) / 10);
      const multiple = spacingMultiple(size, pt(block.pitch));
      const spacing = multiple * SINGLE_SPACING * size;
      const topPt = pt(block.firstBaseline) - baselineOffset(block.face, size, multiple);
      const runs = block.lines.flatMap((line, li) =>
        line.runs.map((run, ri) => ({
          text: run.text,
          options: {
            bold: run.bold || undefined,
            italic: run.italic || undefined,
            color: run.color,
            fontFace: block.face,
            fontSize: size,
            breakLine: ri === line.runs.length - 1 && li < block.lines.length - 1 ? true : undefined,
          },
        })),
      );
      // A little room on the right: the replacement font may be slightly wider than the PDF's.
      const width = pt(block.width) * 1.06 + size * 0.5;
      slide.addText(runs, {
        x: round(offsetX + topPtToIn(pt(block.x))),
        y: round(offsetY + topPtToIn(topPt)),
        w: round(topPtToIn(width)),
        h: round(topPtToIn(spacing * block.lines.length + size * 0.25)),
        margin: 0,
        valign: "top",
        align: "left",
        lineSpacingMultiple: multiple,
        paraSpaceBefore: 0,
        paraSpaceAfter: 0,
        fit: "none",
        wrap: false,
        fontFace: block.face,
        fontSize: size,
      });
    }
  }
}

function topPtToIn(points: number): number {
  return points / 72;
}

// ---- colour ----------------------------------------------------------------------------------------

// The colour of a piece of text, from the page drawn with and without its text: the pixels that
// changed the most are the inside of the letters. Returns null when nothing changed there (the
// text was not drawn as text, so it stays in the picture and no text box is made for it).
export function textColorFromDiff(withText: Uint8ClampedArray, withoutText: Uint8ClampedArray, imageWidth: number, box: { x0: number; y0: number; x1: number; y1: number }): string | null {
  const changed: { d: number; i: number }[] = [];
  const x0 = Math.max(0, Math.floor(box.x0));
  const x1 = Math.min(imageWidth, Math.ceil(box.x1));
  const rows = withText.length / 4 / imageWidth;
  const y0 = Math.max(0, Math.floor(box.y0));
  const y1 = Math.min(rows, Math.ceil(box.y1));
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * imageWidth + x) * 4;
      const d = Math.abs(withText[i] - withoutText[i]) + Math.abs(withText[i + 1] - withoutText[i + 1]) + Math.abs(withText[i + 2] - withoutText[i + 2]);
      if (d > 45) changed.push({ d, i });
    }
  }
  if (changed.length < 2) return null;
  changed.sort((a, b) => b.d - a.d);
  const core = changed.slice(0, Math.max(1, Math.ceil(changed.length * 0.3)));
  let r = 0;
  let g = 0;
  let b = 0;
  for (const { i } of core) {
    r += withText[i];
    g += withText[i + 1];
    b += withText[i + 2];
  }
  const hex = (v: number) => Math.round(v / core.length).toString(16).padStart(2, "0");
  return (hex(r) + hex(g) + hex(b)).toUpperCase();
}

// Text PDF.js could not turn into real characters (unmapped glyphs come out as private-use or
// replacement characters). It stays in the picture instead of becoming a box of nonsense.
export function isReadableText(str: string): boolean {
  const chars = [...str.replace(/\s+/g, "")];
  if (chars.length === 0) return false;
  const bad = chars.filter((c) => {
    const code = c.codePointAt(0) ?? 0;
    return c === "\uFFFD" || (code >= 0xe000 && code <= 0xf8ff) || code < 0x20;
  }).length;
  return bad <= chars.length * 0.2;
}

// The area a piece of text covers in the rendered picture (pixels), with room for accents and
// descenders: used to read its colour and to decide which pixels belong to it.
export function itemPixelBox(item: Pick<PageTextItem, "x" | "baseline" | "width" | "size" | "italic">, scale: number) {
  return {
    x0: item.x * scale - 1,
    // Accents and italic overhang can be drawn a little past the advance width.
    x1: (item.x + item.width + (item.italic ? 0.35 : 0.3) * item.size) * scale + 1,
    y0: (item.baseline - 1.05 * item.size) * scale - 1,
    y1: (item.baseline + 0.35 * item.size) * scale + 1,
  };
}

// The text-free picture is drawn with every piece of text left out. Text that is not becoming a
// text box (rotated, unreadable, drawn some other way) must stay visible, so every pixel the text
// changed outside the areas of the new text boxes is copied back from the full picture.
export function restoreUnboxedText(
  withText: Uint8ClampedArray,
  withoutText: Uint8ClampedArray,
  width: number,
  boxes: { x0: number; y0: number; x1: number; y1: number }[],
): number {
  const height = withText.length / 4 / width;
  const covered = new Uint8Array(width * height);
  for (const b of boxes) {
    const x0 = Math.max(0, Math.floor(b.x0));
    const x1 = Math.min(width, Math.ceil(b.x1));
    const y0 = Math.max(0, Math.floor(b.y0));
    const y1 = Math.min(height, Math.ceil(b.y1));
    for (let y = y0; y < y1; y++) covered.fill(1, y * width + x0, y * width + Math.max(x0, x1));
  }
  let restored = 0;
  for (let p = 0; p < covered.length; p++) {
    if (covered[p]) continue;
    const i = p * 4;
    if (withText[i] !== withoutText[i] || withText[i + 1] !== withoutText[i + 1] || withText[i + 2] !== withoutText[i + 2]) {
      withoutText[i] = withText[i];
      withoutText[i + 1] = withText[i + 1];
      withoutText[i + 2] = withText[i + 2];
      restored++;
    }
  }
  return restored;
}

// True when a picture is plain white (after the text is taken out, many pages are).
export function isBlankWhite(data: Uint8ClampedArray): boolean {
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) return false;
  }
  return true;
}

// "report.pdf" -> deck title "report".
export function deckTitle(fileName: string): string {
  return fileName.replace(/\.pdf$/i, "").trim() || "Presentation";
}
