"use client";

import { useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { ErrorBanner } from "@/components/scanner/ErrorBanner";
import {
  trackConversionCompleted,
  trackConversionStarted,
  trackDocumentDownloaded,
  trackDocumentUploaded,
  trackError,
  trackFeatureUsed,
} from "@/utils/analytics/events";
import { formatBytes } from "@/utils/compress/types";
import type { PdfToPptxProgress, PdfToPptxResult, PptxMode } from "@/utils/convert/pdfToPptx";
import { downloadBlob, outputFilename } from "@/utils/convert/download";
import { getUserPlan, isFeatureAvailable } from "@/utils/features/plans";
import { isPdfFile, PdfError } from "@/utils/pdf/pdfjs";
import { pdfImportErrorMessage } from "@/utils/scanner/errorMessages";
import { FileDropzone } from "./FileDropzone";

const MODES: { id: PptxMode; label: string; note: string }[] = [
  {
    id: "editable",
    label: "Editable text",
    note: "Text becomes PowerPoint text boxes you can change. Pictures, shapes and lines stay as they are.",
  },
  {
    id: "picture",
    label: "Exact look",
    note: "Each slide is a picture of the page. Looks exactly like the PDF, but the text can't be edited.",
  },
];

function describePages(pages: number[]): string {
  return `${pages.length === 1 ? "Page" : "Pages"} ${pages.join(", ")}`;
}

function progressLabel(progress: PdfToPptxProgress): string {
  if (progress.phase === "building") return "Building the PowerPoint file…";
  return `Reading page ${progress.page} of ${progress.pageCount}…`;
}

export function PdfToPowerPointTool() {
  const { user } = useAuth();
  const plan = getUserPlan(user);
  const available = isFeatureAvailable("convert.pdf_to_powerpoint", plan);

  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<PptxMode>("editable");
  const [progress, setProgress] = useState<PdfToPptxProgress | null>(null);
  const [result, setResult] = useState<(PdfToPptxResult & { mode: PptxMode }) | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  if (!available) {
    return <p className="text-sm text-zinc-500 dark:text-zinc-400">This tool isn&apos;t available on your plan.</p>;
  }

  const converting = progress !== null;

  function handleFile(chosen: File) {
    setError(null);
    setResult(null);
    if (!isPdfFile(chosen)) {
      setError("That file isn't a PDF. Please choose a PDF file.");
      void trackError("pdf_to_powerpoint", "unsupported_file_type");
      return;
    }
    void trackDocumentUploaded(chosen.type || "application/pdf", chosen.size);
    setFile(chosen);
  }

  async function handleConvert() {
    if (!file || converting) return;
    setError(null);
    setResult(null);
    const controller = new AbortController();
    abortRef.current = controller;
    setProgress({ phase: "reading", page: 1, pageCount: 1 });

    const startedAt = Date.now();
    void trackConversionStarted("pdf_to_powerpoint");
    try {
      // PDF.js and the PowerPoint writer load only once a conversion starts.
      const { convertPdfToPptx } = await import("@/utils/convert/pdfToPptx");
      const converted = await convertPdfToPptx(file, { mode, signal: controller.signal, onProgress: setProgress });
      void trackConversionCompleted("pdf_to_powerpoint", Date.now() - startedAt);
      void trackFeatureUsed("pdf_to_powerpoint", { mode, pageCount: converted.pageCount });
      setResult({ ...converted, mode });
    } catch (err) {
      const cancelled = err instanceof DOMException && err.name === "AbortError";
      if (!cancelled) {
        if (err instanceof PdfError) {
          setError(
            err.code === "pdf_too_many_pages"
              ? "That PDF has more than 100 pages. Split it into smaller parts first, then convert each part."
              : pdfImportErrorMessage(err.code),
          );
          void trackError("pdf_to_powerpoint", err.code);
        } else {
          setError("Couldn't convert that PDF. Please try again.");
          void trackError("pdf_to_powerpoint", "conversion_failed");
        }
      }
    } finally {
      abortRef.current = null;
      setProgress(null);
    }
  }

  function handleDownload() {
    if (!result || !file) return;
    downloadBlob(result.blob, outputFilename(file.name, "pptx"));
    void trackDocumentDownloaded("pptx");
  }

  return (
    <div className="space-y-4">
      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      {!file ? (
        <FileDropzone
          accept="application/pdf,.pdf"
          title="Choose a PDF"
          hint="or drop it here. Your file stays on your device."
          onFile={handleFile}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 card p-3">
            <p className="min-w-0 truncate text-sm font-medium">{file.name}</p>
            <button
              type="button"
              disabled={converting}
              onClick={() => {
                setFile(null);
                setResult(null);
                setError(null);
              }}
              className="btn btn-ghost"
            >
              Choose a different file
            </button>
          </div>

          <fieldset disabled={converting} className="space-y-2">
            <legend className="panel-title mb-1">Slides</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {MODES.map((m) => (
                <label
                  key={m.id}
                  className="card flex min-h-11 cursor-pointer items-start gap-3 p-3 has-[:checked]:border-blue-600 has-[:checked]:bg-selected"
                >
                  <input
                    type="radio"
                    name="pptx-mode"
                    value={m.id}
                    checked={mode === m.id}
                    onChange={() => {
                      setMode(m.id);
                      setResult(null);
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

          {mode === "editable" && (
            <p role="note" className="text-sm text-zinc-600 dark:text-zinc-400">
              Each page becomes one slide. Text may use a similar font if the PDF&apos;s own font isn&apos;t on your
              computer, and text in scanned pages stays part of the picture.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            {result ? (
              <>
                <button
                  type="button"
                  onClick={handleDownload}
                  data-assistant-id="convert-download"
                  className="btn btn-primary"
                >
                  Download PowerPoint file
                </button>
                <button type="button" onClick={handleConvert} className="btn btn-secondary">
                  Convert again
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleConvert}
                disabled={converting}
                data-assistant-id="convert-start"
                className="btn btn-primary"
              >
                {converting ? "Converting…" : "Convert to PowerPoint"}
              </button>
            )}
            {converting && (
              <>
                <button type="button" onClick={() => abortRef.current?.abort()} className="btn btn-ghost">
                  Cancel
                </button>
                <p role="status" className="text-sm text-zinc-500 dark:text-zinc-400">
                  {progress ? progressLabel(progress) : ""}
                </p>
              </>
            )}
          </div>

          {result && (
            <div
              role="status"
              className="space-y-1 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
            >
              <p className="font-medium">
                Done: {result.pageCount} slide{result.pageCount === 1 ? "" : "s"}
                {result.mode === "editable"
                  ? ` with ${result.textBoxes} editable text box${result.textBoxes === 1 ? "" : "es"}`
                  : ""}{" "}
                ({formatBytes(result.blob.size)}).
              </p>
              {result.mode === "editable" && result.pictureOnlyPages.length > 0 && (
                <p>
                  {describePages(result.pictureOnlyPages)} had no selectable text (for example a scan), so{" "}
                  {result.pictureOnlyPages.length === 1 ? "it is" : "they are"} a picture only.
                </p>
              )}
              <p>Open the file in PowerPoint, Keynote or Google Slides and check it before you present it.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
