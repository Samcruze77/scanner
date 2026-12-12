// PDF -> PowerPoint in the real app: converts PDFs in Chrome, reads the downloaded .pptx back, and
// checks the errors, Cancel and the phone layout.
// Run against a running app: node --no-warnings --import ./tests/scanner/register.mjs tests/convert/pdf-to-powerpoint-browser.mjs http://localhost:3000
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { BASE, CHROME, chromium, newPage, saveDownload, visit, work } from "../audit/lib.mjs";
import { protectPdf } from "../../utils/protect/protect.ts";

const require = createRequire(import.meta.url);
const JSZip = require("jszip");
const here = path.dirname(fileURLToPath(import.meta.url));
const corpus = path.join(here, "../audit/corpus");
const URL_PATH = "/convert/pdf-to-powerpoint";

let passed = 0;
async function check(name, fn) {
  try {
    await fn();
    passed++;
    console.log("PASS", name);
  } catch (error) {
    console.log("FAIL", name);
    throw error;
  }
}

async function choose(page, file) {
  // Wait until the page is interactive, so the file input's handler is attached.
  await page.waitForLoadState("load");
  // The live site's ads and analytics may never let the network go quiet, so don't wait forever.
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await page.locator('input[type="file"]').first().setInputFiles(file);
}

async function convert(page, file, mode = "editable") {
  await choose(page, file);
  if (mode === "picture") await page.getByLabel(/Exact look/).check();
  await page.getByRole("button", { name: "Convert to PowerPoint" }).click();
  const status = page.getByRole("status").filter({ hasText: "Done:" });
  await status.waitFor({ timeout: 180000 });
  const { file: saved, suggested } = await saveDownload(page, () => page.getByRole("button", { name: "Download PowerPoint file" }).click(), path.basename(file, ".pdf") + "-" + mode + ".pptx");
  const text = (await status.innerText()).replace(/\s+/g, " ");
  await page.getByRole("button", { name: "Choose a different file" }).click();
  return { saved, suggested, text, zip: await JSZip.loadAsync(fs.readFileSync(saved)) };
}

const slideXml = async (zip, n) => zip.file(`ppt/slides/slide${n}.xml`).async("string");
const media = (zip) => Object.keys(zip.files).filter((f) => f.startsWith("ppt/media/") && !f.endsWith("/"));

const browser = await chromium.launch({ executablePath: CHROME });
try {
  const { page } = await newPage(browser);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await visit(page, URL_PATH);

  await check("a text PDF becomes slides with editable text and no leftover text in the pictures", async () => {
    const { suggested, text, zip } = await convert(page, path.join(corpus, "text.pdf"));
    assert.equal(suggested, "text.pptx");
    assert.match(text, /Done: \d+ slides? with \d+ editable text box/);
    const s1 = await slideXml(zip, 1);
    assert.match(s1, /TXT-P1-L01 The quick brown fox jumps over the lazy dog 0123456789/);
    assert.match(s1, /<a:spcPct val="\d+"\/>/);
    // The page's table grid stays as the picture behind the text.
    assert.match(s1, /<p:bg>/);
    const presentation = await zip.file("ppt/presentation.xml").async("string");
    assert.match(presentation, /<p:sldSz cx="75\d{5}" cy="106\d{5}"/); // A4 portrait
  });

  await check("a page of plain text needs no picture, and accents aren't doubled", async () => {
    const { zip } = await convert(page, path.join(corpus, "document.word.pdf"));
    const s2 = await slideXml(zip, 2);
    assert.doesNotMatch(s2, /<p:bg>|<p:pic>/);
    assert.match(s2, /accents é</);
    assert.match(s2, /é ü\./);
    assert.doesNotMatch(s2, /é/);
    // Page 1 has a photo, kept as the slide's picture.
    assert.match(await slideXml(zip, 1), /<p:bg>/);
  });

  await check("pictures, shapes and colours stay as the slide picture, text on top", async () => {
    const { zip } = await convert(page, path.join(corpus, "rich.pdf"));
    const s1 = await slideXml(zip, 1);
    assert.match(s1, /<p:bg><p:bgPr><a:blipFill/);
    assert.match(s1, /RICH-P1 Edit-preservation fixture/);
    assert.ok(media(zip).length >= 2);
    // The landscape page sits centred on the portrait slide.
    assert.match(await slideXml(zip, 2), /<p:pic>/);
  });

  await check("a scanned page becomes a picture-only slide and says so", async () => {
    const { text, zip } = await convert(page, path.join(corpus, "scan.pdf"));
    assert.match(text, /Page 1 had no selectable text/);
    assert.doesNotMatch(await slideXml(zip, 1), /<p:sp>/);
    assert.equal(media(zip).length, 1);
  });

  await check("Exact look makes picture slides with no text boxes", async () => {
    const { text, zip } = await convert(page, path.join(corpus, "text.pdf"), "picture");
    assert.doesNotMatch(text, /editable/);
    assert.doesNotMatch(await slideXml(zip, 1), /<p:sp>/);
    assert.match(await slideXml(zip, 1), /<p:bg>/);
    await page.getByLabel(/Editable text/).check().catch(() => {});
  });

  await check("a file that isn't a PDF is refused", async () => {
    const notPdf = path.join(work, "notes.txt");
    fs.writeFileSync(notPdf, "hello");
    await choose(page, notPdf);
    await page.getByText("That file isn't a PDF. Please choose a PDF file.").waitFor();
  });

  await check("a password-protected PDF gets a clear message", async () => {
    const createModule = require("@neslinesli93/qpdf-wasm");
    const wasm = require.resolve("@neslinesli93/qpdf-wasm/dist/qpdf.wasm");
    const createQpdf = async () => createModule({ locateFile: () => wasm, noInitialRun: true });
    const { data } = await protectPdf(new Uint8Array(fs.readFileSync(path.join(corpus, "text.pdf"))), { password: "secret-123", allowPrint: true, allowCopy: true, allowEdit: false }, createQpdf);
    const locked = path.join(work, "locked.pdf");
    fs.writeFileSync(locked, data);
    await visit(page, URL_PATH);
    await choose(page, locked);
    await page.getByRole("button", { name: "Convert to PowerPoint" }).click();
    await page.getByText(/password/i).first().waitFor({ timeout: 30000 });
    await page.getByRole("button", { name: "Choose a different file" }).click();
  });

  await check("Cancel stops a conversion and leaves no download", async () => {
    await choose(page, path.join(corpus, "document.word.pdf"));
    await page.getByRole("button", { name: "Convert to PowerPoint" }).click();
    await page.getByRole("button", { name: "Cancel" }).click();
    await page.getByRole("button", { name: "Convert to PowerPoint" }).waitFor({ timeout: 30000 });
    assert.equal(await page.getByRole("button", { name: "Download PowerPoint file" }).count(), 0);
    // No error banner (Next.js keeps its own empty route announcer with the alert role).
    assert.equal(await page.locator(".notice-error").count(), 0);
  });

  await check("the phone layout has no sideways scrolling", async () => {
    const phone = await newPage(browser, { width: 375, height: 812 });
    await visit(phone.page, URL_PATH);
    await choose(phone.page, path.join(corpus, "text.pdf"));
    await phone.page.getByRole("button", { name: "Convert to PowerPoint" }).waitFor();
    const overflow = await phone.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `scrolls sideways by ${overflow}px`);
    await phone.page.screenshot({ path: path.join(work, "phone.png"), fullPage: false });
    await phone.context.close();
  });

  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
console.log(`\n${passed} checks passed against ${BASE} (files in ${work})`);
