// Split PDF: the choices that don't need a PDF library, so they can be tested in Node on their own.
// Turns what the person chose (every page, every N pages, their own ranges, or pages to extract)
// into the list of files to make, each with the pages it holds and its file name.
// The PDF work itself is in splitPdf.ts.

// The largest PDF the splitter opens. Splitting copies pages without drawing them, so it can take
// bigger and longer files than the tools that render pages; the whole file is still read into the
// browser's memory, so phones set the practical ceiling.
export const MAX_SPLIT_FILE_BYTES = 100 * 1024 * 1024;
export const MAX_SPLIT_PAGES = 2000;
// More parts than this is almost certainly a typo, and each part is a file in the ZIP.
export const MAX_SPLIT_PARTS = 500;

export type SplitMode = "each" | "every" | "ranges" | "extract";

export interface SplitPart {
  // 1-based page numbers, in the order they go into the new file.
  pages: number[];
  fileName: string;
}

export type SplitPlan = { parts: SplitPart[] } | { error: string };

const RANGE_RE = /^(\d+)\s*(?:[-–—]\s*(\d+))?$/;

function pageSpan(pageCount: number): string {
  return pageCount === 1 ? "This PDF has only 1 page." : `This PDF has pages 1 to ${pageCount}.`;
}

// "1-3, 4-6 ; 9" -> [[1,2,3],[4,5,6],[9]]. A reversed range ("6-4") is read as 4-6.
export function parseRangeGroups(input: string, pageCount: number): { groups: number[][] } | { error: string } {
  const groups: number[][] = [];
  for (const raw of input.split(/[,;]/)) {
    const part = raw.trim();
    if (part === "") continue;
    const match = RANGE_RE.exec(part);
    if (!match) return { error: `"${part}" isn't a page number or range. Use numbers like 1-3, 5.` };
    const a = Number(match[1]);
    const b = match[2] === undefined ? a : Number(match[2]);
    const [from, to] = a <= b ? [a, b] : [b, a];
    if (from < 1 || to > pageCount) return { error: pageSpan(pageCount) };
    groups.push(Array.from({ length: to - from + 1 }, (_, i) => from + i));
  }
  return { groups };
}

function pad(n: number, pageCount: number): string {
  return String(n).padStart(Math.max(2, String(pageCount).length), "0");
}

function isContiguous(pages: number[]): boolean {
  return pages.every((p, i) => i === 0 || p === pages[i - 1] + 1);
}

// "report", pages 4-6 of 12 -> "report-pages-04-06.pdf"; one page -> "report-page-07.pdf";
// pages that are not one run (extract mode) -> "report-selected-pages.pdf".
export function partFileName(baseName: string, pages: number[], pageCount: number): string {
  if (pages.length === 1) return `${baseName}-page-${pad(pages[0], pageCount)}.pdf`;
  if (isContiguous(pages)) return `${baseName}-pages-${pad(pages[0], pageCount)}-${pad(pages[pages.length - 1], pageCount)}.pdf`;
  return `${baseName}-selected-pages.pdf`;
}

// The same range typed twice would give two files with one name, and the second would replace the
// first in a ZIP or a Downloads folder: number the repeats instead ("...-04-06 (2).pdf").
function withUniqueNames(parts: SplitPart[]): SplitPart[] {
  const seen = new Map<string, number>();
  return parts.map((part) => {
    const count = (seen.get(part.fileName) ?? 0) + 1;
    seen.set(part.fileName, count);
    return count === 1 ? part : { ...part, fileName: part.fileName.replace(/\.pdf$/, ` (${count}).pdf`) };
  });
}

function toParts(groups: number[][], baseName: string, pageCount: number): SplitPlan {
  if (groups.length > MAX_SPLIT_PARTS) {
    return { error: `That makes ${groups.length} files. Split into at most ${MAX_SPLIT_PARTS} files at a time.` };
  }
  return { parts: withUniqueNames(groups.map((pages) => ({ pages, fileName: partFileName(baseName, pages, pageCount) }))) };
}

// Works out the files to make. `value` is the number of pages per file for "every", the ranges
// for "ranges" and "extract", and is ignored for "each".
export function planSplit(mode: SplitMode, value: string, pageCount: number, baseName: string): SplitPlan {
  if (pageCount < 1) return { error: "This PDF has no pages." };

  if (mode === "each") {
    return toParts(Array.from({ length: pageCount }, (_, i) => [i + 1]), baseName, pageCount);
  }

  if (mode === "every") {
    const text = value.trim();
    if (!/^\d+$/.test(text)) return { error: "Enter how many pages go in each file, for example 2." };
    const n = Number(text);
    if (n < 1) return { error: "Each file needs at least 1 page." };
    if (n >= pageCount) {
      return { error: pageCount === 1 ? "This PDF has only 1 page." : `This PDF has ${pageCount} pages, so choose a number from 1 to ${pageCount - 1}.` };
    }
    const groups: number[][] = [];
    for (let start = 1; start <= pageCount; start += n) {
      groups.push(Array.from({ length: Math.min(n, pageCount - start + 1) }, (_, i) => start + i));
    }
    return toParts(groups, baseName, pageCount);
  }

  const parsed = parseRangeGroups(value, pageCount);
  if ("error" in parsed) return parsed;
  if (parsed.groups.length === 0) {
    return { error: mode === "extract" ? "Enter the pages to keep, for example 1, 3, 5-7." : "Enter the page ranges, for example 1-3, 4-6." };
  }

  if (mode === "extract") {
    const pages = [...new Set(parsed.groups.flat())].sort((a, b) => a - b);
    if (pages.length === pageCount) return { error: "Those are all the pages of this PDF. Leave out the pages you don't want." };
    return toParts([pages], baseName, pageCount);
  }

  return toParts(parsed.groups, baseName, pageCount);
}

// "1, 2, 3, 5, 7, 8" -> "1-3, 5, 7-8": for describing a part in the result list.
export function describePages(pages: number[]): string {
  const runs: string[] = [];
  let start = pages[0];
  for (let i = 1; i <= pages.length; i++) {
    if (i < pages.length && pages[i] === pages[i - 1] + 1) continue;
    const end = pages[i - 1];
    runs.push(start === end ? String(start) : `${start}-${end}`);
    start = pages[i];
  }
  return runs.join(", ");
}
