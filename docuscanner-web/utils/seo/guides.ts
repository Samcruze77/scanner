// How-to guides. Each answers a question people genuinely search for, gives advice that
// helps whether or not they use PDFScanner, and ends at the tool that does the job.
// There are deliberately few: a guide is only added when there is a real workflow
// question to answer, never to catch another keyword.
//
// Product facts (limits, options) match the tools themselves; see utils/seo/landing.ts.

import { FEATURES } from "../features/plans";
import type { RelatedLink } from "./landing";

// The Word, Excel and PowerPoint protect pages exist only while that option is on.
const OFFICE_PROTECTION = FEATURES["protect.docx"].implemented;

export interface GuideSection {
  h2: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
  // Shown after the steps and bullets (paragraphs come before them).
  notes?: string[];
  // A comparison table, shown after the steps and bullets. The first cell of each row is its header.
  table?: { caption: string; head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string; // before the site-name template
  description: string;
  h1: string;
  intro: string;
  // ISO dates; only change `updated` when the guide's content really changes.
  published: string;
  updated: string;
  sections: GuideSection[];
  tool: { href: string; label: string; blurb: string };
  related: RelatedLink[];
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-scan-a-document-to-pdf",
    // Search Console (2026-11): the site's most-shown page on Google, for "how to scan a document
    // as pdf", "how can i scan to pdf", "how to scan to pdf" and similar. Those searchers often have
    // an iPhone, Android phone, Windows PC or Mac in hand, so every method is covered honestly.
    // 2026-12-02: 410 impressions at position ~75 in 28 days. Google's top results (Adobe, scanner makers,
    // Microsoft Q&A) cover printers and per-device steps, so each device got its own section, plus Chromebook.
    title: "How to Scan a Document to PDF on a Phone or Computer",
    description:
      "Scan paper to PDF with a phone camera, the scanner built into iPhone, Android, Windows, Mac or Chromebook, or a printer's scanner. Steps, tips and fixes.",
    h1: "How to scan a document to PDF",
    intro:
      "To scan a document to PDF, open a scanner, capture each page, and save the result as a PDF. You do not need a flatbed scanner or an app: a phone camera and a browser are enough. The quickest way on any device is to open the [free online document scanner](/scan), photograph each page and choose Create PDF. Below: that method step by step, the scanners already built into iPhone, Android, Windows, Mac and Chromebook, how to scan from a printer, and how to fix the usual problems.",
    published: "2026-09-21",
    updated: "2026-12-02",
    sections: [
      {
        h2: "Which way should you scan?",
        bullets: [
          "You only have a phone: use the [browser scanner](/scan) or the scanner built into your phone (iPhone and Android steps are below). Either makes a PDF in about a minute.",
          "You have a printer with a scanner lid, or a flatbed scanner: use your computer's scan app or the printer maker's app. A flatbed gives the flattest, sharpest pages.",
          "You have a thick stack of pages: a scanner with a document feeder is fastest. With a phone, you scan one page at a time, and the pages still end up in one PDF.",
          "The papers are private, such as an ID, a contract or a bank statement: choose a method that keeps the file on your device. FreePDFScanner processes the pages in your browser and does not upload them, and [you can check that for any PDF site](/guides/how-to-check-a-pdf-site-does-not-upload-your-file).",
        ],
      },
      {
        h2: "Scan a document to PDF in your browser, step by step",
        paragraphs: [
          "This works the same on iPhone, Android, Windows, Mac and Chromebook, with nothing to install. You need a camera (or photos you have already taken), a flat surface and decent light.",
        ],
        steps: [
          "Open the [online PDF scanner](/scan) and choose Use camera. Allow camera access when your browser asks. If you already have photos or a PDF, choose Upload document instead.",
          "Hold the camera above the page and take the photo. FreePDFScanner finds the edges of the paper and straightens the page for you.",
          "Choose Scan another page for each next page. Each photo becomes one page, in the order you took them.",
          "Check each page. Choose Edit page to fix the edges with Adjust crop (drag the corners, or choose Whole page), turn a sideways page, or pick a look for text: Auto for most documents, Black & White for high-contrast text, Grayscale to keep some tone.",
          "Move pages earlier or later, or remove one, with the arrow and bin buttons. Then choose Create PDF and download it.",
        ],
      },
      {
        h2: "Scan to PDF on iPhone or iPad",
        steps: [
          "Open the Files app and go to the folder where you want the PDF.",
          "Tap the More button (three dots) and choose Scan Documents.",
          "Hold the phone over the page. It captures the page when it is in focus, or you can tap the shutter button. Repeat for every page.",
          "Tap Save. All the pages are saved as one PDF in that folder.",
        ],
        notes: [
          "The Notes app has the same Scan Documents option inside a note. To use your iPhone's browser instead, see [scan to PDF with your phone](/scan-to-pdf).",
        ],
      },
      {
        h2: "Scan to PDF on Android",
        paragraphs: [
          "In the Google Drive app, tap New (the + button) and choose Scan, then photograph each page. Drive saves the pages as one PDF in your Drive, where you can download or share it. Some phones also have a document mode in the camera app; if yours saves images rather than a PDF, [combine the images into one PDF](/convert/image-to-pdf). The [browser scanner](/scan-to-pdf) works on any Android phone too.",
        ],
      },
      {
        h2: "Scan to PDF on Windows with a scanner or printer",
        steps: [
          "Put the page face down on the scanner glass, or in the document feeder.",
          "Open the Windows Scan app (search for Scan in the Start menu). If it is not installed, it is free in the Microsoft Store.",
          "Choose your scanner, then open File type and choose PDF if it is listed.",
          "Choose Scan. The file is saved in the Scans folder inside Pictures.",
        ],
        notes: [
          "If File type offers only images (JPEG, PNG or TIFF), or you need several pages in one PDF, scan each page as an image and then [combine the images into one PDF](/convert/image-to-pdf). Windows can also do it: select the images in File Explorer, right-click (on Windows 11, choose Show more options), choose Print, and pick Microsoft Print to PDF as the printer. Windows Fax and Scan saves images only. Your printer maker's app, such as HP Smart or Epson ScanSmart, usually has its own Save as PDF option.",
        ],
      },
      {
        h2: "Scan to PDF on a Mac",
        steps: [
          "Open Image Capture (in Applications) and select your scanner. Or open Preview and choose File > Import from Scanner.",
          "Choose Show Details, set Format to PDF, and tick Combine into single document if you are scanning several pages.",
          "Choose where to save the file, then choose Scan.",
        ],
        notes: [
          "No scanner? Your iPhone or iPad can scan straight to the Mac with Continuity Camera. Control-click the desktop or a Finder window, choose Import from iPhone or iPad, then Scan Documents. Scan the pages on the phone and tap Save, and the PDF appears on the Mac. Both devices need the same Apple Account, with Wi-Fi and Bluetooth turned on.",
        ],
      },
      {
        h2: "Scan to PDF on a Chromebook",
        steps: [
          "Open the Camera app and choose Scan, then Document.",
          "Hold the page in view. When its edges are found, press the shutter button.",
          "Choose Save as PDF. For several pages, use the multi-page option before you save. The PDF is in the Files app, under My files, then Camera.",
        ],
        notes: [
          "With a flatbed scanner or a printer that scans, use the Scan app instead (search for Scan in the launcher) and choose PDF as the file type.",
        ],
      },
      {
        h2: "Get a clearer scan",
        bullets: [
          "Use even light. Daylight from a window works well; avoid a shadow from your hand or phone falling across the page.",
          "Put the page on a plain surface that contrasts with the paper, such as white paper on a dark table. Edge detection depends on that contrast.",
          "Hold the phone directly above the page, parallel to it, and fill the frame without cutting off the edges.",
          "Keep the camera steady and let it focus before you capture. A sharp photo reads better than a large one.",
          "Photograph pages one at a time rather than a stack or a book spread, unless you plan to crop each half separately.",
          "On a flatbed scanner, 300 dpi is plenty for text. Higher settings make much bigger files without making the words easier to read.",
        ],
      },
      {
        h2: "Scanning several pages into one PDF",
        paragraphs: [
          "In the browser scanner, choose Scan another page (or Upload document) for each page before you create the PDF. The pages appear in the strip under the preview in the order you added them. Select a page to move it earlier or later, or to remove it. When you create the PDF, all pages are combined into a single file. On a flatbed scanner, look for an option such as Combine into single document or Add page before you save; if each page was saved as its own file, [merge the PDFs](/merge-pdf) or [combine the images into one PDF](/convert/image-to-pdf).",
        ],
      },
      {
        h2: "Make the PDF easier to use",
        paragraphs: [
          "A PDF made from photos is a set of page images, so the words are not selectable and the file can be large. Two follow-ups help. If you need to copy the words, [extract the text with OCR](/tools/ocr). If the file is too big to email, [compress the PDF](/tools/compress-pdf) and check the size estimate before you commit; [this guide explains why scans are big](/guides/how-to-reduce-pdf-file-size). To sign a scanned form, [add your signature to the PDF](/tools/sign-pdf).",
        ],
      },
      {
        h2: "Common problems",
        bullets: [
          "The camera will not open: check that your browser has camera permission for the site, that no other app is using the camera, and that the page is loaded over https.",
          "The page is cropped wrongly: use Adjust crop and drag the four corners to the paper's corners, or choose Whole page.",
          "The scan is too dark or has a shadow: retake it in brighter, more even light, or raise brightness and contrast.",
          "You only have a photo of one half of a page: crop it to the part you need and add the other half as another page.",
          "The scan app cannot find your scanner: check that the scanner is switched on and connected by USB or to the same Wi-Fi network, then install the printer maker's app or driver.",
          "The scan saved as JPG or PNG instead of PDF: [combine the images into one PDF](/convert/image-to-pdf).",
        ],
      },
    ],
    tool: {
      href: "/scan",
      label: "Scan a document to PDF now",
      blurb: "Free, no account, and your pages stay in your browser.",
    },
    related: [
      { href: "/tools/ocr", label: "Extract text with OCR", note: "Copy the words from your scan." },
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Make the finished file smaller." },
      { href: "/tools/sign-pdf", label: "Sign a PDF online", note: "Add your signature to a scanned form." },
      { href: "/scan-to-pdf", label: "Scan to PDF with your phone", note: "Use your phone's camera as a scanner, in the browser." },
      { href: "/convert/image-to-pdf", label: "Combine images into one PDF", note: "For scans that were saved as JPG or PNG." },
      { href: "/guides/free-camscanner-alternative", label: "Free CamScanner alternatives", note: "Scan with no app, no account and no watermark." },
    ],
  },
  {
    slug: "how-to-reduce-pdf-file-size",
    // Search Console (90 days to 2026-11-30): 127 impressions at position ~76, of which 82 are
    // "how to make a scanned pdf smaller" (48) and "how to make scanned documents smaller file size"
    // (34), plus "reduce scanned pdf size" variants. Rewritten 2026-12-02 to lead with scans: title,
    // H1 and a direct answer, scan settings, JPG/PNG scans, Mac Preview. Target sizes live in
    // how-to-compress-a-pdf-to-1mb-or-2mb; keep this guide about why files are big and what shrinks them.
    title: "How to Make a Scanned PDF Smaller and Reduce PDF File Size",
    description:
      "Make a scanned PDF or any large PDF smaller: why scans are big, how to compress them, the scan settings that matter most, and how to keep text readable.",
    h1: "How to make a scanned PDF smaller",
    intro:
      "To make a scanned PDF smaller, compress the page pictures inside it: open the [free PDF compressor](/tools/compress-pdf), choose your file, pick Medium or High (or a target size such as 1 MB), and choose Compress PDF. If you can scan again, crop each page to the paper, and on a flatbed scanner 150 to 300 dpi is plenty. The same steps work for any PDF that is big because of photos. A PDF that is mostly text is already compact and will not shrink much.",
    published: "2026-09-21",
    updated: "2026-12-05",
    sections: [
      {
        h2: "Why scanned PDFs are so big",
        paragraphs: [
          "Text is tiny; pictures are not. Every page of a scanned PDF is a photo of the paper, usually in full colour and often at a higher resolution than anyone needs to read it. So a ten-page scan can be many megabytes, while a fifty-page text report can be a few hundred kilobytes.",
          "That is good news: because a scan is all pictures, it is the kind of PDF that shrinks the most. A PDF that is mostly text is already compact, and no honest tool will shrink it much.",
        ],
      },
      {
        h2: "Make a scanned PDF smaller, step by step",
        steps: [
          "Open the [PDF compressor](/tools/compress-pdf) and choose your file (up to 100 MB). Nothing is uploaded; it runs in your browser.",
          "Move the slider from higher quality towards a smaller file. It starts at Balanced; for a scan, try Medium or High. The estimated size updates as you move it, so you see the trade-off first.",
          "Choose Compress PDF and compare the original and compressed sizes.",
          "Open the result and zoom in on the smallest text. If it is still easy to read, choose Download compressed file. If not, choose Try another level and go one step lighter.",
          "Still too big? Choose Try stronger compression if it is offered. It redraws each page as a smaller picture. For a plain scan that costs nothing, because its text was never selectable, unless the scan has been through text recognition (OCR).",
        ],
      },
      {
        h2: "Fix the scan itself: the settings that matter most",
        paragraphs: [
          "If you can scan the paper again, a few settings shrink the file far more than any compressor can afterwards.",
        ],
        bullets: [
          "Colour on a flatbed scanner: in a scanner or printer app, a Black & White or Grayscale setting for text pages usually gives a much smaller PDF than colour.",
          "Colour in the [FreePDFScanner document scanner](/scan): every look is saved as a photo-style picture, so the rule is different. We measured real phone photos of documents: after compression, Grayscale was the smallest, and Black & White came out about 20 to 30% larger than leaving the look on Original. For a small file, leave the look on Original or choose Grayscale under Edit page.",
          "Resolution: on a flatbed scanner, 150 to 300 dpi is plenty for documents. A 600 dpi colour scan can be several times larger with no visible benefit on screen.",
          "Cropping: crop away the table, background and empty margins around each page before you make the PDF.",
          "Scanner software: many scanner and printer apps have a file size or compression setting for PDF. Choose the smaller option for documents you only need to read.",
          "[How to scan a document to PDF](/guides/how-to-scan-a-document-to-pdf) covers each method, from a phone camera to a flatbed scanner.",
        ],
      },
      {
        h2: "If your scanned document is a JPG or PNG",
        paragraphs: [
          "Many scanners and phones save each page as a picture rather than a PDF. To make those smaller, [compress the images](/tools/compress-image) (you can also reduce their pixel size there), then [combine them into one PDF](/convert/image-to-pdf) if the form wants a PDF. A photo straight from a phone camera is often several megabytes, and a few hundred kilobytes is usually enough for a readable document page.",
        ],
      },
      {
        h2: "Other ways to reduce a PDF's file size",
        bullets: [
          "Remove pages you do not need to send with [delete PDF pages](/delete-pdf-pages). Fewer pages, smaller file.",
          "If the PDF came from a Word document full of photos, [compress the Word file](/tools/compress-word) first and then [convert it to PDF](/convert/word-to-pdf) again.",
          "On a Mac, Preview can do it too: open the PDF, choose File > Export, and pick Reduce File Size under Quartz Filter. It can be strong, so check that small text is still readable.",
          "If a scan has been edited and re-saved many times, going back to the original photos usually gives a smaller, cleaner result.",
        ],
      },
      {
        h2: "Need it under a specific size?",
        paragraphs: [
          "If a form or email system has a hard limit, such as 1 MB or 2 MB, you can set that size as a target and let the compressor pick the lightest level that fits. [How to compress a PDF to 1 MB or 2 MB](/guides/how-to-compress-a-pdf-to-1mb-or-2mb) explains it step by step, including why it is worth aiming a little under the limit.",
        ],
      },
      {
        h2: "Keeping the text selectable",
        paragraphs: [
          "The normal levels recompress the pictures and leave the text alone, so a PDF with real text can still be selected and searched. Try stronger compression redraws every page as a picture at a lower resolution: the file gets much smaller, but the text can no longer be selected or searched. For a plain scan that makes no difference; for a document with real text, use it only when you must.",
        ],
      },
      {
        h2: "Check before you send",
        paragraphs: [
          "Zoom in on the smallest text and on any signature or stamp. If you can read it comfortably, the quality is fine. If not, choose a lighter level and accept a slightly larger file. Your original file is never changed, so you can always start again from it.",
        ],
      },
    ],
    tool: {
      href: "/tools/compress-pdf",
      label: "Compress a PDF now",
      blurb: "See the estimated size first. Free, and your file is not uploaded.",
    },
    related: [
      { href: "/guides/how-to-compress-a-pdf-to-1mb-or-2mb", label: "How to compress a PDF to 1 MB or 2 MB", note: "Set a target size for an upload limit." },
      { href: "/guides/how-to-compress-a-pdf-to-200kb", label: "How to compress a PDF to 200 KB", note: "For small upload limits such as 200 KB or 100 KB." },
      { href: "/guides/how-to-scan-a-document-to-pdf", label: "How to scan a document to PDF", note: "Scan pages so they start small." },
      { href: "/tools/compress-image", label: "Compress an image", note: "Shrink a scanned JPG or PNG." },
      { href: "/delete-pdf-pages", label: "Delete pages from a PDF", note: "Send only the pages that are needed." },
    ],
  },
  {
    slug: "how-to-extract-text-from-a-scanned-pdf",
    // Search Console (90 days to 2026-11-30): 126 impressions at ~80 across 35 queries, both general
    // ("how to extract text from pdf", "how to extract words from pdf") and scan-specific ("extract
    // text from scanned pdf", "pdf image to text" pos 58, "scanned pdf to text" pos 55, "extract data
    // from scanned pdf"). Rewritten 2026-12-02: tell a scan from a normal PDF first, then the right
    // route; real labels (More options > Extract text, Extracted text panel, Search in text, Copy
    // text, Download .txt, Extract text from this page); tables; Live Text, Lens, Google Docs.
    // /pdf-to-text owns the transactional "pdf to text" query; link to it rather than compete.
    title: "How to Extract Text From a PDF, Scan or Image (Free OCR)",
    description:
      "Extract text from a PDF, a scanned PDF or a picture for free: copy it from a normal PDF, or use OCR for scans, then check, search, copy or download the text.",
    h1: "How to extract text from a PDF, scan or image",
    intro:
      "To extract text from a scanned PDF or image, open the [free OCR tool](/tools/ocr), upload the file, choose More options > Extract text, then copy the text or download it as a .txt file. If the PDF is not a scan, you can usually just select the text and copy it. The first step is telling the two apart, and this guide shows how, then how to get the best result from a scan, and what to do with tables.",
    published: "2026-09-21",
    updated: "2026-12-02",
    sections: [
      {
        h2: "First, check whether your PDF is a scan",
        paragraphs: [
          "Open the PDF and try to select a sentence. If the words highlight one by one, it is a normal PDF with real text: you do not need OCR. If nothing highlights, or the whole page selects like a photo, it is a scan. A scanner or camera records what the page looks like, not what it says, so there are no letters to select until optical character recognition (OCR) reads the shapes and works out which letters they are.",
        ],
      },
      {
        h2: "Extract text from a normal PDF",
        bullets: [
          "To copy a passage: select it in your PDF reader and copy it. To copy everything, press Ctrl+A (Cmd+A on a Mac) and copy. This is exact, because the text is already in the file.",
          "To get the whole document with its headings, paragraphs and tables in an editable file: [convert the PDF to Word](/convert/pdf-to-word).",
          "To get plain text only, as a file: [convert PDF to text](/pdf-to-text).",
        ],
      },
      {
        h2: "Extract text from a scanned PDF or image, step by step",
        steps: [
          "Open the [OCR tool](/tools/ocr) and upload your scanned PDF (the first 50 pages are used) or a photo or screenshot of the page.",
          "If a page is crooked or has a border, choose Edit page, use Adjust crop and rotate it first. Straight, tightly cropped pages read better.",
          "Choose More options, then Extract text. The first time, the text engine has to load, so give it a moment; then each page is read in turn.",
          "Read the result in the Extracted text panel. If a page is likely to contain mistakes, it says which one. The text is editable: fix any errors, and use Search in text to find a word.",
          "Choose Copy text to paste it anywhere, or Download .txt to save it as a file.",
        ],
        notes: [
          "Only need one page? Open it with Edit page and choose Extract text from this page.",
        ],
      },
      {
        h2: "What makes OCR more accurate",
        bullets: [
          "A sharp, well-lit photo. Blur and shadows cause most errors. If you can, [scan the page again](/guides/how-to-scan-a-document-to-pdf) flat and in good light.",
          "A straight page. Text on a tilt or a curve, such as near a book's spine, reads poorly.",
          "High contrast. Try Black & White or Auto in the page editor before you extract.",
          "Standard printed fonts. Handwriting, very small print and decorative fonts are much less reliable.",
        ],
      },
      {
        h2: "Extracting data or tables from a scanned PDF",
        paragraphs: [
          "OCR gives you the words line by line, not the columns of a table. [Converting the PDF to Excel](/convert/pdf-to-excel) rebuilds real columns from a normal PDF, but scanned pages come out as one line per row, with no columns detected. For a scanned table, the quickest fix is often to paste the lines into Excel and use Data > Text to Columns to split them at the spaces or commas.",
        ],
      },
      {
        h2: "Other ways to get text from a picture",
        bullets: [
          "iPhone, iPad and Mac: Live Text lets you select and copy text straight from a photo, in Photos, the camera view, or Preview on a Mac.",
          "Android: Google Lens (in the camera or Google Photos) has a Text option to select and copy what it reads.",
          "Windows 11: the Snipping Tool can copy text from a screenshot with its text actions.",
          "Google Drive: right-click a scanned PDF or image and choose Open with > Google Docs. Docs reads the text into an editable document, though layout and tables are usually lost.",
        ],
        notes: [
          "These are handy for a line or a page. For a whole scanned document you want to check and search, the OCR tool above is easier, and the file stays in your browser rather than being uploaded.",
        ],
      },
      {
        h2: "Limits to know about",
        bullets: [
          "FreePDFScanner's free OCR reads English only, up to 30 pages in one run.",
          "It runs in your browser, so a large batch on an older phone can be slow. Extract fewer pages at a time if it struggles.",
          "The text is shown for you to copy or download. It is not added to the PDF as a hidden layer, so the PDF itself is not made searchable.",
        ],
      },
      {
        h2: "Always check the important parts",
        paragraphs: [
          "OCR makes small mistakes: a zero read as the letter O, a one read as a lowercase L. Check names, amounts, dates and reference numbers against the original before you rely on them.",
        ],
      },
      {
        h2: "If you want an editable document instead",
        paragraphs: [
          "If you need the whole document in Word rather than just its text, [convert the PDF to Word](/convert/pdf-to-word): scanned pages are read with the same English text recognition. For a single photo or screenshot, [convert the image to text](/image-to-text).",
        ],
      },
    ],
    tool: {
      href: "/tools/ocr",
      label: "Extract text from a PDF or image",
      blurb: "Free OCR that runs in your browser. Nothing is uploaded.",
    },
    related: [
      { href: "/image-to-text", label: "Convert an image to text", note: "Copy the words out of a photo or screenshot." },
      { href: "/pdf-to-text", label: "Convert PDF to text", note: "Download the words as a .txt file." },
      { href: "/convert/pdf-to-word", label: "Convert PDF to Word", note: "Get an editable .docx." },
      { href: "/scan", label: "Scan a document to PDF", note: "Make a cleaner scan first." },
      { href: "/guides/how-to-create-a-word-document-from-scratch", label: "Create a Word document from scratch", note: "Start a new document instead of reading an existing scan." },
    ],
  },
  {
    slug: "how-to-sign-a-pdf-online",
    // Search Console (90 days to 2026-11-30): 19 impressions, position ~70: "how to sign a pdf online",
    // "signing a pdf document online", "scan signature for pdf" (pos 53.5), "how to sign a pdf form
    // online". Rewritten 2026-12-02: direct answer, real labels, scanning a paper signature (the
    // upload removes the white background by default), forms, iPhone/Mac/Adobe Reader methods.
    // Labels match components/scanner/SignatureDialog.tsx and AnnotationEditor.tsx.
    title: "How to Sign a PDF Online for Free, Without Printing It",
    description:
      "Sign a PDF online for free: draw, type or upload your signature (a photo of it works), place it on the line and download. Plus forms, iPhone and Mac.",
    h1: "How to sign a PDF online",
    intro:
      "To sign a PDF online, open the [free PDF signer](/tools/sign-pdf), choose your PDF, then draw, type or upload your signature, drag it onto the signature line, and download the signed PDF. There is no need to print, sign and scan the page again, no account to create, and the PDF is signed in your browser rather than uploaded. Below: the steps, how to use a photo of your real signature, signing forms, other ways on iPhone and Mac, and what such a signature is valid for.",
    published: "2026-09-21",
    updated: "2026-12-02",
    sections: [
      {
        h2: "Sign a PDF, step by step",
        steps: [
          "Open the [PDF signer](/tools/sign-pdf) and choose your PDF. A photo or scan of a paper document works too.",
          "A one-page PDF opens straight in the editor. For a longer PDF, select the page that needs your signature and choose Edit page.",
          "In the signature box, choose Draw Signature, Type or Upload Signature, and pick black or blue ink. Then choose Apply.",
          "Drag the signature onto the signature line. Drag its corner to resize it, or use the smaller and larger buttons; zoom in to line it up exactly.",
          "Choose Done editing, then Create PDF, then Download PDF. Open the file once to check the signature before you send it.",
        ],
      },
      {
        h2: "Three ways to make a signature",
        bullets: [
          "Draw it with your finger, a stylus or a mouse. It looks like your real signature; a stylus or mouse is usually neater than a finger.",
          "Type your name, and it is set in a signature style. Useful when a form only needs your name signed.",
          "Upload a picture of your real signature (PNG or JPG, under 5 MB). See the next section for how to get a clean one.",
        ],
      },
      {
        h2: "Scan your signature to use on PDFs",
        paragraphs: [
          "A photo of your real signature looks the most natural, and you only need to make it once.",
        ],
        steps: [
          "Sign a plain white sheet of paper with a dark pen, a little larger than you normally would.",
          "Photograph it straight on, in good, even light, with no shadow across it. Fill most of the frame with the signature.",
          "In the signature box, choose Upload Signature and pick the photo. Leave Make the white background transparent ticked, so only the ink is placed and there is no white box over the page's lines or text.",
          "Tick Save this signature on this device if you will sign again. Next time, choose Use my saved signature.",
        ],
        notes: [
          "If the message says no signature was found, the photo is probably too dark or blurred: retake it on whiter paper in better light.",
        ],
      },
      {
        h2: "Sign a PDF form",
        paragraphs: [
          "Most forms need more than a signature: your name, the date and a few ticks. [Fill in and sign the form](/fill-and-sign-pdf) in the same editor: type into the blanks, add check marks and today's date, then add your signature. It works on forms that are not fillable, and on a photo or scan of a paper form. If a form has several signature lines, choose Use the signature from earlier on each one instead of redrawing it.",
        ],
      },
      {
        h2: "Reuse your signature",
        paragraphs: [
          "If you tick Save this signature on this device, it is kept in this browser only and is never uploaded, so next time you just choose Use my saved signature. You can remove it from the device whenever you like with the remove button next to it.",
        ],
      },
      {
        h2: "Other ways to sign a PDF",
        bullets: [
          "iPhone or iPad: open the PDF in the Files app (or from Mail), tap the Markup button, tap + and choose Add Signature. Sign with your finger, tap Done, then drag the signature into place.",
          "Mac: open the PDF in Preview, show the Markup toolbar and choose the Sign button. You can create a signature with the trackpad, by holding a signed sheet up to the camera, or from your iPhone, then click to place it.",
          "Adobe Acrobat Reader: the free Fill & Sign tool lets you type, draw or add an image of your signature. Adobe's online version asks you to sign in to an Adobe account.",
          "To ask someone else to sign, or to collect several people's signatures with a record of who signed when, use a dedicated e-signature service that sends a signing link by email.",
        ],
      },
      {
        h2: "Is this signature legally valid?",
        paragraphs: [
          "That depends on the document and where you are. What you add here is an image of your signature placed on the page, the same as signing on paper and scanning it. Many everyday documents accept that. It is not a certificate-based digital signature, which uses a digital certificate to prove who signed and to show whether the file was changed afterwards, and FreePDFScanner cannot give legal advice. If the person or organisation asking for your signature requires a specific e-signature service or a certified signature, check with them first.",
        ],
      },
      {
        h2: "Tips for a good result",
        bullets: [
          "Sign on the line, not over the printed text.",
          "Keep the signature about the size of your handwriting on paper.",
          "Sign every page that needs it; Use the signature from earlier saves redrawing it.",
          "Open the finished PDF and check every signature before you send it. If the signed file is too big to email, [compress it](/tools/compress-pdf).",
        ],
      },
    ],
    tool: {
      href: "/tools/sign-pdf",
      label: "Sign a PDF now",
      blurb: "Free, no account, and your file stays in your browser.",
    },
    related: [
      { href: "/fill-and-sign-pdf", label: "Fill in and sign a PDF form", note: "Type in the blanks, tick boxes, add the date and sign." },
      { href: "/tools/annotate", label: "Annotate a PDF", note: "Add text, dates and check marks too." },
      { href: "/guides/how-to-scan-a-document-to-pdf", label: "How to scan a document to PDF", note: "Turn a paper form into a PDF to sign." },
      { href: "/guides/how-to-create-a-word-document-from-scratch", label: "Create a Word document from scratch", note: "Writing a new document? Add your signature to it too." },
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Shrink the signed file before you send it." },
    ],
  },
  {
    slug: "how-to-create-a-word-document-from-scratch",
    // Search Console 2026-12-02: this guide was "unknown to Google" (never crawled). The creator page
    // /create-word-document owns "create word document online (free)"; this guide answers the how-to
    // questions it also shows for, such as "how can i create a word document for free", and covers
    // the other free routes. tests/guidance/guides.mjs checks this guide's headings, labels and
    // honesty rules: keep them, and keep words like cloud, sync, AI and spell check out of it.
    title: "How to Create a Word Document for Free, Without Word",
    description:
      "Create a Word document for free in your browser: start a blank page, format it, add pictures and your signature, and download a real .docx. No account needed.",
    h1: "Create a Word document from scratch",
    intro:
      "To create a Word document for free, open [Create Word Document](/create-word-document), type a name in the Document name box, write and format your text on the blank A4 page, and choose Download Word (.docx). You do not need Word installed, an account or an existing file, and what you write stays in your browser. The .docx opens in Microsoft Word, where you can keep editing it. Below: every step, how saving works, writing on a phone, and the other free ways to make a Word document.",
    published: "2026-10-22",
    updated: "2026-12-02",
    sections: [
      {
        h2: "Open Create Word Document",
        steps: [
          "Choose Tools in the top menu, then Create Word Document in the Create section at the top. It is also on the home page.",
          "Or go straight to the page with the button below. Nothing is uploaded and no account is needed.",
        ],
      },
      {
        h2: "Start a blank document",
        paragraphs: [
          "The page opens blank, with the name Untitled Document in the Document name box at the top and a formatting toolbar above an A4 page. Click the page and start typing. If you come back later, your last draft is restored; choose New document to start again with a clean page (your earlier draft is kept under My drafts).",
        ],
      },
      {
        h2: "Enter a title, headings and body text",
        steps: [
          "Type a name in the Document name box. It becomes the name of the downloaded file.",
          "Click the page and type. Press Enter to start a new paragraph.",
          "To make a heading, click in the line and open the paragraph style list on the toolbar. Choose Title, Subtitle, Heading 1, Heading 2 or Heading 3. Choose Normal text for body text.",
          "Headings are real Word headings, so they show up in Word's navigation pane after you download the file.",
        ],
      },
      {
        h2: "Select text and format it",
        paragraphs: ["Select the text first (drag over it, or double-click a word), then use the toolbar. The buttons keep your selection."],
        bullets: [
          "Font: Arial, Times New Roman, Calibri, Georgia or Verdana.",
          "Font size: the group labelled Font size has a list of standard sizes (8 to 72 points, scroll for all of them), a box where you can type any size from 1 to 400, and Decrease font size and Increase font size buttons that move one standard size at a time. If your selection has several sizes the box says Mixed.",
          "Bold, italic, underline, strikethrough, superscript and subscript.",
          "Text colour and highlight colour: pick a swatch or a custom colour.",
          "Paragraph: the Paragraph menu sets alignment (left, centre, right, justified), line spacing (Single, 1.15, 1.5, Double and more), space before and after a paragraph in points, left and right indents and a first-line or hanging indent in inches, and has the bulleted and numbered list buttons.",
          "Links, a horizontal line and your signature are on the toolbar too.",
          "Undo and redo, and Clear text formatting.",
        ],
      },
      {
        h2: "Set the page margins and add pages",
        steps: [
          "To change the margins, choose Margins on the toolbar (on a phone: the three dots, then Page margins). Pick Normal, Narrow, Moderate or Wide, or type your own top, bottom, left and right margins in inches (each from 0.25 to 4) and choose Apply custom margins. Invalid values are refused with a message.",
          "To start a new page, click where it should begin and choose Add page (the page with a plus sign), or press Ctrl+Enter. The text after the caret moves to the new page even if the page you were on is not full, and a labelled Page break line shows where it starts.",
          "To remove a page break, undo it straight away with Ctrl+Z, or click the Page break line and press Delete.",
        ],
        paragraphs: ["The margins and every page break are saved with your draft and written into the .docx, so Word separates the pages in the same places."],
      },
      {
        h2: "Insert pictures and your signature",
        steps: [
          "Choose Insert image and pick a PNG, JPEG, WebP or GIF up to 10 MB. You can also paste a picture or drag it onto the page.",
          "To add your signature, choose Add signature, draw it, type it or upload a picture of it, and apply it. It is placed like any other picture.",
          "Click a picture to select it. Choose 25%, 50%, 75% or 100% width, drag the corner handle to resize it, or use the align buttons to put it on the left, centre or right. Add a description for screen readers, or choose Delete picture.",
        ],
      },
      {
        h2: "How saving and draft recovery work",
        paragraphs: [
          "Your draft is saved in this browser a moment after you stop typing. The message beside the document name says Saving, Saved or Save failed, and it only says Saved once the draft really is stored. Choose Save now to save straight away.",
          "Drafts live on this device and in this browser only. They are not uploaded and are not saved to a FreePDFScanner account, so clearing the site's data removes them and they do not appear on your other devices. Choose My drafts to open or delete older drafts.",
        ],
      },
      {
        h2: "Download the finished .docx",
        steps: [
          "Choose Download Word (.docx).",
          "The file is named after your Document name and opens in Microsoft Word and other office apps, where you can keep editing it.",
        ],
      },
      {
        h2: "Writing on a phone",
        paragraphs: [
          "On a phone you see the real A4 page, drawn smaller so that the whole width fits your screen; it is never re-flowed into a narrower column. Zoom in to read and type: under the three dots (More) the Zoom buttons make the page bigger or smaller, 100% shows it at full size, and Fit to screen shows the whole width again. Scroll with your finger, sideways as well when you are zoomed in. The most-used actions are in a bar at the bottom of the screen: Paragraph, Image, Add page, Save and Download. Everything else is under the three dots (More), including Font, colours, Link, Signature, Page margins and Zoom.",
          "There are no arrow keys on a phone, so choose More, then Show navigation keys. A row of keys appears above the bottom bar: arrows, Home and End (start and end of the line), Page up and Page down, and Top and Bottom of the document. They move the caret without closing the keyboard or typing anything. A physical keyboard's arrow keys, Home, End, Page Up and Page Down work as usual.",
          "Zooming changes only how big the page looks. The words, the line breaks and the page breaks are the same on your phone as on a computer, because the page is always the real A4 sheet with the margins you chose: a paragraph that takes five lines on a computer takes five lines on your phone.",
        ],
      },
      {
        h2: "Limits and troubleshooting",
        bullets: [
          "Word and your browser lay out pages with different engines, so line and page breaks can move slightly in Word. Pages you start with Add page, your margins, your text, formatting, pictures and links are kept.",
          "Tables, headers, footers and page numbers are not available yet.",
          "A signature added here is a picture of your handwriting or typed name, not a certified digital signature.",
          "If you see Save failed, your browser has no room or is blocking site data (private browsing does this). Download the .docx straight away to keep your work, then free some space.",
          "If a picture will not insert, check that it is a PNG, JPEG, WebP or GIF under 10 MB and is not damaged.",
          "Creating a document never changes any file you already have.",
        ],
      },
      {
        h2: "Other free ways to create a Word document",
        bullets: [
          "Microsoft Word for the web: free at office.com with a Microsoft account. It is the real Word in a browser, and documents are saved to your OneDrive.",
          "Google Docs: free with a Google account. Write in Docs, then choose File > Download > Microsoft Word (.docx) to get a Word file.",
          "LibreOffice Writer: a free program you install on Windows, Mac or Linux. Choose File > Save As and pick the Word (.docx) format.",
          "Create Word Document here needs no account and no install, and your draft stays in this browser. It is the quickest choice for a letter, a form or a short report; for long documents with tables or page numbers, one of the options above suits better.",
        ],
      },
      {
        h2: "Create, convert or extract text?",
        bullets: [
          "Create Word Document: write a new document from a blank page.",
          "PDF to Word: turn a PDF you already have into an editable Word file.",
          "OCR (Extract text): read the words from a scan or photo, in English.",
        ],
      },
    ],
    tool: {
      href: "/create-word-document",
      label: "Create a Word document now",
      blurb: "Free, no account, and your writing stays in your browser.",
    },
    related: [
      { href: "/convert/pdf-to-word", label: "Convert a PDF to Word", note: "Edit a PDF you already have in Word." },
      { href: "/tools/ocr", label: "Extract text with OCR", note: "Read English text from a scan or photo." },
      { href: "/guides/how-to-sign-a-pdf-online", label: "How to sign a PDF online", note: "Signing a PDF rather than a new document." },
      { href: "/convert/word-to-pdf", label: "Convert Word to PDF", note: "Turn the finished .docx into a PDF to send." },
    ],
  },
  {
    slug: "how-to-convert-images-to-pdf",
    // Search Console (90 days to 2026-11-30): 56 impressions at ~60, the best position of any guide:
    // "how to convert photos to pdf", "how to turn image into pdf", "how to convert image to pdf",
    // "how to save an image as a pdf", "how to convert picture to pdf". Rewritten 2026-12-02: direct
    // answer, built-in ways on each device (the "save image as pdf" searches), and corrected facts:
    // landscape pictures get a landscape A4 sheet (utils/scanner/pageLayout.ts) and pictures are kept
    // up to 4096 px on the long side, about 350 dpi on A4 (utils/scanner/image.ts), not 170 dpi.
    title: "How to Convert Images to PDF (JPG, PNG, Photos)",
    description:
      "Convert photos and pictures to PDF for free: combine several JPG or PNG images into one PDF, in your browser or with tools built into your phone or computer.",
    h1: "How to convert images to PDF",
    intro:
      "To convert an image to PDF, open the [free image to PDF converter](/convert/image-to-pdf), choose Upload document and select your pictures (several at once is fine), put them in order, and choose Create PDF, then Download PDF. Each picture becomes one page, and the images stay in your browser rather than being uploaded. Below: the steps, how pages are laid out, and how to save an image as a PDF with the tools already on your iPhone, Android phone, Windows PC or Mac.",
    published: "2026-09-21",
    updated: "2026-12-02",
    sections: [
      {
        h2: "Convert images to PDF, step by step",
        steps: [
          "Open the [image to PDF converter](/convert/image-to-pdf) and choose Upload document. Select one picture or several at once: JPG, PNG and other common image types, up to 25 MB each.",
          "Each image appears as a page, in the strip under the preview. Select a page and use the arrows to move it earlier or later, or the bin to remove it. Choose Upload document again to add more.",
          "For a photo of a document, FreePDFScanner looks for the paper's edges and offers Use suggested crop. Your full image is kept unless you accept it.",
          "Choose Edit page to crop, rotate or change the look of any page. Auto or Black & White suits photographed documents; leave screenshots and photos as they are.",
          "Choose Create PDF, then Download PDF.",
        ],
      },
      {
        h2: "How the pages are laid out",
        paragraphs: [
          "Each image becomes one A4 page that matches its shape: a portrait picture gets a portrait page and a landscape picture gets a landscape page. The picture is fitted inside the page and centred, never cropped or stretched. Pictures are kept up to 4,096 pixels on their long side, about 350 dpi on an A4 page, which is sharp enough to zoom into text and to print.",
        ],
      },
      {
        h2: "Save an image as a PDF with your phone or computer",
        bullets: [
          "iPhone or iPad: save the photos to the Files app, select them, tap More (three dots) and choose Create PDF. One PDF of all the selected pictures appears in the same folder.",
          "Android: open the photo in Google Photos, tap More (three dots) and Print, then choose Save as PDF as the printer and tap the PDF download button.",
          "Windows: select the pictures in File Explorer, right-click and choose Print (on Windows 11, choose Show more options first), pick Microsoft Print to PDF as the printer, and save. Several selected pictures become one PDF.",
          "Mac: open the pictures together in Preview, choose File > Print, then use the PDF menu at the bottom of the print window and choose Save as PDF.",
        ],
        notes: [
          "These built-in ways are quick for one or two pictures. The converter above is easier when you want to crop, straighten or reorder the pages first, or when the pictures are photos of paper documents.",
        ],
      },
      {
        h2: "Tips for a clean PDF",
        bullets: [
          "Crop first. Trimming empty space around a photographed page makes the text larger on the PDF page.",
          "Check the order before you create the PDF; changing it afterwards means making the file again.",
          "Photographing paper right now? [Scan it with your camera](/scan) instead, which finds and straightens the page as you go. [How to scan a document to PDF](/guides/how-to-scan-a-document-to-pdf) explains it.",
          "If the PDF is too big to send, [compress it](/tools/compress-pdf) afterwards and check the size estimate first.",
        ],
      },
      {
        h2: "Good to know",
        bullets: [
          "The PDF is made of pictures, so its text is not selectable. [Extract the text with OCR](/tools/ocr) if you need the words.",
          "Some iPhone photos are saved in the HEIC format, which many browsers cannot open. If one will not load, share it as a JPG, or set the camera's format to Most Compatible.",
          "Very large batches depend on your device's memory. If your browser slows down, convert fewer images at a time and [merge the PDFs](/merge-pdf) afterwards.",
          "Need it the other way round? [Turn PDF pages into JPG images](/convert/pdf-to-jpg).",
        ],
      },
    ],
    tool: {
      href: "/convert/image-to-pdf",
      label: "Convert images to PDF now",
      blurb: "Free and private. Your pictures never leave your browser.",
    },
    related: [
      { href: "/jpg-to-pdf", label: "JPG to PDF", note: "Turn JPG photos into one PDF." },
      { href: "/png-to-pdf", label: "PNG to PDF", note: "For screenshots and graphics." },
      { href: "/scan", label: "Scan a document to PDF", note: "Use your camera instead of files." },
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Make the combined PDF smaller." },
      { href: "/tools/ocr", label: "Extract text with OCR", note: "Copy words from the pictures." },
    ],
  },
  {
    slug: "how-to-compress-a-pdf-to-1mb-or-2mb",
    // Search Console (90 days to 2026-11-30): "pdf compress to 2mb", "how to compress a pdf to 1mb",
    // "compress pdf to 2mb", "compress pdf 2 mb to 1mb", "how to compress a scanned document" (position
    // 45-85). Rewritten 2026-12-02: a direct answer first, the five levels, how to check a file's size,
    // scans, and the 1 MB = 1,000 KB or 1,024 KB question. Labels and limits match
    // components/tools/CompressTool.tsx and utils/compress (TARGET_PRESETS, MIN_TARGET_BYTES,
    // COMPRESSION_LEVELS, DEFAULT_LEVEL, STRONG_MIN_BYTES); change this guide when those change.
    title: "How to Compress a PDF to 1 MB, 2 MB or Any Size Limit",
    description:
      "Get a PDF under 500 KB, 1 MB, 2 MB or any upload limit: set a target size or pick a level, check the size, and keep it readable. Free and in your browser.",
    h1: "How to compress a PDF to 1 MB or 2 MB",
    intro:
      "To compress a PDF to 1 MB or 2 MB, open the [free PDF compressor](/tools/compress-pdf), choose your file, open More options and pick Under 1 MB or Under 2 MB, then choose Compress PDF. FreePDFScanner picks the lightest compression that fits, so you keep as much quality as the limit allows, and it tells you plainly if the size cannot be reached. Job portals, visa forms and email systems often reject a PDF over a fixed size; this guide covers how to hit that size, what is realistic for your file, and what to do when it will not fit.",
    published: "2026-10-11",
    updated: "2026-12-05",
    sections: [
      {
        h2: "Compress a PDF to a target size, step by step",
        steps: [
          "Open the [PDF compressor](/tools/compress-pdf) and choose your file (up to 100 MB). Its current size is shown as soon as you choose it.",
          "Open More options. Under Aim for a specific size, choose Under 500 KB, Under 1 MB, Under 2 MB or Under 5 MB. For any other limit, choose Custom size and enter a number in KB or MB (at least 20 KB).",
          "Choose Compress PDF. FreePDFScanner tries the lightest level first and only goes stronger if it must. It recompresses the pictures inside the PDF and leaves the text alone, so text stays sharp and selectable.",
          "Read the result. It shows the original and compressed sizes, the level it picked, and either Target reached or a note that the target could not be reached without unacceptable quality loss, with the smallest good result.",
          "Open the file and check that small print is still readable, then choose Download compressed file. Your original file is not changed.",
        ],
      },
      {
        h2: "Or choose a compression level yourself",
        paragraphs: [
          "Without a target, the slider sets how hard the pictures in your PDF are compressed. It starts at Balanced, and under it you see an estimate of the finished size (for example, about 1.2 MB, roughly 40% smaller) before you commit. Choose Try another level after compressing to compare.",
        ],
        table: {
          caption: "The five compression levels and when to use each",
          head: ["Level", "What it does", "Use it for"],
          rows: [
            ["Low", "Highest quality, small reduction", "Photos and documents you will print"],
            ["Balanced", "Good quality, noticeable reduction (the starting level)", "Most files"],
            ["Medium", "Stronger compression", "Emailing and general sharing"],
            ["High", "Much smaller; pictures and scans look softer", "Upload limits when Medium is not enough"],
            ["Maximum", "Smallest file; small print in scans may become hard to read", "A hard limit you must meet; check the result"],
          ],
        },
      },
      {
        h2: "Check how big your PDF is",
        bullets: [
          "Windows: right-click the file in File Explorer and choose Properties. Size is shown on the General tab.",
          "Mac: select the file in Finder and press Command-I (Get Info).",
          "iPhone or iPad: in the Files app, touch and hold the file and choose Get Info.",
          "Android: in your file manager, open the file's details or info.",
          "Or just choose the file in the [compressor](/tools/compress-pdf): its size appears straight away, before anything is compressed.",
        ],
      },
      {
        h2: "1 MB is not always 1 MB: aim a little under",
        paragraphs: [
          "FreePDFScanner counts 1 MB as 1,024 KB, as Windows does. Some upload forms count 1 MB as 1,000 KB, and some reject a file that is exactly at the limit. If a portal says 1 MB, the safe choice is Custom size with 950 KB; for 2 MB, use 1,900 KB. A file that is a little smaller than needed costs you almost nothing in quality.",
        ],
      },
      {
        h2: "What size is realistic for your file",
        paragraphs: [
          "How much a PDF can shrink depends on what is inside it. A scan or a PDF full of photos can often be reduced a great deal. A PDF that is mostly text is already small and will not shrink much, so a 1 MB target for a large text-only file may simply not be reachable. The compressor warns you before you start when a file is mostly text.",
          "If the saving would be too small to be worth it, you get your original back rather than a file that is barely smaller, and the result says so.",
        ],
      },
      {
        h2: "Compressing a scanned PDF",
        paragraphs: [
          "A scanned PDF is a stack of page pictures, which is why it is big and why it shrinks well. Start at Medium or High, or set a target and let the compressor choose. If a scan is still too big, the best fix is at the start: crop each page to the paper so no table or background is left, and leave out pages the form does not need. In the FreePDFScanner scanner, keep the look on Original or Grayscale; in our tests on real phone photos, Black & White pages came out larger after compression. [How to scan a document to PDF](/guides/how-to-scan-a-document-to-pdf) covers that, and [why scanned PDFs are so big](/guides/how-to-reduce-pdf-file-size) explains the rest.",
        ],
      },
      {
        h2: "If it will not fit",
        bullets: [
          "Remove pages the form does not need with [delete PDF pages](/delete-pdf-pages), then compress again.",
          "For a scan, crop away the table or background around each page before you create the PDF, and leave the look on Original or Grayscale rather than Black & White, which compresses less well.",
          "Choose Try stronger compression. It appears after a result that misses your target or saves too little, on files of 200 KB or more. It redraws every page as a smaller picture, so the file gets much smaller but the text can no longer be selected or searched. Use it only when you must.",
          "Compressing an already compressed file again rarely helps much and can make small text harder to read. Start from the original instead and pick a stronger level.",
        ],
      },
      {
        h2: "Keep the original",
        paragraphs: [
          "Compression happens in your browser, so your PDF is not uploaded, and your original file is never changed. You download the compressed copy separately. Keep the original for your records and send the compressed copy.",
        ],
      },
    ],
    tool: {
      href: "/tools/compress-pdf",
      label: "Compress a PDF now",
      blurb: "Free, no account, and your file stays in your browser.",
    },
    related: [
      { href: "/guides/how-to-reduce-pdf-file-size", label: "How to make a scanned PDF smaller", note: "Why scans and PDFs get big, and what shrinks them." },
      { href: "/guides/how-to-scan-a-document-to-pdf", label: "How to scan a document to PDF", note: "Scan pages so they compress well." },
      { href: "/delete-pdf-pages", label: "Delete pages from a PDF", note: "Send only the pages that are needed." },
      { href: "/tools/compress-image", label: "Compress an image", note: "Shrink a photo before it goes into a PDF." },
      { href: "/guides/how-to-compress-a-pdf-to-200kb", label: "How to compress a PDF to 200 KB", note: "For small limits such as 200 KB or 100 KB, and how many scanned pages fit." },
    ],
  },
  {
    // Added 2026-12-05. Intent: "compress pdf to 200kb", "compress pdf under 200 kb", "reduce pdf size to 200kb",
    // "compress pdf to 100kb". Application portals often cap each document at a few hundred KB; this is the
    // small-target companion to how-to-compress-a-pdf-to-1mb-or-2mb (which owns 500 KB / 1 MB / 2 MB).
    // Labels and limits match components/tools/CompressTool.tsx ("More options", "Aim for a specific size",
    // "Custom size…", "Target of 200 KB reached.", "Try stronger compression", "Image size") and utils/compress
    // (MIN_TARGET_BYTES 20 KB, STRONG_MIN_BYTES 200 KB, formatBytes counts 1 KB as 1,024 bytes).
    // The "how many pages fit" table was MEASURED on 2026-12-05 on five real phone photos of documents from
    // Wikimedia Commons (A4 letter, both sides of a handout, receipts, a handwritten bill), run through the app's own
    // edge detection, perspective warp, export settings (4096 px long side, JPEG 0.92) and compressPdf in Node
    // (sharp + pdf.js renderer, as tests/compress/run.mjs), look left on Original, target 200 KB:
    // 1 page 105-194 KB (Medium/High), and 56-95 KB with a 100 KB target; 2 pages 125-146 KB; 3 pages 156-196 KB
    // (Maximum); 4 pages 213-252 KB standard, 155-181 KB stronger; 5 pages 283 KB standard, 208 KB stronger.
    // Dense text stayed clearly readable at Maximum and readable but softer after the strongest redraw.
    // Looks compared on the same photos: after compression Grayscale was smallest (~3% under Original), Auto ~15%
    // larger and Black & White ~20-30% larger, although Black & White was ~23% smaller before compressing.
    // Re-measure before changing these figures.
    slug: "how-to-compress-a-pdf-to-200kb",
    title: "How to Compress a PDF to 200 KB (or 100 KB) for Free",
    description:
      "Get a PDF under 200 KB or 100 KB for an online application: set a custom target, see how many scanned pages fit, and what to do when it will not. Free.",
    h1: "How to compress a PDF to 200 KB",
    intro:
      "To compress a PDF to 200 KB, open the [free PDF compressor](/tools/compress-pdf), choose your file, open More options, choose Custom size… under Aim for a specific size, enter 190 KB, and choose Compress PDF. Up to three scanned pages usually fit; four need the stronger option, and five or more usually do not, so this guide also shows how many pages fit, how to get a file down when it is too big, and how to shrink a photo or signature to 200 KB instead. Your file is compressed in your browser and is not uploaded.",
    published: "2026-12-05",
    updated: "2026-12-05",
    sections: [
      {
        h2: "Compress a PDF to 200 KB, step by step",
        steps: [
          "Open the [PDF compressor](/tools/compress-pdf) and choose your PDF. Its current size appears as soon as you choose it.",
          "Open More options. Under Aim for a specific size, choose Custom size…, type 190 and leave the unit on KB. (Why 190 and not 200 is explained below.)",
          "Choose Compress PDF. FreePDFScanner tries the lightest compression first and only goes stronger if it has to, so you keep as much quality as the limit allows.",
          "Read the result. If it says Target of 190 KB reached, open the file and check that the small print is still readable, then choose Download compressed file.",
          "If it says the target could not be reached, it still shows the smallest good result. Follow the steps under If it will not fit.",
        ],
      },
      {
        h2: "How many scanned pages fit in 200 KB?",
        paragraphs: [
          "Most PDFs that are too big for an upload form are scans: each page is a photo, and photos are big. We measured how far the compressor gets with a 200 KB target on real phone photos of documents (a letter, a printed handout, receipts and a handwritten bill), scanned with FreePDFScanner and its look left on Original. Your own pages will differ a little, but the pattern holds.",
        ],
        table: {
          caption: "Measured size of scanned A4 text pages compressed with a 200 KB target",
          head: ["Scanned pages", "Standard compression", "With Try stronger compression"],
          rows: [
            ["1 page", "About 100 to 195 KB: fits, at a light level", "Not needed"],
            ["2 pages", "About 125 to 145 KB: fits", "Not needed"],
            ["3 pages", "About 155 to 195 KB: fits, at Maximum", "Not needed"],
            ["4 pages", "About 215 to 250 KB: too big", "About 155 to 180 KB: fits, with softer text"],
            ["5 pages", "About 285 KB: too big", "About 210 KB: just misses"],
          ],
        },
        notes: [
          "As a rule of thumb, a full scanned page took about 55 to 75 KB at Maximum, and a receipt or small note less. So 200 KB holds about three scanned pages, and 100 KB holds one. Small print stayed clearly readable at Maximum; after Try stronger compression it was softer but still readable. A PDF made on a computer (from Word, for example) has real text instead of photos and is often far smaller; if one is over 200 KB, pictures or embedded fonts are usually the reason.",
        ],
      },
      {
        h2: "Aim for 190 KB, not 200",
        paragraphs: [
          "FreePDFScanner counts 1 KB as 1,024 bytes, as Windows does, but some upload forms count 1 KB as 1,000 bytes. By that count, 200 KB is only about 195 KB here, and some forms also reject a file that is exactly at the limit. A target of 190 KB clears both with almost no loss of quality. For a 100 KB limit, use 95 KB.",
        ],
      },
      {
        h2: "If it will not fit",
        bullets: [
          "Choose Try stronger compression. It appears after a result that misses your target, for files of 200 KB or more. It redraws every page as a smaller picture, which got a four-page scan under 200 KB in our tests, but the text can no longer be selected and small print becomes softer. Zoom in and check it before you send it.",
          "Send only the pages the form asks for. [Delete the pages you do not need](/delete-pdf-pages), then compress again. A form that asks for an ID usually needs the photo page, not every page of the document.",
          "If the form accepts more than one file, scan each page as its own PDF instead of one long file. Each page then has the whole 200 KB to itself.",
          "Leave the look on Original or Grayscale. In our tests, Black & White pages came out about 20 to 30% larger after compression, and shadows can turn into black patches.",
          "Crop each page to the paper before you create the PDF. In the [scanner](/scan), choose Edit page, then Adjust crop, so the table or background around the sheet is not part of the picture.",
          "Start from the original file each time. Compressing an already compressed file again rarely helps and can make text harder to read.",
        ],
      },
      {
        h2: "Compress a PDF to 100 KB",
        paragraphs: [
          "The steps are the same: choose Custom size… and enter 95 KB. In our measurements every single scanned page fitted, at about 55 to 95 KB, with standard compression. Two full pages usually will not fit in 100 KB; send one page per file, or try Try stronger compression and check the text carefully. The smallest target you can set is 20 KB.",
        ],
      },
      {
        h2: "Need a photo or signature under 200 KB instead?",
        paragraphs: [
          "Many application forms ask for a passport photo or a signature as a picture file (JPG or PNG) rather than a PDF. Use the [image compressor](/tools/compress-image): choose the picture, open More options, set Custom size… to the limit (for example 190 KB, 95 KB or 45 KB), and choose a smaller Image size, such as Up to 800 px, if the form also limits the width and height. A photo almost always fits easily because it is a single picture. If the form wants the photo inside a PDF, [convert the image to PDF](/convert/image-to-pdf) after compressing it.",
        ],
      },
      {
        h2: "Check the file before you upload it",
        bullets: [
          "Open the compressed PDF and zoom in on the smallest print: names, numbers and dates must still be easy to read. A form checker may reject an unreadable scan even if the size is right.",
          "Check the size on your device before uploading: on Windows, right-click the file and choose Properties; on a Mac, select it and press Command-I; on iPhone, touch and hold it in Files and choose Get Info.",
          "Keep the original. Compression makes a separate copy and never changes your file, so you can try again from the original with different settings.",
        ],
      },
    ],
    tool: {
      href: "/tools/compress-pdf",
      label: "Compress a PDF to 200 KB now",
      blurb: "Free, no account, and your file stays in your browser.",
    },
    related: [
      { href: "/guides/how-to-compress-a-pdf-to-1mb-or-2mb", label: "How to compress a PDF to 1 MB or 2 MB", note: "For larger limits such as 500 KB, 1 MB or 2 MB." },
      { href: "/guides/how-to-reduce-pdf-file-size", label: "How to make a scanned PDF smaller", note: "Why scans get big, and what shrinks them." },
      { href: "/tools/compress-image", label: "Compress an image", note: "For a photo or signature that must be under 200 KB." },
      { href: "/delete-pdf-pages", label: "Delete pages from a PDF", note: "Send only the pages the form asks for." },
    ],
  },
  {
    // Search Console (90 days to 2026-11-30): 21 impressions at position 28.9, the best of any guide;
    // Google shows no query text (too rare). Similar searches return "is smallpdf safe" / "are my files
    // safe using ilovepdf" pages, so 2026-12-02 added a short safety section (deletion times from each
    // tool's own site, read 2026-12-02; see ilovepdf-alternatives-compared), and fixed the test itself:
    // clear the log BEFORE choosing the file (some sites upload on selection), uploads in pieces,
    // Safari/Firefox, phones. The original test steps and wording are kept.
    slug: "how-to-check-a-pdf-site-does-not-upload-your-file",
    title: "How to Check Whether a PDF Website Uploads Your File",
    description:
      "A quick browser test to see if a PDF website uploads your file, including ours, what to expect from a browser-only tool, and whether free PDF sites are safe.",
    h1: "How to check if a PDF site uploads your file",
    intro:
      "To check whether a PDF website uploads your file, open your browser's developer tools (F12), choose the Network tab, clear it, then choose a small test file and run the tool. If a request about the size of your file is sent, the file was uploaded; if not, it was processed in your browser. Many free PDF sites send your file to a server to process it, and others work entirely in your browser. Instead of taking any site's word for it, you can check in about a minute, and the test works on any website, including this one.",
    published: "2026-10-11",
    updated: "2026-12-02",
    sections: [
      {
        h2: "The test, step by step",
        steps: [
          "Open the tool in a desktop browser and press F12 (or Ctrl+Shift+I; on a Mac, Option-Command-I) to open the developer tools. Choose the Network tab.",
          "Click the clear button in the Network tab so the list is empty, and tick Preserve log if you see it. Do this before you choose a file: some sites start uploading the moment you pick it, before you press any button.",
          "Choose a small, non-sensitive test file and run the tool: convert, compress or whatever the page does.",
          "Look at the list of requests. Click any request that uses POST or PUT, and open its Payload or Request tab. If your file is being uploaded, you will see a large request carrying the file's contents, and its size will be close to the size of your file.",
          "Compare sizes. Sort the list by size. A tool that uploads a 5 MB file must send roughly 5 MB somewhere. Some sites send a file in several smaller pieces, so add up the requests sent right after you chose the file.",
        ],
        notes: [
          "In Safari, first turn on Show features for web developers (Safari > Settings > Advanced), then choose Develop > Show Web Inspector and the Network tab. Firefox and Edge open the same Network panel with F12.",
        ],
      },
      {
        h2: "What you should expect to see on a browser-only tool",
        bullets: [
          "Small requests for analytics, advertising and page scripts. These are normal, and they do not contain your document.",
          "On FreePDFScanner, the text-recognition engine files are downloaded from FreePDFScanner itself the first time you use OCR. That is a download to your device, not an upload of your file.",
          "No request whose size matches your file.",
          "If you accept analytics cookies, FreePDFScanner sends usage events such as which tool was opened. If you accept session recordings, Microsoft Clarity may record page interactions, with pages that show your documents masked. The Network test checks whether your file is uploaded; it does not show everything a page might record, so read the [privacy policy](/privacy) too.",
        ],
      },
      {
        h2: "A second check: go offline",
        paragraphs: [
          "Load the tool, then turn off your internet connection (airplane mode, or the Offline setting in the Network tab) and run it on your test file. A tool that works in your browser can often still process the file. A tool that needs a server will fail. This is a hint rather than proof, because a tool might need to fetch extra files the first time it runs, so use it alongside the Network check.",
        ],
      },
      {
        h2: "Checking on a phone",
        paragraphs: [
          "Phone browsers have no Network panel, so the offline check is the practical test there: open the tool, let the page finish loading, switch on airplane mode, then choose a test file and run it. If it still works, the file was handled on your phone. For a full check, run the Network test on a computer; the same website behaves the same way on both.",
        ],
      },
      {
        h2: "When a file is deliberately sent",
        paragraphs: [
          "Some features are meant to store a file. On FreePDFScanner, the scanner has a Save to account button. It asks you to sign in, and when you choose it, the PDF you created is sent to your account's private storage, because that is the point of saving it. Nothing is saved unless you choose that button. The tools that process a file locally do not upload it.",
          "Check any site's privacy policy as well. It should say which features use a server and which do not. Ours is the [FreePDFScanner privacy policy](/privacy).",
        ],
      },
      {
        h2: "Are free PDF websites safe?",
        paragraphs: [
          "Most well-known PDF websites upload your file to their servers, protect the transfer with encryption, and say they delete uploads after a set time: for example, Smallpdf says after 1 hour, iLovePDF up to 2 hours and Soda PDF within 24 hours. For everyday files that is usually fine. The trade-off is that the file still leaves your device and sits for a while on a server you do not control, which matters for an ID, a contract, a medical letter or a bank statement. For those, use a tool that works in your browser or software on your own device, and run the test above if you are not sure which kind a site is. [Free iLovePDF alternatives compared](/guides/ilovepdf-alternatives-compared) lists which popular tools upload and which do not.",
        ],
      },
      {
        h2: "Be careful with sensitive files",
        bullets: [
          "Test with a harmless file first, not your passport or contract.",
          "Browser extensions can read what you open. Use a private window with extensions off for sensitive documents.",
          "If a site asks you to upload a file and you cannot tell what happens to it, use software installed on your own device instead.",
        ],
      },
    ],
    tool: {
      href: "/tools",
      label: "See the PDF tools",
      blurb: "Free, no account for the core tools. Run the test above on any of them.",
    },
    related: [
      { href: "/convert/image-to-pdf", label: "Convert images to PDF", note: "A quick tool to test with." },
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Another easy test." },
      { href: "/tools/protect-pdf", label: "Protect a PDF with a password", note: "Lock a file before you share it." },
      { href: "/guides/ilovepdf-alternatives-compared", label: "Free iLovePDF alternatives compared", note: "Which popular tools upload your file, and when they delete it." },
    ],
  },
  {
    slug: "ilovepdf-alternatives-compared",
    // Search Console (90 days to 2026-11-30): "ilovepdf alternative" (59 impressions, position ~80),
    // "soda pdf vs ilovepdf" (26), "i love pdf alternative", "ilovepdf vs smallpdf". Rewritten 2026-12-02
    // to compare named tools. Every competitor fact comes from that tool's own pricing, FAQ or tool
    // page as read on 2026-12-02 (iLovePDF pricing + FAQ, smallpdf.com/pricing + /compress-pdf,
    // sodapdf.com/pricing + /pdf-tools/compress-pdf, sejda.com/pricing + /privacy, tools.pdf24.org FAQ,
    // stirling.com + /pricing, bentopdf.com FAQ + /licensing). Recheck them before changing a fact,
    // and do not add prices or exact quotas: they change too often to stay true.
    title: "iLovePDF Alternatives: Smallpdf, Soda PDF, PDF24 Compared",
    description:
      "Free iLovePDF alternatives compared: Smallpdf, Soda PDF, Sejda, PDF24, Stirling PDF, BentoPDF and FreePDFScanner. Free limits, uploads and file deletion.",
    h1: "Free iLovePDF alternatives compared",
    intro:
      "The best iLovePDF alternative depends on three things: whether you mind uploading your file, how much you need to do for free, and whether you want a desktop app. This page compares seven alternatives on those points, using what each one says on its own website, then answers two common questions: iLovePDF or Soda PDF, and iLovePDF or Smallpdf. We make FreePDFScanner, one of the tools listed, so we also say plainly what it does not do.",
    published: "2026-10-11",
    updated: "2026-12-12",
    sections: [
      {
        h2: "iLovePDF alternatives at a glance",
        paragraphs: [
          "Most free PDF websites work the same way: you upload a file, their server does the job, and you download the result. A few do the work inside your browser instead, and some can run on your own computer or server. That difference matters most for private documents such as contracts, IDs and bank statements.",
        ],
        table: {
          caption: "iLovePDF and seven alternatives compared by where files are processed, free use, file deletion and apps",
          head: ["Tool", "Where your file is processed", "Free use", "Uploaded files deleted", "Apps"],
          rows: [
            ["iLovePDF", "On its servers", "Free with limits on each tool; Premium removes ads and adds OCR", "Kept for up to 2 hours", "Desktop (Windows, Mac) and mobile apps with Premium"],
            ["Smallpdf", "On its servers", "Free plan with daily download limits; Pro adds text editing and OCR", "After 1 hour", "Windows and mobile apps"],
            ["Soda PDF", "On its servers", "Online tools: 2 files a day, up to 3 MB each", "Within 24 hours", "Windows desktop app"],
            ["Sejda", "On its servers (Sejda Web) or on your computer (Sejda Desktop)", "Free with page and hourly limits, no sign-up", "After processing (no time given)", "Desktop app on a paid plan"],
            ["PDF24 Tools", "On its servers, in the EU", "Free with no stated limits, supported by ads", "After 1 hour", "Free Windows desktop app (PDF24 Creator)"],
            ["Stirling PDF", "On your own computer or server when self-hosted, or on Stirling Cloud", "Manual tools free for individuals", "Your choice when self-hosted", "Desktop app for Windows, macOS and Linux"],
            ["BentoPDF", "In your browser", "Free, no file limits, no sign-up", "Nothing is uploaded", "None; works in a browser"],
            ["FreePDFScanner", "In your browser", "Free, no account, supported by ads", "Nothing is uploaded", "None; works in a browser and can be added to a phone's home screen"],
          ],
        },
        notes: [
          "Taken from each tool's own pricing, FAQ and tool pages in December 2026. Free limits and plans change often, so check the tool's site before you rely on a detail.",
        ],
      },
      {
        h2: "iLovePDF vs Soda PDF",
        paragraphs: [
          "Both process files on their servers. iLovePDF says it keeps uploaded files for at most 2 hours; Soda PDF says it deletes them within 24 hours.",
          "For free use, iLovePDF is the more generous of the two: its free tools have per-tool limits and accept fairly large files, while Soda PDF's free online tools are limited to 2 files a day of up to 3 MB each. Soda PDF's strength is its Windows desktop editor, sold as a subscription (it does not offer a one-off licence). iLovePDF offers desktop apps for Windows and Mac and mobile apps with Premium.",
          "If you need one or two small jobs a day, either will do. If you need more free jobs or bigger files, iLovePDF fits better. If you mainly want a full desktop editor on Windows, look at Soda PDF.",
        ],
      },
      {
        h2: "iLovePDF vs Smallpdf",
        paragraphs: [
          "These two are the closest match. Both process files on their servers, both are free with limits (Smallpdf counts daily downloads, iLovePDF limits each tool), and both sell a subscription that removes the limits and adds OCR and other advanced tools. Smallpdf says it deletes files after 1 hour; iLovePDF keeps them for up to 2 hours. Both have desktop and mobile apps. In practice the choice comes down to which free limits you hit first for the tools you use most.",
        ],
      },
      {
        h2: "Alternatives that do not upload your file",
        bullets: [
          "In your browser: BentoPDF and FreePDFScanner do the work on your own device, so the file never leaves it. Speed and file size depend on your device's memory.",
          "On your computer: Sejda Desktop processes documents locally, and PDF24 offers a free Windows program, PDF24 Creator.",
          "On your own server: Stirling PDF can be self-hosted, which suits a business that wants PDF tools without sending files to a third party. It needs some technical setup.",
          "Any website can claim it does not upload files. [Check it yourself in one minute](/guides/how-to-check-a-pdf-site-does-not-upload-your-file) with your browser's network panel.",
        ],
      },
      {
        h2: "Where FreePDFScanner fits",
        paragraphs: [
          "FreePDFScanner is free, supported by ads, and runs in your browser, with no account for the core tools. Its focus is paper: you can [scan documents with your phone or computer camera](/scan) and get a clean PDF. It can also [convert Word, Excel and images to and from PDF](/convert), [edit and sign PDFs](/tools/pdf-editor), [compress PDFs and images](/tools/compress-pdf), [extract text with OCR](/tools/ocr) and [password-protect a PDF](/tools/protect-pdf).",
        ],
      },
      {
        h2: "What FreePDFScanner does not do",
        bullets: [
          "OCR reads English only, up to 30 pages at a time, and gives you text to copy or correct. It does not add a hidden text layer to make the PDF itself searchable.",
          "PDFs made from scans are page images, so their text is not selectable.",
          "A PDF you open is limited to its first 50 pages, and very large files depend on your device's memory.",
          "It converts PDF to PowerPoint, but not PowerPoint to PDF, and there is no desktop program or self-hosted version.",
        ],
      },
      {
        h2: "Which should you pick?",
        bullets: [
          "A quick job on a file that is not sensitive: iLovePDF, Smallpdf or PDF24 are all fine. PDF24 states no free limits at all.",
          "You do not want the file uploaded and prefer a website: an in-browser tool such as FreePDFScanner or BentoPDF.",
          "You want to scan paper with your phone and then convert or sign it in one place: FreePDFScanner.",
          "You want a desktop program: PDF24 Creator (free, Windows), or Sejda Desktop, Soda PDF or the iLovePDF and Smallpdf apps on a paid plan.",
          "You need open-source code, automation or your own server: Stirling PDF.",
          "You need a searchable PDF from a scan, OCR in another language, or heavy text editing: a paid plan from one of the server-based tools is built for that.",
        ],
      },
      {
        h2: "How this comparison was made",
        paragraphs: [
          "We publish FreePDFScanner, so we are not a neutral reviewer. Every fact about another tool on this page comes from that tool's own website (its pricing, FAQ or tool pages), read on 2 December 2026, and we have left out prices and exact quotas because they change often. If something here is out of date, check the tool's own site, which is always the final word.",
        ],
      },
    ],
    tool: {
      href: "/tools",
      label: "Try the PDF tools",
      blurb: "Free, the core tools need no account, and your files stay on your device.",
    },
    related: [
      { href: "/guides/how-to-check-a-pdf-site-does-not-upload-your-file", label: "How to check if a PDF site uploads your file", note: "A one-minute browser test." },
      { href: "/scan", label: "Scan a document to PDF", note: "Use your phone or computer camera." },
      { href: "/convert", label: "Convert files to and from PDF", note: "Word, Excel and images, in your browser." },
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Make a PDF smaller for email or upload." },
      { href: "/guides/free-camscanner-alternative", label: "Free CamScanner alternatives", note: "CamScanner, Adobe Scan and built-in phone scanners compared." },
    ],
  },
  {
    // Added 2026-11-24. Intent: "how to convert pdf to word", "pdf to word keep formatting",
    // "convert scanned pdf to word". Leads to /convert/pdf-to-word (the tool page targets the
    // transactional "pdf to word converter" query; this answers the how and the why).
    // 2026-12-02: Search Console said "URL is unknown to Google" (no impressions since publishing).
    // Reworked before requesting indexing: direct answer, Word and Google Docs methods, phones,
    // the converter's preview. Labels match components/convert/PdfToWordTool.tsx.
    slug: "how-to-convert-pdf-to-word",
    title: "How to Convert PDF to Word for Free (and Keep It Editable)",
    description:
      "Convert a PDF to an editable Word document for free: step by step, scanned PDFs, other ways with Word or Google Docs, and how to fix a result that looks wrong.",
    h1: "How to convert PDF to Word",
    intro:
      "To convert a PDF to Word, open the [free PDF to Word converter](/convert/pdf-to-word), choose your PDF, choose Convert to Word, then Download Word file. You get a .docx you can edit in Microsoft Word, Google Docs or LibreOffice, and the PDF is converted in your browser rather than uploaded. How good the result is depends on the PDF: a file exported from Word or another program converts well, while a scan has to be read with text recognition first. Below: the steps, other ways to do it (including in Word itself), and how to judge and fix the result.",
    published: "2026-11-24",
    updated: "2026-12-02",
    sections: [
      {
        h2: "First, check what kind of PDF you have",
        paragraphs: [
          "Open the PDF and try to select a sentence. If the words highlight, it is a digital PDF with real text, and the conversion can rebuild headings, paragraphs, lists and tables from it. If nothing highlights, or the whole page selects like a photo, it is a scan: the words are only pixels, and they must be recognised (OCR) before they can become editable text.",
        ],
      },
      {
        h2: "Convert a PDF to Word, step by step",
        steps: [
          "Open the [PDF to Word converter](/convert/pdf-to-word) and choose your PDF (up to 100 pages). There is nothing to install and no account to create.",
          "Choose Convert to Word. Digital pages convert in seconds; scanned pages are read one at a time, so a long scan takes longer. You can cancel at any point.",
          "Read the summary. It lists how many headings, paragraphs, list items and tables were rebuilt, which pages were read with text recognition, and a preview of the first items under What was rebuilt.",
          "Choose Download Word file and open the .docx in Microsoft Word, Google Docs, LibreOffice or another word processor. Headings, paragraphs, lists, tables and text styles such as bold and italic come across as real Word formatting.",
        ],
      },
      {
        h2: "Convert PDF to Word on a phone",
        paragraphs: [
          "The converter works the same in a phone's browser on iPhone and Android, with no app to install. Open the [PDF to Word converter](/convert/pdf-to-word), choose the PDF from your files, convert it, and download the .docx. Then open it in the Microsoft Word or Google Docs app to edit it. Long scanned PDFs take longer on a phone, because each page is read on the device.",
        ],
      },
      {
        h2: "Other ways to convert PDF to Word",
        bullets: [
          "Microsoft Word: recent versions of Word for Windows and Mac can open a PDF directly. Choose File > Open and pick the PDF; Word warns that it will convert it and that the result may not look exactly like the original, then opens an editable copy you can save as .docx.",
          "Google Docs: upload the PDF to Google Drive, right-click it and choose Open with > Google Docs. Docs makes an editable copy, and File > Download > Microsoft Word (.docx) saves it as a Word file. The layout is often simplified, so check tables and pictures.",
          "Online converters that upload your file: most PDF websites send the PDF to their server to convert it. That is fine for everyday files; for a contract or ID, a converter that works in your browser keeps the file on your device. [Here is how to check whether a site uploads your file](/guides/how-to-check-a-pdf-site-does-not-upload-your-file).",
        ],
      },
      {
        h2: "What converts well, and what needs tidying",
        bullets: [
          "Converts well: single-column documents such as letters, reports, CVs and forms with plain text, headings, bullet lists and simple tables.",
          "Usually needs tidying: multi-column layouts, text wrapped around pictures, and exact spacing. A PDF stores where each line sits on the page, not the paragraphs and columns Word works with, so these are rebuilt as well as possible.",
          "Not copied: pictures inside the PDF. Insert them again in Word if you need them.",
          "Not supported: password-protected PDFs. Open the file with its password and save an unprotected copy first, if you are allowed to.",
        ],
      },
      {
        h2: "Converting a scanned PDF to Word",
        paragraphs: [
          "Scanned pages are read with English text recognition and added to the Word file as plain paragraphs. Up to 30 scanned pages are read in one conversion. Scanned pages beyond that, and any page with no readable text at all, are left out, and the summary says which, so for a long scan convert it in parts. Recognition is good on sharp, straight, well-lit pages and worse on photos taken at an angle, small print or handwriting, so read the result before you rely on it. If you only need the words rather than a Word file, [extracting the text with OCR](/tools/ocr) lets you check and copy it page by page. [How to extract text from a scanned PDF](/guides/how-to-extract-text-from-a-scanned-pdf) explains what affects accuracy.",
        ],
      },
      {
        h2: "When the result looks wrong",
        bullets: [
          "Text in the wrong order: the PDF probably has columns. Copy the paragraphs into place in Word, or convert just the pages you need.",
          "Odd line breaks inside paragraphs: use Word's Find and Replace to remove manual line breaks, or reflow the paragraph by hand.",
          "Garbled words on a scan: rescan the page flat and in good light, then convert again. The [document scanner](/scan) straightens and cleans up pages before you make the PDF.",
          "You only need to change a few words: it can be quicker to [edit the PDF directly](/tools/pdf-editor) by typing over it, or to [fill in and sign the form](/fill-and-sign-pdf), than to convert.",
        ],
      },
      {
        h2: "Going the other way",
        paragraphs: [
          "When you have finished editing, [convert the Word document back to PDF](/convert/word-to-pdf) to send it. If you are writing something new rather than fixing an old file, [create a Word document](/create-word-document) from a blank page instead.",
        ],
      },
    ],
    tool: {
      href: "/convert/pdf-to-word",
      label: "Convert a PDF to Word now",
      blurb: "Free, no account, and your PDF is converted in your browser, not uploaded.",
    },
    related: [
      { href: "/convert/word-to-pdf", label: "Convert Word to PDF", note: "Turn your edited .docx back into a PDF." },
      { href: "/tools/ocr", label: "Extract text with OCR", note: "Copy the words from a scanned page." },
      { href: "/convert/pdf-to-excel", label: "Convert PDF to Excel", note: "For tables you want to calculate with." },
      { href: "/tools/pdf-editor", label: "Edit a PDF", note: "Change a few words without converting." },
    ],
  },
  {
    // Added 2026-11-24. Intent: "how to password protect a pdf", "how to lock a pdf",
    // "how to encrypt a pdf for email". Leads to /tools/protect-pdf.
    // 2026-12-02: indexed; Search Console (90 days) 27 impressions at ~77 for "how to password protect a
    // pdf file", "...for free", "how to encrypt a pdf file for email (for free)", "add password to pdf".
    // Reworked: direct answer, emailing, choosing a password, Word and Mac methods, removing a password.
    // Labels and rules match components/tools/ProtectTool.tsx and utils/protect/rules.ts
    // (MIN_PASSWORD_LENGTH, DEFAULT_PROTECT_OPTIONS); change this guide when those change.
    slug: "how-to-password-protect-a-pdf",
    title: "How to Password Protect a PDF (Free, Without Uploading)",
    description:
      "Password protect a PDF for free before you email it: step by step, how strong it is, what print and copy limits do, how to share the password, and Word or Mac.",
    h1: "How to password protect a PDF",
    intro:
      "To password protect a PDF, open [Protect PDF](/tools/protect-pdf), choose your file, type a password twice, and choose Protect PDF, then Download protected PDF. Anyone who opens the copy must enter the password first, so a file sent to the wrong address or left in a shared folder cannot be read. It is free, needs no account, and the file and password stay in your browser rather than being uploaded. Below: the steps, how to encrypt a PDF for email, how strong the protection is, and other ways in Word or on a Mac.",
    published: "2026-11-24",
    updated: "2026-12-02",
    sections: [
      {
        h2: "Password protect a PDF, step by step",
        steps: [
          "Open [Protect PDF](/tools/protect-pdf) and choose your PDF (up to 100 MB). A JPG, PNG or WebP picture also works: it is turned into a one-page PDF first.",
          "Under Password to open the PDF, type a password of at least 6 characters, then type it again under Confirm password.",
          "Under What people who open it may do, choose what to allow once the file is open: Print the document and Copy text and images start ticked, Edit or change it starts unticked. Change them if you need to.",
          "Choose Protect PDF. The file is encrypted on your device, and the protected copy is checked to make sure it opens only with your password.",
          "Choose Download protected PDF. Your original file is not changed. Open the downloaded copy once to check that it asks for the password, before you send it.",
        ],
      },
      {
        h2: "Encrypt a PDF before you email it",
        steps: [
          "If the PDF is close to your email's attachment limit, [compress it](/tools/compress-pdf) first: do any compressing, signing or editing before you add the password.",
          "Protect it as above and attach the protected copy, not the original.",
          "Send the password separately, for example by text message or a phone call, never in the same email.",
        ],
        notes: [
          "The person you send it to does not need FreePDFScanner or an account. Any normal PDF reader asks for the password when they open it.",
        ],
      },
      {
        h2: "How strong is the protection?",
        paragraphs: [
          "The PDF is encrypted with AES-256, the strongest standard encryption in the PDF format, and it opens in normal PDF readers such as Adobe Acrobat Reader, browser PDF viewers and the preview apps on phones and computers. In practice its strength depends on your password: a long password that is not a word, name or date is far harder to guess than a short one.",
        ],
      },
      {
        h2: "Choosing a good password",
        bullets: [
          "Longer beats clever. Three or four unrelated words together, such as a short phrase only you would think of, are easier to remember and harder to guess than a short jumble.",
          "Avoid names, birthdays, phone numbers and anything printed in the document itself.",
          "Plain letters and numbers work in every PDF app; some apps handle other characters differently, so test the copy before you send it.",
          "Use a different password for each document you send to different people.",
        ],
      },
      {
        h2: "What print, copy and edit limits really do",
        paragraphs: [
          "The open password is the real lock: without it the file cannot be read. The print, copy and edit settings are different. They are instructions that PDF apps are expected to honour once the file is open, and most do, but they are not encryption and some apps ignore them. Treat them as a polite request, and rely on the password to keep the file private.",
        ],
      },
      {
        h2: "Sharing the password safely",
        bullets: [
          "Send the password by a different route from the file: the PDF by email, the password by text message or phone call.",
          "Avoid putting the password in the email subject, the file name or the same message as the attachment.",
          "Keep a note of it. If the password is forgotten, the file cannot be opened, and FreePDFScanner never sees it, so it cannot be recovered.",
        ],
      },
      {
        h2: "Other ways to password protect a PDF",
        bullets: [
          "Microsoft Word on Windows: when you save a document as a PDF (File > Save As, then choose PDF), choose Options and tick Encrypt the document with a password. This only works for documents you are saving from Word.",
          "Mac: open the PDF in Preview, choose File > Export, tick Encrypt and enter the password twice. Preview's Permissions settings can also limit printing and copying.",
          "Adobe Acrobat and many other PDF websites can add a password too. Most PDF websites upload the file to do it; for a private document, a tool that works in your browser keeps it on your device. [Here is how to check whether a site uploads your file](/guides/how-to-check-a-pdf-site-does-not-upload-your-file).",
        ],
      },
      {
        h2: "Removing a password",
        paragraphs: [
          "FreePDFScanner adds passwords but does not remove them. If it is your file and you know the password, open it in your PDF app with the password and save or export an unprotected copy: on a Mac, Preview's File > Export without Encrypt ticked does this. Without the password, a properly encrypted PDF cannot be opened, which is the point of protecting it.",
        ],
      },
      {
        h2: "Before you protect it",
        paragraphs: [
          `Finish your changes first: once it is protected, the PDF must be opened with its password before it can be edited. If you still need to [sign the PDF](/tools/sign-pdf) or [make it smaller](/tools/compress-pdf), do that, then protect the final copy. A PDF that already has a password or restrictions is not changed; remove those first.${
            OFFICE_PROTECTION
              ? " Word, Excel and PowerPoint files can be protected in their own format instead of being turned into a PDF: [protect a Word document](/tools/protect-word), [an Excel workbook](/tools/protect-excel) or [a PowerPoint presentation](/tools/protect-powerpoint)."
              : " A Word or Excel file can be [converted to PDF](/convert/word-to-pdf) and then protected."
          }`,
        ],
      },
    ],
    tool: {
      href: "/tools/protect-pdf",
      label: "Password protect a PDF now",
      blurb: "Free, no account, and the file and password never leave your device.",
    },
    related: [
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Make it small enough to email first." },
      { href: "/tools/sign-pdf", label: "Sign a PDF online", note: "Sign before you lock it." },
      { href: "/guides/how-to-check-a-pdf-site-does-not-upload-your-file", label: "How to check if a PDF site uploads your file", note: "See for yourself that the file stays on your device." },
    ],
  },
  {
    // Added 2026-11-24. Intent: "how to convert excel to pdf", "excel to pdf fit to one page",
    // "excel to pdf columns cut off". Leads to /convert/excel-to-pdf.
    // 2026-12-02: indexed; Search Console shows "convert excel to pdf in landscape" and "how to save
    // excel sheet as pdf without cutting off". Reworked: direct answer, Automatic orientation, the
    // scale-then-split rule, header rows, print areas, and the Excel and Google Sheets methods.
    // Behaviour matches utils/convert/excelToPdf.ts (MIN_SCALE, auto orientation, footer, warnings)
    // and components/convert/ExcelToPdfTool.tsx labels; change this guide when those change.
    slug: "how-to-convert-excel-to-pdf",
    title: "How to Convert Excel to PDF Without Cutting Off Columns",
    description:
      "Convert Excel to PDF without cutting off columns: landscape, fit to width, very wide sheets, and the same in Excel or Google Sheets. Free, in your browser.",
    h1: "How to convert Excel to PDF without cutting off columns",
    intro:
      "To convert Excel to PDF without cutting off columns, open the [free Excel to PDF converter](/convert/excel-to-pdf), choose your .xlsx or CSV file, leave Page orientation on Automatic (or pick Landscape), and choose Convert to PDF. A sheet that is too wide for the page is turned to landscape and scaled down to fit, and if that would make the text too small to read, its columns continue on the next page instead of being cut off. Below: the steps, how to keep a wide sheet on one page width, how to do the same in Excel or Google Sheets, and what carries over.",
    published: "2026-11-24",
    updated: "2026-12-02",
    sections: [
      {
        h2: "Convert Excel to PDF, step by step",
        steps: [
          "Open the [Excel to PDF converter](/convert/excel-to-pdf) and choose an .xlsx or .xlsm workbook or a CSV file (up to 15 MB and 20,000 rows). You do not need Excel installed, and the file is converted in your browser rather than uploaded.",
          "Under Sheets to include, tick the sheets you want in the PDF. Each sheet shows its size in rows and columns, and empty sheets are skipped.",
          "Choose a Page orientation: Automatic (the starting choice) uses landscape for any sheet that is too wide for a portrait page; Portrait or Landscape applies to every sheet. Untick Show gridlines if you want a cleaner look.",
          "Choose Convert to PDF. You see the page count and any warnings, for example that a sheet was too wide and continues on following pages. Every page has the sheet name and Page x of y at the bottom.",
          "Choose Download PDF or Print, and open the PDF once to check it before you send it. Changed an option? Choose Convert again.",
        ],
      },
      {
        h2: "Keep wide sheets on one page width",
        paragraphs: [
          "A sheet that is a little too wide is scaled down to fit the page. When fitting it would make the text too small to read (below about 55% of its normal size), the columns are split into groups that continue on the following pages, so nothing is cut off but a row may carry on over a page. To keep a table on one page width:",
        ],
        bullets: [
          "Use Landscape (or Automatic): on the A4 pages the converter uses, landscape gives about 40% more width than portrait.",
          "Hide the columns you do not need to share in Excel first. Hidden columns, rows and sheets are left out of the PDF, as they are in Excel's own export.",
          "Narrow very wide columns and turn on text wrapping for long text, so a single cell does not set the width of the whole page.",
          "Split one very wide sheet into two sheets that each fit, and include both.",
        ],
      },
      {
        h2: "Fit a sheet on one page in Excel itself",
        steps: [
          "On the Page Layout tab, choose Orientation > Landscape.",
          "In the Scale to Fit group, set Width to 1 page and leave Height on Automatic. (Or in File > Print, change No Scaling to Fit All Columns on One Page.)",
          "To repeat the heading row on every page, choose Page Layout > Print Titles and set Rows to repeat at top.",
          "Save it as a PDF: on Windows, File > Save As (or File > Export) and choose PDF; on a Mac, File > Save As and choose PDF as the file format.",
        ],
        notes: [
          "These Excel settings (print areas, scaling and print titles) are used by Excel's own export. The FreePDFScanner converter does not read them: it converts the filled part of each sheet with its own fitting rules, as described above.",
        ],
      },
      {
        h2: "Convert Excel to PDF in Google Sheets",
        paragraphs: [
          "Open the sheet in Google Sheets and choose File > Download > PDF. In the settings that open, set Page orientation to Landscape and Scale to Fit to width, choose whether to export the current sheet or the whole workbook, then choose Export. An .xlsx file you upload to Google Drive can be opened in Google Sheets first.",
        ],
      },
      {
        h2: "What carries over, and what does not",
        bullets: [
          "Kept: values with their Excel number and date formats, column widths, fonts, colours, fills, borders and merged cells.",
          "Not kept: charts, pictures, shapes and conditional formatting. The converter warns you when a sheet has pictures. If you need a chart in the PDF, export that sheet from Excel itself.",
          "Not used: Excel's print area, page breaks and print titles. The whole filled area of each sheet is converted, and the heading row is not repeated on following pages; for a long table where that matters, use Excel's Print Titles and export from Excel.",
          "Text outside the Latin alphabet (for example Chinese, Arabic or emoji) cannot be shown and appears as a question mark, and the converter tells you how many characters were affected.",
          "The older .xls format is not supported: open it in Excel and save it as .xlsx first. Formulas appear as their last saved results; open and save the file in Excel first if the results may be out of date.",
        ],
      },
      {
        h2: "After converting",
        paragraphs: [
          "Need the numbers back out of a PDF later? [Convert the PDF to Excel](/convert/pdf-to-excel). To send several documents as one file, [merge the PDFs](/merge-pdf). If the PDF is too big to email, [compress it](/tools/compress-pdf); if the workbook itself is too big because of pictures, [compress the Excel file](/tools/compress-excel) instead of converting it.",
        ],
      },
    ],
    tool: {
      href: "/convert/excel-to-pdf",
      label: "Convert Excel to PDF now",
      blurb: "Free, no account, and your spreadsheet is converted in your browser.",
    },
    related: [
      { href: "/convert/pdf-to-excel", label: "Convert PDF to Excel", note: "Pull tables out of a PDF into a spreadsheet." },
      { href: "/convert/word-to-pdf", label: "Convert Word to PDF", note: "For documents rather than spreadsheets." },
      { href: "/merge-pdf", label: "Merge PDF files", note: "Send several sheets or documents as one PDF." },
      { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Make the finished PDF smaller." },
    ],
  },
  {
    // Added 2026-12-05. Intent: "camscanner alternative (free, no watermark, no app)", "adobe scan alternative",
    // "microsoft lens alternative", "scan to pdf without an app". Small browser-tool blogs rank for these;
    // FreePDFScanner is itself a scanner, so this is the comparison it fits best.
    // Competitor facts come only from each maker's own site, read 2026-12-05:
    //  - camscanner.com (home page and /faq): apps for iOS, Android, HarmonyOS, Windows, macOS plus CamScanner Web;
    //    files synced and backed up to its cloud; cloud OCR uploads images; removing the watermark and QR code
    //    needs Premium; signatures, Scan to Word, Scan to Excel, ID card scan are Premium; basic accounts get
    //    10 OCR recognitions. (Its pricing page returned no content, so no prices.)
    //  - adobe.com/acrobat/mobile/scanner-app.html: free to download, iOS 15+ / Android 8+, sign in with an Adobe ID
    //    to reach files on other devices, scans stored in Adobe Document Cloud, OCR makes searchable PDFs, Acrobat
    //    Pro trial offered for combining, converting and passwords. Watermark not mentioned, so none is claimed.
    //  - support.microsoft.com/lens: "Retirement of Microsoft Lens"; Microsoft points people to the OneDrive app.
    // Recheck those pages before changing a fact. Our own facts: scanner labels in components/scanner
    // (Use camera, Upload document, Scan another page, Adjust crop, Whole page, Create PDF), uploads 25 MB each,
    // PDF imports 50 pages (utils/scanner/pdfImport.ts), OCR English, 30 pages a run (utils/ocr/config.ts).
    slug: "free-camscanner-alternative",
    title: "Free CamScanner Alternative: Scan to PDF Without an App",
    description:
      "A free CamScanner alternative with no app, no account and no watermark. CamScanner, Adobe Scan and phone scanners compared, then scan to PDF in your browser.",
    h1: "Free CamScanner alternatives: scan to PDF with no app and no watermark",
    intro:
      "If you want CamScanner without the watermark, the app or the account, you have two good free options: the scanner already built into your phone, or a scanner that runs in your web browser. The quickest is to open the [free online document scanner](/scan), photograph each page and choose Create PDF; nothing is installed, no account is needed and the PDF has no watermark. Below: how CamScanner, Adobe Scan and the built-in scanners compare, using what each maker says on its own website, how to scan without an app step by step, and where each option falls short. We make FreePDFScanner, one of the options, so we say plainly what it does not do.",
    published: "2026-12-05",
    updated: "2026-12-05",
    sections: [
      {
        h2: "CamScanner alternatives at a glance",
        paragraphs: [
          "Scanner apps all do the same core job: photograph a page, find its edges, flatten it and save a PDF. They differ in what is free, whether you must install something or sign in, and whether your scans are sent to the maker's servers.",
        ],
        table: {
          caption: "CamScanner and free alternatives compared by what you install, where scans go and what the free version includes",
          head: ["Scanner", "What you install", "Where your scans go", "Free version"],
          rows: [
            ["CamScanner", "App for iPhone, Android, HarmonyOS, Windows or Mac; also a web app", "Synced and backed up to CamScanner's cloud; its cloud OCR uploads your images", "Free scanning; removing the CamScanner watermark and QR code needs Premium, as do signatures and Scan to Word or Excel"],
            ["Adobe Scan", "App for iPhone (iOS 15 or later) or Android (8.0 or later)", "Stored in Adobe Document Cloud; sign in with an Adobe ID to reach them on other devices", "Free to download, with OCR; Adobe offers an Acrobat Pro trial for combining, converting and passwords"],
            ["Microsoft Lens", "Retired by Microsoft", "Microsoft now points people to the scanner in the OneDrive app", "No longer available"],
            ["iPhone and iPad (Files or Notes)", "Nothing: built in", "Saved where you choose, such as a folder in Files", "Free"],
            ["Android (Google Drive)", "Google Drive app, usually preinstalled", "Saved to your Google Drive", "Free, with a Google account"],
            ["FreePDFScanner", "Nothing: runs in any browser on a phone or computer", "Stays on your device; pages are processed in your browser", "Free, no account, no watermark, supported by ads"],
          ],
        },
        notes: [
          "Taken from camscanner.com, adobe.com and support.microsoft.com in December 2026. Free plans change, so check the maker's own site before you rely on a detail.",
        ],
      },
      {
        h2: "Why people look for a CamScanner alternative",
        bullets: [
          "The watermark: CamScanner's own help pages say that removing its watermark and QR code from exported files needs Premium.",
          "Paid extras: signing a document and turning a scan into Word or Excel are Premium features in CamScanner, and its basic accounts get a small number of OCR text recognitions.",
          "Privacy: CamScanner syncs files to its cloud and its cloud OCR uploads your images. For an ID, a contract or a bank statement you may prefer a scanner that keeps the file on your device.",
          "No app wanted: on a work computer, a borrowed phone or a phone that is short of storage, opening a web page is easier than installing an app and signing up.",
          "Microsoft Lens has been retired, so its users need somewhere else to scan.",
        ],
      },
      {
        h2: "Scan to PDF without an app, step by step",
        paragraphs: [
          "This works in the browser on iPhone, Android, Windows, Mac and Chromebook. You need a camera (or photos you already took), a flat surface and good light.",
        ],
        steps: [
          "Open the [online PDF scanner](/scan) and choose Use camera. Allow camera access when your browser asks. To use photos or a PDF you already have, choose Upload document instead.",
          "Hold the camera above the page and take the photo. The edges of the paper are found and the page is straightened for you.",
          "Choose Scan another page for each next page. The pages go into one PDF in the order you took them.",
          "Check each page. Choose Edit page to fix the edges with Adjust crop (drag the corners, or choose Whole page), turn a sideways page, or pick a look: Auto for most documents, Black & White for crisp text, Grayscale to keep some tone.",
          "Choose Create PDF, then Download PDF. There is no watermark, and you did not need an account.",
        ],
        notes: [
          "To open the scanner like an app next time, add FreePDFScanner to your phone's home screen from your browser's menu (Add to Home Screen). The [scan to PDF with your phone](/scan-to-pdf) page has more on phone scanning, and the [full scanning guide](/guides/how-to-scan-a-document-to-pdf) covers flatbed scanners and every device.",
        ],
      },
      {
        h2: "Do the Premium jobs for free after you scan",
        paragraphs: [
          "Most of what scanner apps charge for can be done on the finished PDF in the same browser, still without uploading it:",
        ],
        bullets: [
          "Sign it: [add a drawn, typed or uploaded signature](/tools/sign-pdf), or [fill in and sign a form](/fill-and-sign-pdf).",
          "Copy the words: [extract the text with OCR](/tools/ocr) and copy it or download it as a .txt file.",
          "Turn it into Word: [convert the PDF to Word](/convert/pdf-to-word); scanned pages are read with OCR first.",
          "Make it small enough to email or upload: [compress the PDF](/tools/compress-pdf) with a size estimate before you commit.",
          "Lock it: [password-protect the PDF](/tools/protect-pdf) before you send it.",
          "Join several scans: [merge PDF files](/merge-pdf) into one.",
        ],
      },
      {
        h2: "Use the scanner already on your phone",
        paragraphs: [
          "If you only need a quick PDF and do not want any extra tools, your phone may already be enough. On iPhone and iPad, open the Files app, tap the More button (three dots) and choose Scan Documents; the Notes app has the same option inside a note. On Android, open Google Drive, tap New (the + button) and choose Scan; the PDF is saved to your Drive. Both are free. If you then need to sign, compress or convert the PDF, open it in the tools above.",
        ],
      },
      {
        h2: "What FreePDFScanner does not do",
        bullets: [
          "It takes one photo at a time: choose Scan another page for each page. There is no automatic batch capture of a stack of pages.",
          "The PDF is made of page images, so its text is not selectable. OCR gives you the text to copy, in English only and up to 30 pages at a time, but it does not add a hidden text layer to make the PDF searchable.",
          "There is no app to install, so you need an internet connection to open the site; the pages themselves are processed on your device.",
          "Uploaded photos can be up to 25 MB each, and a PDF you open is limited to its first 50 pages.",
        ],
      },
      {
        h2: "Which should you pick?",
        bullets: [
          "You want a free PDF with no watermark, no app and no account: a browser scanner such as FreePDFScanner, or the scanner built into your phone.",
          "The document is private, such as an ID or a contract: a scanner that keeps the file on your device. Any site can claim it does not upload files, so [check it yourself](/guides/how-to-check-a-pdf-site-does-not-upload-your-file).",
          "You want your scans backed up and the same files on every device: CamScanner or Adobe Scan, which store scans in their clouds.",
          "You need a searchable PDF straight from the scanner, or OCR in another language: Adobe Scan or CamScanner are built for that.",
          "You used Microsoft Lens: Microsoft points to the scanner in the OneDrive app; any option above also works.",
        ],
      },
      {
        h2: "How this comparison was made",
        paragraphs: [
          "We publish FreePDFScanner, so we are not a neutral reviewer. Every fact about another scanner on this page comes from its maker's own website (camscanner.com, adobe.com and support.microsoft.com), read on 5 December 2026. We have left out prices and exact quotas where the maker's page did not state them clearly, because they change often. If something here is out of date, the maker's own site is the final word.",
        ],
      },
    ],
    tool: {
      href: "/scan",
      label: "Scan a document to PDF now",
      blurb: "Free, no app, no account and no watermark. Your pages stay in your browser.",
    },
    related: [
      { href: "/scan-to-pdf", label: "Scan to PDF with your phone", note: "Use your phone's camera as a scanner, in the browser." },
      { href: "/guides/how-to-scan-a-document-to-pdf", label: "How to scan a document to PDF", note: "Every device, plus flatbed scanners and printers." },
      { href: "/tools/sign-pdf", label: "Sign a PDF online", note: "Add your signature to a scanned form." },
      { href: "/tools/ocr", label: "Extract text with OCR", note: "Copy the words from your scan." },
      { href: "/guides/ilovepdf-alternatives-compared", label: "Free iLovePDF alternatives compared", note: "For PDF tools rather than scanning." },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
