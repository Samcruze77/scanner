// PDF -> PowerPoint core: text grouping, PowerPoint's measured line layout, slide sizing, colour
// reading, picture restore, and a real .pptx written with pptxgenjs and read back.
// Run: npm run test:pptx
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  baselineOffset,
  buildDeck,
  commonPageSize,
  deckScale,
  deckTitle,
  fontFaceFor,
  groupBlocks,
  groupLines,
  isBlankWhite,
  isReadableText,
  itemPixelBox,
  restoreUnboxedText,
  spacingMultiple,
  textColorFromDiff,
} from "../../utils/convert/pdfToPptxCore.ts";

const require = createRequire(import.meta.url);
const PptxGenJS = require("pptxgenjs");
const JSZip = require("jszip");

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

const item = (str, x, baseline, o = {}) => ({
  str,
  x,
  baseline,
  width: o.width ?? str.length * 5.5,
  size: o.size ?? 11,
  bold: !!o.bold,
  italic: !!o.italic,
  fontName: o.fontName ?? "ABCDEF+ArialMT",
  family: o.family ?? "sans",
  color: o.color ?? "000000",
});

await check("font names map to the fonts PowerPoint knows", () => {
  assert.equal(fontFaceFor("ABCDEF+Arial-BoldMT", "sans"), "Arial");
  assert.equal(fontFaceFor("Helvetica", "sans"), "Arial");
  assert.equal(fontFaceFor("XYZABC+Calibri-Light", "sans"), "Calibri");
  assert.equal(fontFaceFor("TimesNewRomanPS-ItalicMT", "serif"), "Times New Roman");
  assert.equal(fontFaceFor("Courier", "mono"), "Courier New");
  assert.equal(fontFaceFor("Georgia,Bold", "serif"), "Georgia");
  assert.equal(fontFaceFor("SomeBrandFont-Regular", "serif"), "Times New Roman");
  assert.equal(fontFaceFor("SomeBrandFont-Regular", "sans"), "Arial");
  assert.equal(fontFaceFor("", "mono"), "Courier New");
});

await check("pieces on one baseline join into a line, with styles kept as runs", () => {
  const lines = groupLines([
    item("Revenue grew ", 72, 100),
    item("18%", 72 + 13 * 5.5, 100.2, { bold: true, color: "C00000" }),
    item(" year on year", 72 + 16 * 5.5, 100),
  ]);
  assert.equal(lines.length, 1);
  assert.deepEqual(lines[0].runs.map((r) => [r.text, r.bold, r.color]), [
    ["Revenue grew ", false, "000000"],
    ["18%", true, "C00000"],
    [" year on year", false, "000000"],
  ]);
  assert.equal(lines[0].face, "Arial");
});

await check("a small gap between pieces becomes one space, a wide one a new box", () => {
  const [joined] = groupLines([item("Hello", 72, 100, { width: 27.5 }), item("world", 72 + 27.5 + 3, 100)]);
  assert.equal(joined.runs.map((r) => r.text).join(""), "Hello world");
  // A bullet and its text, or table columns: separate boxes so each keeps its place.
  const parts = groupLines([item("•", 50, 100, { width: 4 }), item("Three new customers", 72, 100)]);
  assert.equal(parts.length, 2);
  assert.deepEqual(parts.map((l) => l.x), [50, 72]);
});

await check("a letter and its separate accent become one character", () => {
  const [line] = groupLines([item("accents é", 72, 100)]);
  assert.equal(line.runs[0].text, "accents é");
});

await check("left-aligned lines at an even pitch become one paragraph box", () => {
  const lines = groupLines([0, 1, 2, 3].map((i) => item(`Line ${i}`, 72, 100 + i * 12.65)));
  const blocks = groupBlocks(lines);
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0].lines.length, 4);
  assert.ok(Math.abs(blocks[0].pitch - 12.65) < 1e-9);
});

await check("a line off the even pitch starts a new box instead of drifting", () => {
  // Word alternates 12.60/12.72; within the 0.25 pt tolerance this stays one box...
  const even = groupBlocks(groupLines([100, 112.6, 125.32, 137.92, 150.64].map((y, i) => item(`L${i}`, 72, y))));
  assert.equal(even.length, 1);
  // A long paragraph with that alternation is still one box, fitted to every line.
  const ys = [100];
  for (let i = 1; i < 24; i++) ys.push(ys[i - 1] + (i % 2 ? 12.6 : 12.72));
  const long = groupBlocks(groupLines(ys.map((y, i) => item(`L${i}`, 72, y))));
  assert.equal(long.length, 1);
  assert.ok(long[0].lines.every((l, k) => Math.abs(long[0].firstBaseline + k * long[0].pitch - l.baseline) <= 0.25));
  // A steady extra 0.4 pt per line (real drift) is cut into boxes that each stay in place.
  const drift = groupBlocks(groupLines([0, 1, 2, 3, 4, 5].map((i) => item(`L${i}`, 72, 100 + i * 12 + (i > 2 ? (i - 2) * 0.4 : 0)))));
  assert.ok(drift.length > 1);
  for (const b of drift) assert.ok(b.lines.every((l, k) => Math.abs(b.firstBaseline + k * b.pitch - l.baseline) <= 0.25));
  // ...but a paragraph gap (an extra 4 pt) does not join the previous paragraph.
  const gap = groupBlocks(groupLines([100, 112.6, 125.2, 141.8, 154.4].map((y, i) => item(`L${i}`, 72, y))));
  assert.deepEqual(gap.map((b) => b.lines.length), [3, 2]);
});

await check("headings, other sizes and indented lines stay separate boxes", () => {
  const blocks = groupBlocks(
    groupLines([item("Title", 72, 60, { size: 24 }), item("Body one", 72, 90), item("Body two", 72, 103), item("Indented", 100, 116)]),
  );
  assert.deepEqual(blocks.map((b) => b.lines.length), [1, 2, 1]);
});

await check("line spacing as a multiple matches PowerPoint's measured layout", () => {
  // Real PowerPoint: single spacing is 1.2 x size; the first baseline was measured per font.
  assert.equal(spacingMultiple(11, 13.2), 1);
  assert.equal(spacingMultiple(10, 12.65), 1.0542);
  const measured = [
    // [face, size, multiple, first baseline in PowerPoint (pt)]
    ["Arial", 11, 1, 10.48],
    ["Arial", 11, 0.94, 9.63],
    ["Arial", 20, 1.06, 19.16],
    ["Calibri", 11, 1, 10.36],
    ["Calibri", 20, 0.91, 16.58],
    ["Times New Roman", 11, 1, 10.36],
    ["Courier New", 11, 1, 9.88],
    ["Courier New", 20, 0.88, 15.74],
  ];
  for (const [face, size, multiple, first] of measured) {
    const got = baselineOffset(face, size, multiple);
    assert.ok(Math.abs(got - first) < 0.25, `${face} ${size} x${multiple}: ${got.toFixed(2)} vs ${first}`);
  }
});

await check("slides take the page size, clamped to PowerPoint's limits", () => {
  assert.equal(deckScale(595, 842), 1 / 72);
  const poster = deckScale(72 * 100, 72 * 50);
  assert.ok(Math.abs(72 * 100 * poster - 56) < 1e-9);
  const label = deckScale(36, 72);
  assert.ok(Math.abs(36 * label - 1) < 1e-9);
  assert.deepEqual(commonPageSize([{ widthPt: 595, heightPt: 842 }, { widthPt: 842, heightPt: 595 }, { widthPt: 842.2, heightPt: 595.1 }]), { widthPt: 842, heightPt: 595, n: 2 });
});

await check("unreadable text stays in the picture", () => {
  assert.equal(isReadableText("Hello"), true);
  assert.equal(isReadableText("   "), false);
  assert.equal(isReadableText(""), false);
  assert.equal(isReadableText("��ab"), false);
  assert.equal(isReadableText("Price €5"), true);
});

// A tiny 20 x 10 picture: white, with a red "letter" at x 4-7 and a grey one at x 14-16.
function pictures() {
  const w = 20;
  const h = 10;
  const withText = new Uint8ClampedArray(w * h * 4).fill(255);
  const without = new Uint8ClampedArray(w * h * 4).fill(255);
  const paint = (data, x0, x1, rgb) => {
    for (let y = 2; y < 8; y++) for (let x = x0; x < x1; x++) data.set([...rgb, 255], (y * w + x) * 4);
  };
  paint(withText, 4, 8, [200, 0, 0]);
  paint(withText, 14, 17, [90, 90, 90]);
  return { w, withText, without };
}

await check("text colour is read from where the text was drawn", () => {
  const { w, withText, without } = pictures();
  assert.equal(textColorFromDiff(withText, without, w, { x0: 3, y0: 0, x1: 9, y1: 10 }), "C80000");
  assert.equal(textColorFromDiff(withText, without, w, { x0: 13, y0: 0, x1: 18, y1: 10 }), "5A5A5A");
  // Nothing drawn there: not text, so no text box.
  assert.equal(textColorFromDiff(withText, without, w, { x0: 9, y0: 0, x1: 13, y1: 10 }), null);
});

await check("text that doesn't become a box is put back into the picture", () => {
  const { w, withText, without } = pictures();
  const restored = restoreUnboxedText(withText, without, w, [{ x0: 3, y0: 0, x1: 9, y1: 10 }]);
  assert.equal(restored, 3 * 6);
  assert.deepEqual([...without.slice((5 * w + 15) * 4, (5 * w + 15) * 4 + 3)], [90, 90, 90]);
  assert.deepEqual([...without.slice((5 * w + 5) * 4, (5 * w + 5) * 4 + 3)], [255, 255, 255]);
  assert.equal(isBlankWhite(new Uint8ClampedArray(16).fill(255)), true);
  assert.equal(isBlankWhite(without), false);
});

await check("a piece's pixel area covers accents past its width", () => {
  const box = itemPixelBox({ x: 10, baseline: 20, width: 30, size: 10, italic: false }, 2);
  assert.ok(box.x1 >= (10 + 30 + 3) * 2);
  assert.ok(box.y0 <= (20 - 10) * 2 && box.y1 >= (20 + 3) * 2);
});

await check("deck title comes from the file name", () => {
  assert.equal(deckTitle("Q3 report.PDF"), "Q3 report");
  assert.equal(deckTitle(".pdf"), "Presentation");
});

await check("a real .pptx: slide size, backgrounds, text boxes, spacing", async () => {
  const png = "image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
  const jpg = "image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=";
  const body = groupBlocks(groupLines([0, 1, 2].map((i) => item(`Body line ${i}`, 72, 120 + i * 13.2))));
  const title = groupBlocks(groupLines([item("Quarterly review", 72, 80, { size: 28, bold: true, color: "1F3864", fontName: "Calibri-Bold" })]));
  const pages = [
    { widthPt: 720, heightPt: 405, background: png, blocks: [...title, ...body] },
    { widthPt: 720, heightPt: 405, background: jpg, blocks: [] },
    { widthPt: 720, heightPt: 405, background: null, blocks: body },
    // A portrait page in a landscape deck: scaled to fit and centred.
    { widthPt: 405, heightPt: 720, background: png, blocks: [] },
  ];
  const pptx = new PptxGenJS();
  buildDeck(pptx, pages, { title: "Quarterly review" });
  const zip = await JSZip.loadAsync(await pptx.write({ outputType: "nodebuffer" }));
  const presentation = await zip.file("ppt/presentation.xml").async("string");
  assert.match(presentation, /<p:sldSz cx="9144000" cy="5143500"/);
  const slides = Object.keys(zip.files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));
  assert.equal(slides.length, 4);

  const s1 = await zip.file("ppt/slides/slide1.xml").async("string");
  assert.match(s1, /<p:bg><p:bgPr><a:blipFill/);
  assert.match(s1, /Quarterly review/);
  assert.match(s1, /typeface="Calibri"/);
  assert.match(s1, /b="1"/);
  assert.match(s1, /srgbClr val="1F3864"/);
  assert.match(s1, /<a:spcPct val="100000"\/>/);
  assert.equal((s1.match(/Body line/g) ?? []).length, 3);
  // One box for the title and one for the three body lines.
  assert.equal((s1.match(/<p:sp>/g) ?? []).length, 2);

  const media = Object.keys(zip.files).filter((f) => f.startsWith("ppt/media/"));
  assert.ok(media.some((f) => f.endsWith(".png")) && media.some((f) => f.endsWith(".jpeg") || f.endsWith(".jpg")), media.join(", "));

  const s3 = await zip.file("ppt/slides/slide3.xml").async("string");
  assert.doesNotMatch(s3, /<p:bg>/);
  const s4 = await zip.file("ppt/slides/slide4.xml").async("string");
  assert.doesNotMatch(s4, /<p:bg>/);
  assert.match(s4, /<p:pic>/);

  const core = await zip.file("docProps/core.xml").async("string");
  assert.match(core, /<dc:title>Quarterly review<\/dc:title>/);
});

console.log(`\n${passed} checks passed`);
