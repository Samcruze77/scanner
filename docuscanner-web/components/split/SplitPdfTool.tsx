"use client";

// Split PDF. Choose a PDF, choose how to split it (every page, every N pages, your own ranges, or
// pages to extract into one file), then download one PDF or a ZIP of all the parts. Pages are
// copied as they are with pdf-lib (utils/split/splitPdf.ts), which loads only once a file is
// chosen. Nothing is uploaded.

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { FileDropzone } from "@/components/convert/FileDropzone";
import { ErrorBanner } from "@/components/scanner/ErrorBanner";
import { trackDocumentDownloaded, trackDocumentUploaded, trackError, trackFeatureUsed } from "@/utils/analytics/events";
import { formatBytes } from "@/utils/compress/types";
import { downloadBlob } from "@/utils/convert/download";
import { fileBaseName } from "@/utils/files/filename";
import { getUserPlan, isFeatureAvailable } from "@/utils/features/plans";
import { describePages, MAX_SPLIT_FILE_BYTES, MAX_SPLIT_PAGES, planSplit, type SplitMode } from "@/utils/split/splitCore";
import type { SplitErrorCode, SplitProgress, SplitResult, SplitSource } from "@/utils/split/splitPdf";

const RESULT_LIMIT = 50;

const MODES: { id: SplitMode; label: string; note: string }[] = [
  { id: "each", label: "Every page", note: "Each page becomes its own PDF." },
  { id: "every", label: "Every few pages", note: "Equal parts, for example 2 pages per file." },
  { id: "ranges", label: "Custom ranges", note: "One PDF for each range you type." },
  { id: "extract", label: "Extract pages", note: "Only the pages you pick, in one PDF." },
];

const ERRORS: Record<SplitErrorCode, string> = {
  split_too_large: `That PDF is bigger than ${MAX_SPLIT_FILE_BYTES / 1024 / 1024} MB, which is too big to split in a browser. Try a smaller file.`,
  split_too_many_pages: `That PDF has more than ${MAX_SPLIT_PAGES.toLocaleString("en-US")} pages, which is too many to split in a browser.`,
  split_password:
    "This PDF is password-protected or has editing restrictions, so its pages can't be copied into new files. Open it in a PDF reader, save an unprotected copy, and split that.",
  split_damaged: "Couldn't read that PDF. It may be damaged or not really a PDF.",
  split_no_pages: "That PDF has no pages to split.",
};

function loadSplitter() {
  return import("@/utils/split/splitPdf");
}

function isPdf(file: File): boolean {
  return file.type === "application/pdf" || /\.pdf$/i.test(file.name);
}

export function SplitPdfTool() {
  const { user } = useAuth();
  const available = isFeatureAvailable("edit.split", getUserPlan(user));

  const [file, setFile] = useState<File | null>(null);
  const [source, setSource] = useState<SplitSource | null>(null);
  const [reading, setReading] = useState(false);
  const [mode, setMode] = useState<SplitMode>("each");
  const [everyText, setEveryText] = useState("2");
  const [rangesText, setRangesText] = useState("");
  const [extractText, setExtractText] = useState("");
  const [progress, setProgress] = useState<SplitProgress | null>(null);
  const [results, setResults] = useState<SplitResult[] | null>(null);
  const [zipping, setZipping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const readIdRef = useRef(0);

  // Stop a split that is still running if the person leaves the page.
  useEffect(() => () => abortRef.current?.abort(), []);

  if (!available) {
    return <p className="text-sm text-zinc-500 dark:text-zinc-400">This tool isn&apos;t available on your plan.</p>;
  }

  const pageCount = source?.pageCount ?? 0;
  const baseName = file ? fileBaseName(file.name, "document") : "document";
  const value = mode === "every" ? everyText : mode === "ranges" ? rangesText : mode === "extract" ? extractText : "";
  // A text box that is still empty is not an error yet: the button just waits for it.
  const untouched = (mode === "ranges" || mode === "extract") && value.trim() === "";
  const plan = source && pageCount > 1 ? planSplit(mode, value, pageCount, baseName) : null;
  const planError = plan && "error" in plan && !untouched ? plan.error : null;
  const parts = plan && "parts" in plan ? plan.parts : null;
  const splitting = progress !== null;
  const busy = reading || splitting || zipping;

  function invalidate() {
    setResults(null);
    setError(null);
  }

  function reset() {
    readIdRef.current++;
    abortRef.current?.abort();
    setFile(null);
    setSource(null);
    setReading(false);
    setResults(null);
    setError(null);
    setMode("each");
    setEveryText("2");
    setRangesText("");
    setExtractText("");
  }

  async function handleFile(chosen: File) {
    reset();
    if (!isPdf(chosen)) {
      setError("That file isn't a PDF. Please choose a PDF file.");
      void trackError("split_pdf", "unsupported_file_type");
      return;
    }
    void trackDocumentUploaded(chosen.type || "application/pdf", chosen.size);
    setFile(chosen);
    setReading(true);
    const id = ++readIdRef.current;
    try {
      const { openForSplit, SplitError } = await loadSplitter();
      try {
        if (chosen.size > MAX_SPLIT_FILE_BYTES) throw new SplitError("split_too_large");
        const opened = await openForSplit(new Uint8Array(await chosen.arrayBuffer()));
        if (id !== readIdRef.current) return;
        setSource(opened);
        // A long PDF is more often cut into a few parts than into one file per page.
        if (opened.pageCount > 20) setMode("ranges");
      } catch (err) {
        if (id !== readIdRef.current) return;
        const code: SplitErrorCode = err instanceof SplitError ? err.code : "split_damaged";
        setError(ERRORS[code]);
        void trackError("split_pdf", code);
        setFile(null);
      }
    } catch {
      if (id !== readIdRef.current) return;
      setError("Couldn't load the PDF splitter. Check your connection and try again.");
      void trackError("split_pdf", "load_failed");
      setFile(null);
    } finally {
      if (id === readIdRef.current) setReading(false);
    }
  }

  async function handleSplit() {
    if (!source || !parts || busy) return;
    setError(null);
    setResults(null);
    const controller = new AbortController();
    abortRef.current = controller;
    setProgress({ done: 0, total: parts.length });
    try {
      const { splitPdf } = await loadSplitter();
      const made = await splitPdf(source, parts, { signal: controller.signal, onProgress: setProgress });
      setResults(made);
      void trackFeatureUsed("split_pdf", { mode, parts: made.length, pages: pageCount });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Couldn't split that PDF. Try again, or try fewer files at a time.");
      void trackError("split_pdf", err instanceof Error ? err.message.slice(0, 80) : "split_failed");
    } finally {
      abortRef.current = null;
      setProgress(null);
    }
  }

  function downloadOne(result: SplitResult) {
    downloadBlob(new Blob([result.bytes as BlobPart], { type: "application/pdf" }), result.fileName);
    void trackDocumentDownloaded("pdf");
  }

  async function handleDownloadAll() {
    if (!results || zipping) return;
    if (results.length === 1) {
      downloadOne(results[0]);
      return;
    }
    setZipping(true);
    try {
      const { zipParts } = await loadSplitter();
      downloadBlob(await zipParts(results), `${baseName}-split.zip`);
      void trackDocumentDownloaded("zip");
    } catch {
      setError("Couldn't make the ZIP file. Download the PDFs one at a time instead.");
      void trackError("split_pdf", "zip_failed");
    } finally {
      setZipping(false);
    }
  }

  const totalBytes = results?.reduce((sum, r) => sum + r.bytes.byteLength, 0) ?? 0;

  return (
    <div className="space-y-4">
      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          title="Choose a PDF"
          hint="or drop it here. Split it into several PDFs, or pull out the pages you need. Your file stays on your device."
          onFile={(chosen) => void handleFile(chosen)}
        />
      ) : (
        <>
          <div className="card flex flex-wrap items-center justify-between gap-2 p-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {reading ? "Reading the PDF…" : source ? `${pageCount} page${pageCount === 1 ? "" : "s"}, ${formatBytes(file.size)}` : ""}
              </p>
            </div>
            <button type="button" disabled={splitting || zipping} onClick={reset} className="btn btn-ghost">
              Choose a different file
            </button>
          </div>

          {source && pageCount === 1 && (
            <p role="status" className="notice notice-warning">
              This PDF has only 1 page, so there is nothing to split. Choose a PDF with more pages.
            </p>
          )}

          {source && pageCount > 1 && (
            <div className="space-y-4">
              <fieldset disabled={busy} className="space-y-2">
                <legend className="panel-title mb-1">How to split</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {MODES.map((m) => (
                    <label
                      key={m.id}
                      className="card flex min-h-11 cursor-pointer items-start gap-3 p-3 has-[:checked]:border-blue-600 has-[:checked]:bg-selected"
                    >
                      <input
                        type="radio"
                        name="split-mode"
                        value={m.id}
                        checked={mode === m.id}
                        onChange={() => {
                          setMode(m.id);
                          invalidate();
                        }}
                        className="mt-1"
                      />
                      <span className="text-sm">
                        <span className="font-semibold">{m.label}</span>
                        <span className="block text-zinc-600 dark:text-zinc-400">{m.note}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {mode === "every" && (
                <div className="space-y-1">
                  <label htmlFor="split-every" className="block text-sm font-medium">
                    Pages in each file
                  </label>
                  <input
                    id="split-every"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={pageCount - 1}
                    step={1}
                    disabled={busy}
                    value={everyText}
                    aria-invalid={planError ? true : undefined}
                    aria-describedby="split-help"
                    onChange={(e) => {
                      setEveryText(e.target.value);
                      invalidate();
                    }}
                    className="field max-w-32"
                  />
                </div>
              )}

              {(mode === "ranges" || mode === "extract") && (
                <div className="space-y-1">
                  <label htmlFor="split-ranges" className="block text-sm font-medium">
                    {mode === "ranges" ? "Page ranges (one PDF for each)" : "Pages to keep"}
                  </label>
                  <input
                    id="split-ranges"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    disabled={busy}
                    placeholder={
                      mode === "ranges"
                        ? `e.g. 1-${Math.min(3, pageCount - 1)}, ${Math.min(4, pageCount)}-${pageCount}`
                        : `e.g. 1, ${Math.min(3, pageCount)}-${pageCount}`
                    }
                    value={mode === "ranges" ? rangesText : extractText}
                    aria-invalid={planError ? true : undefined}
                    aria-describedby="split-help"
                    onChange={(e) => {
                      if (mode === "ranges") setRangesText(e.target.value);
                      else setExtractText(e.target.value);
                      invalidate();
                    }}
                    className="field max-w-80"
                  />
                </div>
              )}

              <p id="split-help" className={`text-sm ${planError ? "text-red-700 dark:text-red-400" : "text-zinc-600 dark:text-zinc-400"}`}>
                {planError ??
                  (parts
                    ? parts.length === 1
                      ? `1 PDF with page${parts[0].pages.length === 1 ? "" : "s"} ${describePages(parts[0].pages)}.`
                      : `${parts.length} PDFs: ${parts
                          .slice(0, 4)
                          .map((p) => `page${p.pages.length === 1 ? "" : "s"} ${describePages(p.pages)}`)
                          .join("; ")}${parts.length > 4 ? "; …" : ""}.`
                    : mode === "ranges"
                      ? `Type ranges separated by commas. Each range becomes its own PDF. This PDF has pages 1 to ${pageCount}.`
                      : `Type page numbers and ranges separated by commas. They are saved together as one PDF. This PDF has pages 1 to ${pageCount}.`)}
              </p>

              <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                {results ? (
                  <>
                    <button
                      type="button"
                      onClick={() => void handleDownloadAll()}
                      disabled={zipping}
                      data-assistant-id="split-download"
                      className="btn btn-primary"
                    >
                      {results.length === 1 ? "Download PDF" : zipping ? "Making the ZIP…" : `Download all (${results.length} PDFs, ZIP)`}
                    </button>
                    <button type="button" onClick={() => void handleSplit()} disabled={zipping} className="btn btn-secondary">
                      Split again
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleSplit()}
                    disabled={busy || !parts}
                    data-assistant-id="split-start"
                    className="btn btn-primary"
                  >
                    {splitting ? "Splitting…" : mode === "extract" ? "Extract pages" : "Split PDF"}
                  </button>
                )}
                {splitting && (
                  <>
                    <button type="button" onClick={() => abortRef.current?.abort()} className="btn btn-ghost">
                      Cancel
                    </button>
                    <p role="status" className="text-sm text-zinc-500 dark:text-zinc-400">
                      {progress && progress.done < progress.total ? `Making PDF ${progress.done + 1} of ${progress.total}…` : "Finishing…"}
                    </p>
                  </>
                )}
              </div>

              {results && (
                <div className="space-y-3">
                  <p role="status" className="notice notice-success">
                    Done: {results.length} PDF{results.length === 1 ? "" : "s"}, {formatBytes(totalBytes)} in total. Your original file is unchanged.
                  </p>
                  <ul aria-label="Split PDFs" className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                    {results.slice(0, RESULT_LIMIT).map((result) => (
                      <li key={result.fileName} className="flex items-center justify-between gap-3 px-3 py-1">
                        <span className="min-w-0 text-sm">
                          <span className="block truncate font-medium">{result.fileName}</span>
                          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                            {result.pages.length === 1 ? "Page" : "Pages"} {describePages(result.pages)}, {formatBytes(result.bytes.byteLength)}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => downloadOne(result)}
                          className="btn btn-ghost min-h-11 shrink-0 px-2"
                          aria-label={`Download ${result.fileName}`}
                        >
                          Download
                        </button>
                      </li>
                    ))}
                  </ul>
                  {results.length > RESULT_LIMIT && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Showing the first {RESULT_LIMIT}. All {results.length} PDFs are in the ZIP.
                    </p>
                  )}
                  {results.length > 1 && totalBytes > (file?.size ?? 0) * 1.2 && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      The parts add up to more than the original because each one carries its own copy of shared parts, such as fonts.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
