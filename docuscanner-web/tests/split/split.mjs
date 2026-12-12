// Split PDF (utils/split): the plan (which pages go into which file, and the file names) and the
// real split with pdf-lib, read back with an independent reader (PDF.js) to check that every file
// holds exactly the right pages, in order, with their own size, rotation and selectable text.
//   node --no-warnings --import ./tests/scanner/register.mjs tests/split/split.mjs

import assert from "node:assert/strict";
import { PDFDocument, StandardFonts, degrees } from "pdf-lib";
import { describePages, parseRangeGroups, partFileName, planSplit, MAX_SPLIT_PARTS } from "../../utils/split/splitCore.ts";
import { openForSplit, splitPdf, SplitError, zipParts } from "../../utils/split/splitPdf.ts";

const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
const { createRequire: makeRequire } = await import("node:module");
const { pathToFileURL } = await import("node:url");
const nodePath = await import("node:path");
const standardFontDataUrl = pathToFileURL(nodePath.join(nodePath.dirname(makeRequire(import.meta.url).resolve("pdfjs-dist/package.json")), "standard_fonts") + nodePath.sep).href;

let passed = 0;
let failed = 0;
async function check(name, fn) {
  try {
    await fn();
    passed++;
    console.log("  ok  ", name);
  } catch (e) {
    failed++;
    console.log("  FAIL", name, "\n       ", e.message.split("\n")[0]);
  }
}

const parts = (plan) => {
  assert.ok("parts" in plan, `expected parts, got error: ${plan.error}`);
  return plan.parts;
};
const err = (plan) => {
  assert.ok("error" in plan, "expected an error");
  return plan.error;
};

console.log("Plans");
await check("every page becomes its own file, named with padded numbers", () => {
  const p = parts(planSplit("each", "", 3, "report"));
  assert.deepEqual(p.map((x) => x.pages), [[1], [2], [3]]);
  assert.deepEqual(p.map((x) => x.fileName), ["report-page-01.pdf", "report-page-02.pdf", "report-page-03.pdf"]);
});
await check("padding follows the page count (120 pages -> 3 digits)", () => {
  assert.equal(partFileName("a", [7], 120), "a-page-007.pdf");
  assert.equal(partFileName("a", [4, 5, 6], 12), "a-pages-04-06.pdf");
  assert.equal(partFileName("a", [1, 3], 12), "a-selected-pages.pdf");
});
await check("every N pages, last file takes the rest", () => {
  const p = parts(planSplit("every", " 3 ", 8, "x"));
  assert.deepEqual(p.map((x) => x.pages), [[1, 2, 3], [4, 5, 6], [7, 8]]);
});
await check("every N: rejects 0, text, and N >= page count", () => {
  assert.match(err(planSplit("every", "0", 8, "x")), /at least 1/);
  assert.match(err(planSplit("every", "two", 8, "x")), /how many pages/);
  assert.match(err(planSplit("every", "8", 8, "x")), /from 1 to 7/);
  assert.match(err(planSplit("every", "1.5", 8, "x")), /how many pages/);
});
await check("custom ranges: one file per range, reversed range and en dash accepted, order kept", () => {
  const p = parts(planSplit("ranges", "5-6, 1–3 ; 4, 9-8", 9, "x"));
  assert.deepEqual(p.map((x) => x.pages), [[5, 6], [1, 2, 3], [4], [8, 9]]);
});
await check("custom ranges: same range twice gets a numbered name, not a clash", () => {
  const p = parts(planSplit("ranges", "1-2, 1-2", 4, "x"));
  assert.deepEqual(p.map((x) => x.fileName), ["x-pages-01-02.pdf", "x-pages-01-02 (2).pdf"]);
});
await check("custom ranges: out of range, junk and empty input are explained", () => {
  assert.match(err(planSplit("ranges", "1-12", 9, "x")), /pages 1 to 9/);
  assert.match(err(planSplit("ranges", "0", 9, "x")), /pages 1 to 9/);
  assert.match(err(planSplit("ranges", "1-3, abc", 9, "x")), /"abc" isn't a page number/);
  assert.match(err(planSplit("ranges", " , ", 9, "x")), /Enter the page ranges/);
});
await check("extract: one file, pages sorted and de-duplicated", () => {
  const p = parts(planSplit("extract", "7, 2-3, 3", 9, "x"));
  assert.equal(p.length, 1);
  assert.deepEqual(p[0].pages, [2, 3, 7]);
  assert.equal(p[0].fileName, "x-selected-pages.pdf");
  assert.equal(parts(planSplit("extract", "4-6", 9, "x"))[0].fileName, "x-pages-04-06.pdf");
});
await check("extract: choosing every page is refused", () => {
  assert.match(err(planSplit("extract", "1-4", 4, "x")), /all the pages/);
});
await check("too many parts is refused", () => {
  const many = Array.from({ length: MAX_SPLIT_PARTS + 1 }, () => "1").join(",");
  assert.match(err(planSplit("ranges", many, 3, "x")), /at most 500/);
});
await check("parseRangeGroups and describePages", () => {
  assert.deepEqual(parseRangeGroups("2-3", 5), { groups: [[2, 3]] });
  assert.equal(describePages([1, 2, 3, 5, 7, 8]), "1-3, 5, 7-8");
  assert.equal(describePages([4]), "4");
});

// ---- the real split ------------------------------------------------------------------------------

// Seven pages, each a different width so a page can be recognised by its size, page 3 turned 90
// degrees, and each carrying the text "Marker page N" so the text can be checked too.
async function makeSource({ title = "Quarterly report", pages = 7 } = {}) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let n = 1; n <= pages; n++) {
    const page = doc.addPage([300 + n * 10, 500]);
    page.drawText(`Marker page ${n}`, { x: 40, y: 400, size: 18, font });
    if (n === 3) page.setRotation(degrees(90));
  }
  if (title) doc.setTitle(title);
  return doc.save();
}

async function readBack(bytes) {
  const task = pdfjs.getDocument({ data: new Uint8Array(bytes), standardFontDataUrl, useSystemFonts: false, verbosity: 0 });
  const doc = await task.promise;
  const pages = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const [x0, y0, x1, y1] = page.view;
    const text = (await page.getTextContent()).items.map((i) => i.str).join(" ");
    pages.push({ width: Math.round(x1 - x0), rotate: page.rotate, text });
  }
  const { info } = await doc.getMetadata();
  await task.destroy();
  return { pages, title: info?.Title, producer: info?.Producer };
}

const sourceBytes = await makeSource();

console.log("Splitting real PDFs");
await check("custom ranges: each file has exactly its pages, sizes, rotation and text", async () => {
  const source = await openForSplit(sourceBytes);
  assert.equal(source.pageCount, 7);
  const plan = parts(planSplit("ranges", "1-3, 6, 4-5", 7, "q"));
  const progress = [];
  const results = await splitPdf(source, plan, { onProgress: (p) => progress.push(`${p.done}/${p.total}`) });
  assert.deepEqual(progress, ["0/3", "1/3", "2/3", "3/3"]);
  assert.deepEqual(results.map((r) => r.fileName), ["q-pages-01-03.pdf", "q-page-06.pdf", "q-pages-04-05.pdf"]);
  const expected = [[1, 2, 3], [6], [4, 5]];
  for (let i = 0; i < results.length; i++) {
    const back = await readBack(results[i].bytes);
    assert.equal(back.pages.length, expected[i].length, `${results[i].fileName} page count`);
    back.pages.forEach((page, j) => {
      const n = expected[i][j];
      assert.equal(page.width, 300 + n * 10, `${results[i].fileName} page ${j + 1} is source page ${n}`);
      assert.equal(page.rotate, n === 3 ? 90 : 0, `rotation of source page ${n}`);
      assert.match(page.text, new RegExp(`Marker page ${n}\\b`), `text of source page ${n} is selectable`);
    });
    assert.equal(back.title, "Quarterly report", "title carried over");
    assert.ok(!/pdf-lib/i.test(back.producer ?? ""), "no pdf-lib producer line added");
  }
});
await check("every page: 7 one-page files; extract: pages 2, 5, 7 in one file", async () => {
  const source = await openForSplit(sourceBytes);
  const each = await splitPdf(source, parts(planSplit("each", "", 7, "q")));
  assert.equal(each.length, 7);
  for (let n = 1; n <= 7; n++) assert.equal((await readBack(each[n - 1].bytes)).pages[0].width, 300 + n * 10);
  const [extract] = await splitPdf(source, parts(planSplit("extract", "7,2,5", 7, "q")));
  assert.deepEqual((await readBack(extract.bytes)).pages.map((p) => p.width), [320, 350, 370]);
});
await check("a PDF without a title gives parts without one", async () => {
  const source = await openForSplit(await makeSource({ title: null, pages: 2 }));
  assert.equal(source.title, undefined);
  const [first] = await splitPdf(source, parts(planSplit("each", "", 2, "q")));
  assert.ok(!(await readBack(first.bytes)).title);
});
await check("the original bytes are not changed by splitting", async () => {
  const copy = new Uint8Array(sourceBytes);
  const source = await openForSplit(copy);
  await splitPdf(source, parts(planSplit("each", "", 7, "q")));
  assert.deepEqual(copy, sourceBytes);
});
await check("cancel stops before the next file", async () => {
  const source = await openForSplit(sourceBytes);
  const controller = new AbortController();
  await assert.rejects(
    splitPdf(source, parts(planSplit("each", "", 7, "q")), {
      signal: controller.signal,
      onProgress: (p) => p.done === 2 && controller.abort(),
    }),
    (e) => e.name === "AbortError",
  );
});
await check("ZIP holds every part under its own name", async () => {
  const source = await openForSplit(sourceBytes);
  const results = await splitPdf(source, parts(planSplit("every", "3", 7, "q")));
  const blob = await zipParts(results);
  const { default: JSZip } = await import("jszip");
  const zip = await JSZip.loadAsync(await blob.arrayBuffer());
  assert.deepEqual(Object.keys(zip.files).sort(), ["q-page-07.pdf", "q-pages-01-03.pdf", "q-pages-04-06.pdf"]);
  const inner = await zip.file("q-pages-04-06.pdf").async("uint8array");
  assert.deepEqual((await readBack(inner)).pages.map((p) => p.width), [340, 350, 360]);
});

console.log("Files the splitter refuses");
await check("password-protected PDF -> split_password", async () => {
  // A real encrypted PDF made by the site's own Protect PDF code.
  const { protectPdf } = await import("../../utils/protect/protect.ts");
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const createModule = require("@neslinesli93/qpdf-wasm");
  const wasm = require.resolve("@neslinesli93/qpdf-wasm/dist/qpdf.wasm");
  const createQpdf = async () => createModule({ locateFile: () => wasm, noInitialRun: true });
  const { data: locked } = await protectPdf(sourceBytes, { password: "secret-123", allowPrint: true, allowCopy: true, allowEdit: false }, createQpdf);
  await assert.rejects(openForSplit(locked), (e) => e instanceof SplitError && e.code === "split_password");
});
await check("not a PDF / damaged -> split_damaged", async () => {
  await assert.rejects(openForSplit(new TextEncoder().encode("hello, this is not a pdf")), (e) => e instanceof SplitError && e.code === "split_damaged");
});
await check("over 100 MB -> split_too_large (checked before reading)", async () => {
  await assert.rejects(openForSplit(new Uint8Array(100 * 1024 * 1024 + 1)), (e) => e instanceof SplitError && e.code === "split_too_large");
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
