// Split PDF, entirely in the browser: the chosen pages are copied, as they are, from the person's
// PDF into new PDF files with pdf-lib. Pages are not redrawn or re-compressed, so text stays
// selectable and pictures keep their quality. Nothing is uploaded.
//
// The tool loads this module only when a file is chosen, so pdf-lib is not part of the page's
// first download. Which pages go into which file is decided in splitCore.ts.

import { PDFDocument } from "pdf-lib";
import { MAX_SPLIT_FILE_BYTES, MAX_SPLIT_PAGES, type SplitPart } from "./splitCore";

export type SplitErrorCode = "split_too_large" | "split_too_many_pages" | "split_password" | "split_damaged" | "split_no_pages";

export class SplitError extends Error {
  readonly code: SplitErrorCode;
  constructor(code: SplitErrorCode) {
    super(code);
    this.name = "SplitError";
    this.code = code;
  }
}

export interface SplitSource {
  doc: PDFDocument;
  pageCount: number;
  title: string | undefined;
}

export interface SplitResult {
  pages: number[];
  fileName: string;
  bytes: Uint8Array;
}

export interface SplitProgress {
  done: number;
  total: number;
}

// Reads the PDF once. Throws SplitError for files that are too big or too long, password-protected
// or restricted (their contents are encrypted, so copied pages would be unreadable), or damaged.
export async function openForSplit(data: Uint8Array): Promise<SplitSource> {
  if (data.byteLength > MAX_SPLIT_FILE_BYTES) throw new SplitError("split_too_large");
  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(data, { ignoreEncryption: false, updateMetadata: false });
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    const message = err instanceof Error ? err.message : "";
    if (name === "EncryptedPDFError" || /encrypt/i.test(message)) throw new SplitError("split_password");
    throw new SplitError("split_damaged");
  }
  const pageCount = doc.getPageCount();
  if (pageCount < 1) throw new SplitError("split_no_pages");
  if (pageCount > MAX_SPLIT_PAGES) throw new SplitError("split_too_many_pages");
  let title: string | undefined;
  try {
    title = doc.getTitle() || undefined;
  } catch {
    title = undefined;
  }
  return { doc, pageCount, title };
}

function abortError(): DOMException {
  return new DOMException("The split was cancelled.", "AbortError");
}

// Makes one new PDF per part. Each part gets the original's title (when it has one) so a reader
// shows the same document name, and pdf-lib's own producer line is not added.
export async function splitPdf(
  source: SplitSource,
  parts: SplitPart[],
  options: { signal?: AbortSignal; onProgress?: (progress: SplitProgress) => void } = {},
): Promise<SplitResult[]> {
  const { signal, onProgress } = options;
  const results: SplitResult[] = [];
  onProgress?.({ done: 0, total: parts.length });
  for (const part of parts) {
    if (signal?.aborted) throw abortError();
    const out = await PDFDocument.create({ updateMetadata: false });
    const copied = await out.copyPages(source.doc, part.pages.map((n) => n - 1));
    for (const page of copied) out.addPage(page);
    if (source.title) out.setTitle(source.title);
    const bytes = await out.save();
    results.push({ pages: part.pages, fileName: part.fileName, bytes });
    onProgress?.({ done: results.length, total: parts.length });
    // Let the page repaint the progress and answer a Cancel between parts.
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  if (signal?.aborted) throw abortError();
  return results;
}

export async function zipParts(results: SplitResult[]): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  // PDFs are already compressed inside, so storing them is as small and much faster.
  for (const result of results) zip.file(result.fileName, result.bytes, { compression: "STORE" });
  return zip.generateAsync({ type: "blob", compression: "STORE", mimeType: "application/zip" });
}
