// Single place that decides which product capabilities a user can use. The UI
// asks `isFeatureAvailable(...)` instead of checking plans or flags itself, so
// activating Premium later is a change here (plus a real plan lookup in
// getUserPlan), not a hunt through components.
//
// Premium is NOT active. Every user is on "free", and any feature that needs
// a higher plan stays unavailable until PREMIUM_ENABLED is flipped.

import type { User } from "@supabase/supabase-js";

export type PlanId = "free" | "premium";

export type FeatureId =
  | "convert.image_to_pdf"
  | "convert.excel_to_pdf"
  | "convert.pdf_to_excel"
  | "convert.word_to_pdf"
  | "convert.pdf_to_word"
  | "convert.pdf_to_powerpoint"
  | "convert.pdf_to_image"
  | "edit.annotate"
  | "edit.sign"
  | "edit.image"
  | "edit.split"
  | "compress.pdf"
  | "compress.image"
  | "compress.word"
  | "compress.excel"
  | "protect.pdf"
  | "protect.docx"
  | "ocr.basic"
  | "ocr.advanced"
  | "ocr.batch"
  | "ocr.table_extraction"
  | "ai.document_understanding";

interface FeatureDefinition {
  // Lowest plan that includes the feature.
  minPlan: PlanId;
  // False until the capability is actually built, regardless of plan.
  implemented: boolean;
}

export const PREMIUM_ENABLED = false;

export const FEATURES: Record<FeatureId, FeatureDefinition> = {
  // Free: both run entirely in the browser (no server cost, files never leave
  // the device). PDF -> Excel reads digital PDFs with real columns; scanned
  // pages go through basic OCR and come out one line per row. Column detection
  // for scanned tables stays reserved as `ocr.table_extraction` below.
  // Image -> PDF is the scan workspace under another name: free, in the browser.
  "convert.image_to_pdf": { minPlan: "free", implemented: true },
  "convert.excel_to_pdf": { minPlan: "free", implemented: true },
  "convert.pdf_to_excel": { minPlan: "free", implemented: true },
  // Word conversions also run entirely in the browser and stay free.
  "convert.word_to_pdf": { minPlan: "free", implemented: true },
  "convert.pdf_to_word": { minPlan: "free", implemented: true },
  "convert.pdf_to_powerpoint": { minPlan: "free", implemented: true },
  // PDF pages to JPG / PNG images: rendered in the browser with PDF.js, free.
  "convert.pdf_to_image": { minPlan: "free", implemented: true },
  // Editing, signing and compression tools run in the browser and are free.
  // Signing (draw, type, upload) and the basic annotations are deliberately NOT
  // premium features. Login, where a tool asks for it, is separate from plans:
  // see `requiresAuth` in utils/tools/registry.ts.
  "edit.annotate": { minPlan: "free", implemented: true },
  "edit.sign": { minPlan: "free", implemented: true },
  "edit.image": { minPlan: "free", implemented: true },
  // Split PDF copies pages into new files with pdf-lib in the browser: free, no upload.
  "edit.split": { minPlan: "free", implemented: true },
  "compress.pdf": { minPlan: "free", implemented: true },
  "compress.image": { minPlan: "free", implemented: true },
  "compress.word": { minPlan: "free", implemented: true },
  "compress.excel": { minPlan: "free", implemented: true },
  // Protect PDF locks the file in the browser (AES-256), free and with no account.
  "protect.pdf": { minPlan: "free", implemented: true },
  // Password-protect Word, Excel and PowerPoint files (.docx, .xlsx, .pptx and the macro-enabled,
  // template and slide-show versions, plus Office "XML Document" files, which are converted to
  // the package they describe) with Office's own encryption (AES-256 Agile), in the browser.
  // This is the release switch for ALL the Office options (the feature id predates Excel and
  // PowerPoint and is kept so the existing environment variable keeps working). It is OFF unless the build sets
  // NEXT_PUBLIC_DOCX_PROTECTION_ENABLED=true, so it ships dark until someone has opened a
  // protected sample in real Microsoft Word (see tests/protect/README.md). Turning it off
  // again (unset the variable and redeploy) removes the Word option, the Word page, its
  // sitemap entry and its redirects, and leaves Protect PDF and every other tool untouched.
  "protect.docx": { minPlan: "free", implemented: process.env.NEXT_PUBLIC_DOCX_PROTECTION_ENABLED === "true" },
  // Free at launch: in-browser Tesseract, English, page-by-page.
  "ocr.basic": { minPlan: "free", implemented: true },
  // Reserved for the paid tier (~6-8 months post launch): higher-accuracy
  // models, more languages, layout-aware output.
  "ocr.advanced": { minPlan: "premium", implemented: false },
  "ocr.batch": { minPlan: "premium", implemented: false },
  "ocr.table_extraction": { minPlan: "premium", implemented: false },
  "ai.document_understanding": { minPlan: "premium", implemented: false },
};

// Every user is "free" until billing exists. This is UI gating only -- any
// future server-side paid capability must verify entitlement on the server.
export function getUserPlan(user: User | null): PlanId {
  void user;
  return "free";
}

export function isFeatureAvailable(feature: FeatureId, plan: PlanId): boolean {
  const definition = FEATURES[feature];
  if (!definition.implemented) return false;
  if (definition.minPlan === "free") return true;
  return PREMIUM_ENABLED && plan === "premium";
}
