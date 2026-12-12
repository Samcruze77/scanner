// The public landing pages and what each one says.
//
// Every entry is a page that really does the thing it is about (or is the hub that
// leads to it), and each has its own explanation: what it does, how it works, what
// files it takes, its honest limits, and what happens to the person's document.
// Nothing here is templated by swapping a keyword, and nothing is hidden: it is all
// rendered as ordinary visible text under the tool (components/seo/SeoContent.tsx).
//
// Facts come from the product itself (see the limits in utils/*): file-size and page
// limits, English-only OCR, image-based exported PDFs. If a limit changes there, change
// it here too.

import { FEATURES } from "../features/plans";

const WORD_PROTECTION = FEATURES["protect.docx"].implemented;

export interface RelatedLink {
  href: string;
  // The link text: describes where it goes, in plain words.
  label: string;
  // One short line on why someone would go there next.
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Crumb {
  name: string;
  path: string;
}

export interface LandingPage {
  path: string;
  // <title> without the site name (added by the title template).
  title: string;
  description: string;
  h1: string;
  intro: string;
  crumbs: Crumb[];
  // For a keyword page whose tool lives on another route: the button that opens it.
  cta?: { href: string; label: string };
  // Structured data: what the app is called and what it can really do.
  appName: string;
  features: string[];
  how: string[];
  // Who and what it is good for.
  goodFor: string;
  formats: string;
  limits: string[];
  privacy: string;
  faq: FaqItem[];
  related: RelatedLink[];
}

// Shared wording so the privacy promise is identical, and true, everywhere.
const PRIVATE =
  "Your file is processed in your browser, on your own device. It is not uploaded to FreePDFScanner's servers. FreePDFScanner counts basic usage, such as which tool was opened, but never sees what is inside your document.";

const LINKS = {
  scan: { href: "/scan", label: "Scan a document to PDF", note: "Photograph or upload pages and export one PDF." },
  editor: { href: "/tools/pdf-editor", label: "Edit a PDF online", note: "Crop, rotate, reorder pages and add text or a signature." },
  sign: { href: "/tools/sign-pdf", label: "Sign a PDF online", note: "Draw, type or upload your signature." },
  annotate: { href: "/tools/annotate", label: "Annotate a PDF", note: "Text, highlights, drawings and check marks." },
  ocr: { href: "/tools/ocr", label: "Extract text with OCR", note: "Read text from scans and photos." },
  protectPdf: { href: "/tools/protect-pdf", label: "Password protect a PDF", note: "Lock a PDF so it asks for a password to open." },
  compressPdf: { href: "/tools/compress-pdf", label: "Compress a PDF", note: "Make a PDF smaller to email or upload." },
  compressWord: { href: "/tools/compress-word", label: "Compress a Word document", note: "Shrink the pictures inside a .docx." },
  compressExcel: { href: "/tools/compress-excel", label: "Compress an Excel file", note: "Shrink the pictures inside an .xlsx." },
  editImage: { href: "/tools/edit-image", label: "Edit an image", note: "Crop, rotate, resize and adjust a photo." },
  compressImage: { href: "/tools/compress-image", label: "Compress an image", note: "Reduce a photo's file size." },
  imageToPdf: { href: "/convert/image-to-pdf", label: "Convert images to PDF", note: "Turn photos and pictures into one PDF." },
  wordToPdf: { href: "/convert/word-to-pdf", label: "Convert Word to PDF", note: "Turn a .docx file into a PDF." },
  pdfToWord: { href: "/convert/pdf-to-word", label: "Convert PDF to Word", note: "Get an editable .docx from a PDF." },
  pdfToPowerPoint: { href: "/convert/pdf-to-powerpoint", label: "Convert PDF to PowerPoint", note: "Turn each page into a slide with editable text." },
  excelToPdf: { href: "/convert/excel-to-pdf", label: "Convert Excel to PDF", note: "Turn a spreadsheet into a tidy PDF." },
  pdfToExcel: { href: "/convert/pdf-to-excel", label: "Convert PDF to Excel", note: "Pull tables out of a PDF." },
  pdfToJpg: { href: "/convert/pdf-to-jpg", label: "Convert PDF to JPG", note: "Turn each PDF page into a JPG image." },
  pdfToPng: { href: "/convert/pdf-to-png", label: "Convert PDF to PNG", note: "Turn each PDF page into a lossless PNG image." },
  convert: { href: "/convert", label: "All file converters", note: "Word, Excel, CSV, images and PDF." },
  tools: { href: "/tools", label: "All PDF tools", note: "Edit, sign, compress and extract text." },
  createWord: { href: "/create-word-document", label: "Create a Word document", note: "Write a new document from a blank page and download a .docx." },
  guideCreateWord: { href: "/guides/how-to-create-a-word-document-from-scratch", label: "How to create a Word document from scratch", note: "Step-by-step, including saving and downloading." },
  mergePdf: { href: "/merge-pdf", label: "Merge PDF files", note: "Combine several PDFs into one." },
  splitPdf: { href: "/split-pdf", label: "Split a PDF", note: "Cut a PDF into several files, or extract the pages you need." },
  deletePages: { href: "/delete-pdf-pages", label: "Delete pages from a PDF", note: "Remove pages, or keep only the ones you need." },
  rotatePdf: { href: "/rotate-pdf", label: "Rotate PDF pages", note: "Turn sideways pages the right way up." },
  cropPdf: { href: "/crop-pdf", label: "Crop PDF pages", note: "Trim margins or keep one part of a page." },
  fillSign: { href: "/fill-and-sign-pdf", label: "Fill in and sign a PDF form", note: "Type in the blanks, tick boxes and sign." },
  imageToText: { href: "/image-to-text", label: "Convert an image to text", note: "Copy the words out of a photo or screenshot." },
  guideCompress200: { href: "/guides/how-to-compress-a-pdf-to-200kb", label: "How to compress a PDF to 200 KB", note: "For small limits such as 200 KB or 100 KB." },
  guideCompressTarget: { href: "/guides/how-to-compress-a-pdf-to-1mb-or-2mb", label: "How to compress a PDF to 1 MB or 2 MB", note: "Get under an upload limit." },
  guideReduceSize: { href: "/guides/how-to-reduce-pdf-file-size", label: "How to make a scanned PDF smaller", note: "Why scans are big, and what shrinks them." },
  guideCamScanner: { href: "/guides/free-camscanner-alternative", label: "Free CamScanner alternatives", note: "Scan with no app, no account and no watermark." },
  guideScan: { href: "/guides/how-to-scan-a-document-to-pdf", label: "How to scan a document to PDF", note: "Phone, computer or flatbed scanner, with tips for a clearer scan." },
  guideSign: { href: "/guides/how-to-sign-a-pdf-online", label: "How to sign a PDF online", note: "Use a photo of your real signature, sign forms, and what it is valid for." },
  guideImages: { href: "/guides/how-to-convert-images-to-pdf", label: "How to convert images to PDF", note: "Combine photos into one PDF, or use your phone's built-in way." },
  guidePdfToWord: { href: "/guides/how-to-convert-pdf-to-word", label: "How to convert PDF to Word", note: "What converts well, what needs tidying, and scanned PDFs." },
  guideProtectPdf: { href: "/guides/how-to-password-protect-a-pdf", label: "How to password protect a PDF", note: "How strong it is, and how to share the password safely." },
  guideAlternatives: { href: "/guides/ilovepdf-alternatives-compared", label: "Free iLovePDF alternatives compared", note: "Which free PDF tools upload your file, and their free limits." },
  guideExcelToPdf: { href: "/guides/how-to-convert-excel-to-pdf", label: "How to convert Excel to PDF", note: "Keep wide sheets readable and know what carries over." },
} satisfies Record<string, RelatedLink>;

export const HOME_CRUMB: Crumb = { name: "Home", path: "/" };
const TOOLS_CRUMB: Crumb = { name: "Tools", path: "/tools" };
const CONVERT_CRUMB: Crumb = { name: "Convert", path: "/convert" };

export const LANDING_PAGES: LandingPage[] = [
  {
    path: "/scan",
    // Bing's top queries for this page (2026-11): "pdf scanner", "scan to pdf", "free pdf scanner".
    title: "Scan to PDF Online: Free PDF Scanner",
    description:
      "Scan documents to PDF with your phone camera or upload photos. Edges are straightened for you; crop, enhance and sign, then download one PDF. Free, no sign-up.",
    h1: "Scan documents to PDF online",
    intro:
      "Use your camera or upload a file, tidy up the pages, and export one clean PDF. It is free, needs no account, and your pages stay in your browser.",
    crumbs: [{ name: "Scan", path: "/scan" }],
    appName: "FreePDFScanner document scanner",
    features: [
      "Scan pages with your camera or upload photos",
      "Automatic edge detection, crop and rotate",
      "Enhance, grayscale and black and white modes",
      "Add text, highlights, drawings and a signature",
      "Reorder pages and export one PDF",
      "Print, download or save to your account",
    ],
    how: [
      "Add pages. Tap Use camera to photograph each page, or upload photos, a PDF, or a Word or Excel file.",
      "Tidy each page. Edges are found and the page is straightened for you. Crop by hand, rotate, pick Auto, Grayscale or Black & White, and adjust brightness and contrast.",
      "Add what you need. Type text, highlight, draw or place your signature, and reorder or remove pages.",
      "Create the PDF. Download it, print it, or save it to your account if you are signed in.",
    ],
    goodFor:
      "Receipts, contracts, forms, ID copies, homework and notes: anything on paper that needs to become one PDF. It works in a phone or desktop browser, so there is no app to install.",
    formats:
      "Photos (JPG, PNG and other image types, up to 25 MB each), PDFs (the first 50 pages), Word (.docx), Excel (.xlsx) and CSV. Word, Excel and CSV files are converted to PDF first.",
    limits: [
      "The PDF is made from page images, so its text is not selectable. Use text recognition (OCR) if you need to copy the words.",
      "Automatic edge detection works best on a page lying on a plain, contrasting surface in good light. You can always adjust the crop by hand.",
      "The camera needs your browser's permission and a secure (https) connection.",
      "Guest scans are not kept. Download the PDF before you leave, or sign in to save it to your account.",
    ],
    privacy: `${PRIVATE} Only if you choose Save to account is the finished PDF stored for you.`,
    faq: [
      { q: "Is this scanner really free?", a: "Yes. Scanning, editing, signing, printing and downloading are free and need no account. FreePDFScanner is supported by ads." },
      { q: "Can I scan with my phone?", a: "Yes. Open FreePDFScanner in your phone's browser, tap Use camera and allow camera access. You can also upload photos you have already taken." },
      { q: "Does it add a watermark?", a: "No. The PDF you download has no FreePDFScanner watermark." },
      { q: "Can I put several pages into one PDF?", a: "Yes. Add more pages, reorder them, then create a single PDF from all of them." },
    ],
    related: [LINKS.ocr, LINKS.compressPdf, LINKS.sign, LINKS.editor, LINKS.imageToPdf, LINKS.guideScan],
  },
  {
    path: "/tools/pdf-editor",
    title: "Free PDF Editor: Add Text, Sign & Reorder Pages",
    description:
      "Open a PDF or photos, crop, rotate and reorder pages, add text, marks and your signature, then save one PDF. Free, in your browser, nothing uploaded.",
    h1: "Edit a PDF online",
    intro:
      "Crop, rotate and reorder pages, then add text, marks and your signature on top. Everything happens in your browser and needs no account.",
    crumbs: [TOOLS_CRUMB, { name: "PDF editor", path: "/tools/pdf-editor" }],
    appName: "FreePDFScanner PDF editor",
    features: [
      "Crop, rotate and straighten pages",
      "Reorder and remove pages",
      "Enhance, grayscale and black and white modes",
      "Add text, highlights, drawings, check marks, dates and signatures",
      "Save the result as one PDF",
    ],
    how: [
      "Upload a PDF or images. Each page opens as a picture you can work on.",
      "Choose a page to open the page editor. Crop, rotate, and change brightness or contrast.",
      "Select Add text, signature & marks to type, highlight, draw or sign on the page.",
      "Reorder or remove pages, then create and download the PDF.",
    ],
    goodFor:
      "Filling in and marking up forms, signing a contract, tidying a scan, removing a page or putting pages in a new order, without installing anything.",
    formats: "PDF files (the first 50 pages) and images (JPG, PNG and more, up to 25 MB each). Word and Excel files are converted to PDF first.",
    limits: [
      "This is a page-level editor. It adds text and marks on top of pages; it does not rewrite the text that is already in a PDF.",
      "Pages that come from a PDF keep their own text, sharpness and size in the saved file, and what you add is drawn on top as real PDF content. A page you enhance (Grayscale, Black & White, brightness, contrast) and any photo or scan is saved as a picture, so its text is not selectable.",
      "Password-protected PDFs cannot be opened. Remove the password first.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I change the existing text in a PDF?", a: "No. You can cover, mark up and add to a page, but this editor does not rewrite text that is already in the PDF." },
      { q: "Will my editing be saved in the same PDF?", a: "You save the result as a new PDF; your original file is never changed." },
      { q: "Do I need an account?", a: "No. Editing, signing and downloading work without one. An account is only for saving documents to your History." },
    ],
    related: [LINKS.sign, LINKS.annotate, LINKS.compressPdf, LINKS.ocr, LINKS.scan],
  },
  {
    path: "/tools/sign-pdf",
    title: "Sign PDF Online Free: No Account Needed",
    description:
      "Sign a PDF online by drawing, typing or uploading your signature, then place and resize it. Free, no account, and your file stays in your browser.",
    h1: "Sign a PDF online",
    intro:
      "Add your signature to a PDF without printing it. Draw, type or upload your signature, place it where it belongs, then download the signed PDF.",
    crumbs: [TOOLS_CRUMB, { name: "Sign PDF", path: "/tools/sign-pdf" }],
    appName: "FreePDFScanner PDF signer",
    features: [
      "Draw, type or upload a signature",
      "Choose ink colour",
      "Drag to place, drag the corner to resize",
      "Reuse the signature on other pages",
      "Download the signed PDF",
    ],
    how: [
      "Upload the PDF you want to sign (or a photo of the document).",
      "Open the page that needs your signature and choose the signature tool.",
      "Draw your signature, type your name, or upload a picture of your signature. A PNG with a transparent background looks best.",
      "Drag it into place, resize it, then create and download the signed PDF.",
    ],
    goodFor:
      "Contracts, permission slips, rental and job paperwork, and forms that ask for a signature on a page, without printing, signing and scanning them again.",
    formats: "PDF files and images for the document, and a picture of your signature if you upload one. A PNG with a transparent background looks best.",
    limits: [
      "This places an image of your signature on the page, like signing on paper. It is not a certificate-based digital signature, and whether a signature is accepted is up to the person or organisation asking for it.",
      "Pages that come from a PDF keep their own text, sharpness and size in the saved file, and what you add is drawn on top as real PDF content. A page you enhance (Grayscale, Black & White, brightness, contrast) and any photo or scan is saved as a picture, so its text is not selectable.",
      "A signature can be remembered on this device if you tick the option; it is never uploaded.",
    ],
    privacy: `${PRIVATE} A saved signature stays in this browser only and you can remove it at any time.`,
    faq: [
      { q: "Do I need an account to sign a PDF?", a: "No. Signing works for guests, with no sign-up." },
      { q: "Is a signature made here legally binding?", a: "That depends on where you are and what the document is. FreePDFScanner places your signature image on the page; it does not provide a certified digital signature or legal advice." },
      { q: "Can I sign more than one page?", a: "Yes. Open each page in turn; your last signature is offered again so you do not need to redraw it." },
    ],
    related: [LINKS.guideSign, LINKS.editor, LINKS.annotate, LINKS.scan, LINKS.compressPdf],
  },
  {
    path: "/tools/add-image",
    title: "Add an Image to a PDF: Passport Photo, Logo or Stamp",
    description:
      "Insert a passport photograph, logo, stamp or any picture into a PDF or scanned document. Move, resize, crop and rotate it, then download. Free, in your browser.",
    h1: "Add an image to a PDF",
    intro:
      "Place a passport photograph, company logo, stamp or any other picture on a page of your PDF, scan or document. Drag it into position, resize it, crop it, then download the finished PDF.",
    crumbs: [TOOLS_CRUMB, { name: "Add Image", path: "/tools/add-image" }],
    appName: "FreePDFScanner image inserter",
    features: [
      "Add JPG, PNG and WebP pictures",
      "Add several pictures to one document",
      "Drag to move, drag the corner to resize without stretching",
      "Crop and rotate before or after placing",
      "Photo sizes in millimetres, such as 35 x 45 mm",
      "Replace, remove, undo and redo",
    ],
    how: [
      "Upload your PDF, Word or Excel file, or a photo of the document, and open the page that needs the picture.",
      "Choose Add image, then choose the picture from your device.",
      "Rotate or crop it if needed. For a photo with a set size, pick the size and drag the box over the face.",
      "Place it, drag it into position and resize it, then create and download the PDF.",
    ],
    goodFor:
      "CVs and job applications, school and visa forms, ID and membership forms, letterheads with a logo, and any form that needs a photo stuck on it.",
    formats: "JPG, PNG and WebP pictures up to 20 MB each. The document can be a PDF, a Word (.docx) or Excel (.xlsx) file, a CSV or an image.",
    limits: [
      "Pictures are placed on top of the page. Existing text in the document is not rewritten.",
      "The result is a PDF. A Word or Excel file is converted to PDF first, so the picture is added to that PDF and your original .docx or .xlsx is not changed.",
      "Pages that come from a PDF keep their own text, sharpness and size in the saved file, and what you add is drawn on top as real PDF content. A page you enhance (Grayscale, Black & White, brightness, contrast) and any photo or scan is saved as a picture, so its text is not selectable.",
      "Passport and ID photo sizes are different for every country and application. Check the size you need; the sizes offered are exact in the downloaded PDF printed at Actual size (100%) with Fit to page off. The Print button fits the page to the paper, so a photo comes out slightly smaller.",
      "HEIC, GIF, SVG and BMP pictures are not supported. Save them as JPG or PNG first.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I insert my passport photograph into a PDF?", a: "Upload the form, open the page, choose Add image, pick your photograph, choose the photo size your application asks for, then place it and drag it into position." },
      { q: "Can I add more than one picture?", a: "Yes. Choose Add image again for each one. Each picture can be moved, resized, replaced or removed on its own." },
      { q: "Can I put a picture in a Word document and keep it as a Word file?", a: "Not here. A Word document is turned into a PDF first, and the picture is added to that PDF. The finished file is a PDF." },
      { q: "Is my picture uploaded?", a: "No. The picture is read and placed in your browser and is never sent to FreePDFScanner's servers." },
    ],
    related: [LINKS.sign, LINKS.editor, LINKS.annotate, LINKS.compressPdf, LINKS.scan],
  },
  {
    path: "/tools/annotate",
    title: "Annotate PDF: Add Text, Highlight & Draw",
    description:
      "Annotate a PDF online: add text, highlights, freehand drawings, check marks, X marks, dates and signatures, then save one PDF. Free, in your browser.",
    h1: "Annotate a PDF online",
    intro:
      "Mark up a document with text, highlights, drawings, check marks, X marks, dates and signatures, all in one editor and all in your browser.",
    crumbs: [TOOLS_CRUMB, { name: "Annotate", path: "/tools/annotate" }],
    appName: "FreePDFScanner PDF annotator",
    features: [
      "Add text with size, colour and style",
      "Highlight areas",
      "Draw freehand",
      "Place check marks, X marks and dates",
      "Add a signature",
      "Undo, redo and zoom",
    ],
    how: [
      "Upload a PDF or images and open the page you want to mark up.",
      "Choose a tool: Text, Draw, Highlight, Check, X, Date or Signature.",
      "Tap or drag on the page. Move a mark by dragging it and resize it by dragging its corner dot.",
      "Tap Done, repeat on other pages, then create and download the PDF.",
    ],
    goodFor:
      "Reviewing and commenting on documents, ticking boxes on a form, highlighting key lines, circling a detail, or dating and initialling a page.",
    formats: "PDF files (the first 50 pages) and images (up to 25 MB each).",
    limits: [
      "Marks are drawn on top of the page. The existing text in a PDF is not editable.",
      "Pages that come from a PDF keep their own text, sharpness and size in the saved file, and what you add is drawn on top as real PDF content. A page you enhance (Grayscale, Black & White, brightness, contrast) and any photo or scan is saved as a picture, so its text is not selectable.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I add text to a PDF?", a: "Choose the Text tool, tap where the text should go and type. You can change its size, colour, bold and italic afterwards." },
      { q: "How do I highlight in a PDF?", a: "Choose Highlight and drag across the area. You can pick a highlight colour and delete a highlight you no longer want." },
      { q: "Can I undo a mistake?", a: "Yes. Undo and Redo step through your changes on the page, and Delete removes the selected mark." },
    ],
    related: [LINKS.sign, LINKS.editor, LINKS.scan, LINKS.ocr],
  },
  {
    path: "/tools/ocr",
    title: "Free OCR Online: Extract Text from PDF or Image",
    description:
      "Extract text from scanned PDFs and photos with free OCR that runs in your browser. English text, up to 30 pages at a time. Nothing is uploaded.",
    h1: "Extract text from a PDF or image (OCR)",
    intro:
      "Turn a scanned PDF or a photo of a document into text you can search, edit and copy. The text recognition runs in your browser, so your document stays on your device.",
    crumbs: [TOOLS_CRUMB, { name: "OCR", path: "/tools/ocr" }],
    appName: "FreePDFScanner OCR",
    features: [
      "Read text from scanned PDFs and photos",
      "Runs in the browser",
      "Edit and search the recognised text",
      "Copy the text to the clipboard",
    ],
    how: [
      "Upload a scanned PDF or a photo of a page. Straighten and crop it first if it is crooked.",
      "Under the page controls, open More options and choose Extract text.",
      "Wait while each page is read. The first run downloads the text engine, so it takes a little longer.",
      "Review the text in the Extracted text panel, correct anything that is wrong, then use Copy text.",
    ],
    goodFor:
      "Pulling the words out of a scanned letter, a photographed page, a receipt or a screenshot so you can paste, search or reuse them.",
    formats: "Scanned PDFs (the first 50 pages) and photos or screenshots (JPG, PNG and more, up to 25 MB each).",
    limits: [
      "English only for now.",
      "Up to 30 pages are read in one run.",
      "Accuracy depends on the scan. A sharp, well-lit, straight page reads best; handwriting and unusual fonts read poorly. Check the result before you rely on it.",
      "The text is shown and copied. It is not added to the PDF as a hidden text layer, and it is not saved as a file.",
    ],
    privacy: `${PRIVATE} The text engine is served from FreePDFScanner itself, not a third-party service.`,
    faq: [
      { q: "Can I start a brand-new Word document instead?", a: "Yes. OCR reads the words that are already on a scan or photo. To write a new document from a blank page, use Create Word Document, which downloads a .docx you can keep editing in Word." },
      { q: "Is the OCR free?", a: "Yes. Basic text recognition is free and needs no account." },
      { q: "Is my document sent to a server?", a: "No. Recognition runs in your browser, so the pages never leave your device." },
      { q: "Does it support other languages?", a: "Not yet. It reads English text only." },
      { q: "Will it make my PDF searchable?", a: "No. It gives you the text to copy, but the PDF you export is still made of page images." },
    ],
    related: [LINKS.createWord, LINKS.scan, LINKS.pdfToWord, LINKS.editor, LINKS.compressPdf],
  },
  {
    path: "/tools/compress-pdf",
    title: "Compress PDF Online: Reduce PDF File Size",
    description:
      "Shrink a PDF with a quality-to-size slider and a live size estimate. Free and in your browser, so your file is not uploaded.",
    h1: "Compress PDF online",
    intro:
      "Make a PDF small enough to email or upload. Slide from higher quality to a smaller file, see the estimated size first, and keep your original untouched.",
    crumbs: [TOOLS_CRUMB, { name: "Compress PDF", path: "/tools/compress-pdf" }],
    appName: "FreePDFScanner PDF compressor",
    features: [
      "Five quality-to-size levels",
      "Size estimate before you compress",
      "Optional target file size",
      "Text stays selectable unless you choose stronger compression",
      "Original file is never changed",
    ],
    how: [
      "Choose a PDF (up to 100 MB).",
      "Move the slider to pick a level and check the estimated size. Open More options to aim for a specific size instead.",
      "Choose Compress PDF.",
      "Download the smaller file, or try another level.",
    ],
    goodFor:
      "PDFs full of photos or scans that are too big to email, upload to a form, or keep on your phone.",
    formats: "PDF files up to 100 MB.",
    limits: [
      "PDFs that are mostly text are already compact and shrink very little. Their text and layout are never touched.",
      "If a result would not be smaller, you get your original back rather than a bigger file.",
      "Try stronger compression redraws each page as a picture: the file gets much smaller, but the text can no longer be selected or searched.",
      "Password-protected PDFs are not supported.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I compress a PDF without losing quality?", a: "Start at the lighter levels. They recompress the pictures inside the PDF and leave the text alone, and the estimate shows the size you can expect before you commit." },
      { q: "Can I compress a PDF to a specific size?", a: "Yes. Under More options, enter a target size and FreePDFScanner picks the lightest level that fits. If it cannot fit without wrecking quality, it tells you." },
      { q: "Is there a file size limit?", a: "PDFs up to 100 MB. There is no daily limit and no account is needed." },
    ],
    related: [LINKS.guideCompressTarget, LINKS.guideCompress200, LINKS.guideReduceSize, LINKS.compressImage, LINKS.scan, LINKS.editor, LINKS.imageToPdf],
  },
  {
    path: "/tools/protect-pdf",
    title: "Protect PDF: Password Protect a PDF Online for Free",
    description:
      "Lock a PDF with a password in your browser. Free, no account or sign-in, and your file and password never leave your device.",
    h1: "Protect a PDF with a password",
    intro:
      "Add a password so your PDF asks for it before it opens. Choose whether people may print, copy or edit it. No account, and nothing is uploaded: the file is locked on your own device.",
    crumbs: [TOOLS_CRUMB, { name: "Protect PDF", path: "/tools/protect-pdf" }],
    appName: "FreePDFScanner PDF protector",
    features: [
      "Password required to open the PDF",
      "AES-256 encryption, opens in normal PDF readers",
      "Optional limits on printing, copying and editing",
      "Runs in your browser: no upload, no account",
      "Original file is never changed",
    ],
    how: [
      "Choose a PDF (up to 100 MB), or a JPG, PNG or WebP picture to lock as a one-page PDF.",
      "Type a password and confirm it.",
      "Tick what people may do with the PDF once it is open: print, copy, edit.",
      "Choose Protect PDF, then download the locked copy and open it once to check the password.",
    ],
    goodFor:
      "Sending a contract, ID scan, payslip or medical letter by email or chat when you want only the person who knows the password to read it.",
    formats: WORD_PROTECTION
      ? "PDF files up to 100 MB. JPG, PNG and WebP pictures are turned into a one-page PDF first. Word, Excel and PowerPoint files have their own pages (Protect Word Document, Protect Excel Workbook, Protect PowerPoint Presentation)."
      : "PDF files up to 100 MB. JPG, PNG and WebP pictures are turned into a one-page PDF first. Word and Excel files must be converted to PDF before they can be protected.",
    limits: [
      "If you forget the password, the PDF cannot be opened. FreePDFScanner never sees the password and cannot recover it.",
      "Printing, copying and editing limits are requests that PDF apps honour; they are not a lock. The password is what keeps the file private. Anyone you share it with can read the file.",
      "PDFs that already have a password or restrictions are not changed. Remove those first.",
      "Choose a password that is not easy to guess, and send it separately from the file. Plain letters and numbers work in every PDF app; some apps handle other characters differently.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I password protect a PDF for free?", a: "Choose your PDF, enter a password twice, and choose Protect PDF. Then download the locked copy. It is free and needs no account." },
      { q: "Is my PDF or password uploaded?", a: "No. The PDF is locked by code running in your browser, so neither the file nor the password is sent to FreePDFScanner. Only your browser downloads the small program that does the locking." },
      { q: "How strong is the protection?", a: "The PDF is encrypted with AES-256, the strongest standard PDF encryption. Its strength then depends mostly on your password, so pick a long one." },
      {
        q: "Can I protect a Word document or a picture?",
        a: WORD_PROTECTION
          ? "A picture (JPG, PNG or WebP) is turned into a one-page PDF and protected. Word, Excel and PowerPoint files can be password protected with their own tools, which use Microsoft Office's own encryption instead of turning them into PDFs."
          : "A picture (JPG, PNG or WebP) is turned into a one-page PDF and protected. A Word or Excel file has to be converted to PDF first; the Word to PDF converter does that.",
      },
      { q: "Can I recover a forgotten password?", a: "No. Nobody, including FreePDFScanner, can open the file without it." },
    ],
    related: [LINKS.guideProtectPdf, LINKS.compressPdf, LINKS.sign, LINKS.editor, LINKS.wordToPdf],
  },
  ...(WORD_PROTECTION
    ? [
        officePage({
          path: "/tools/protect-word",
          crumb: "Protect Word Document",
          appName: "FreePDFScanner Word document protector",
          app: "Word",
          noun: "Word document",
          title: "Protect Word Document: Password Protect a DOCX for Free",
          description:
            "Encrypt a Word file with a password in your browser, so Word asks for it to open the file. Free, no account, and nothing leaves your device.",
          h1: "Password protect a Word document",
          formats: ".docx, .docm (macro-enabled), .dotx and .dotm",
          sample: "a contract, CV, report or letter",
          faqExtra: [
            { q: "Can I protect a .docm, .dotx or .dotm file?", a: "Yes. Macro-enabled documents (.docm) and templates (.dotx, .dotm) are encrypted as they are and keep their file type. Macros are never run, changed or removed." },
            { q: "Can I protect a Word XML file?", a: "A Word \"XML Document\" (saved from a current version of Word with Save As > Word XML Document) is converted to a regular .docx first, without changing its content, and the protected copy is that .docx. Word 2003 XML and other XML files cannot be converted and are refused." },
          ],
          related: [LINKS.protectPdf, LINKS.wordToPdf, LINKS.compressPdf, LINKS.sign],
        }),
        officePage({
          path: "/tools/protect-excel",
          crumb: "Protect Excel Workbook",
          appName: "FreePDFScanner Excel workbook protector",
          app: "Excel",
          noun: "Excel workbook",
          title: "Protect Excel Workbook: Password Protect an XLSX for Free",
          description:
            "Encrypt an Excel workbook with a password in your browser, so Excel asks for it to open the file. Free, no account, and nothing leaves your device.",
          h1: "Password protect an Excel workbook",
          formats: ".xlsx, .xlsm (macro-enabled), .xltx, .xltm and .xlsb",
          sample: "a budget, payroll sheet, invoice list or financial model",
          faqExtra: [
            { q: "Are formulas, sheets and formatting changed?", a: "No. The workbook is encrypted exactly as it is. It is not opened, recalculated or rewritten." },
            { q: "Can I protect an Excel XML file?", a: "An Excel \"XML Workbook\" saved from a current version of Excel is converted to a regular .xlsx first, without changing its content. Excel 2003 XML Spreadsheets and other XML files cannot be converted and are refused." },
          ],
          related: [LINKS.protectPdf, LINKS.compressPdf, LINKS.pdfToExcel, LINKS.editor],
        }),
        officePage({
          path: "/tools/protect-powerpoint",
          crumb: "Protect PowerPoint Presentation",
          appName: "FreePDFScanner PowerPoint presentation protector",
          app: "PowerPoint",
          noun: "PowerPoint presentation",
          title: "Protect PowerPoint: Password Protect a PPTX for Free",
          description:
            "Encrypt a PowerPoint file with a password in your browser, so PowerPoint asks for it to open the file. Free, no account, and nothing leaves your device.",
          h1: "Password protect a PowerPoint presentation",
          formats: ".pptx, .pptm (macro-enabled), .potx, .potm, .ppsx and .ppsm",
          sample: "a pitch deck, proposal or board presentation",
          faqExtra: [
            { q: "Are my slides, notes and animations changed?", a: "No. The presentation is encrypted exactly as it is. It is not opened or rewritten." },
            { q: "Can I protect a slide show (.ppsx)?", a: "Yes. Slide shows and templates keep their file type, and PowerPoint asks for the password before it opens them." },
          ],
          related: [LINKS.protectPdf, LINKS.compressPdf, LINKS.editor, LINKS.scan],
        }),
      ]
    : []),
  {
    path: "/tools/edit-image",
    title: "Edit Image Online: Crop, Rotate, Resize and Adjust Photos",
    description:
      "Crop, rotate, flip, resize and adjust a photo, then download it as JPEG, PNG or WebP. Free, in your browser. Your picture is never uploaded.",
    h1: "Edit images online",
    intro:
      "Open a photo or logo, crop it to a shape, turn or flip it, change its size in pixels and adjust brightness and contrast. Download the result as a picture file at the full size you started with, unless you choose to resize it.",
    crumbs: [TOOLS_CRUMB, { name: "Edit image", path: "/tools/edit-image" }],
    appName: "FreePDFScanner image editor",
    features: [
      "Crop with free-form handles or a fixed shape such as 1:1, 4:3, 16:9 or passport 35:45",
      "Rotate and flip",
      "Resize in pixels, with the picture's shape locked if you like",
      "Brightness and contrast",
      "Undo, redo, reset and restore the original",
      "Download as JPEG, PNG or WebP",
    ],
    how: [
      "Choose or drop a picture.",
      "Crop, rotate, flip, resize or adjust it. You can undo any step, and the preview is only a smaller copy.",
      "Pick JPEG, PNG or WebP, then choose Download image. The file is made from your original pixels in one pass.",
    ],
    goodFor: "Cropping a photo to a set shape, straightening a sideways picture, making a logo or signature smaller, or preparing a picture for a form or a website.",
    formats: "Opens JPEG, PNG, WebP, GIF, BMP and AVIF files up to 100 MB and 64 megapixels. Downloads as JPEG, PNG or WebP.",
    limits: [
      "JPEG cannot keep transparency, so transparent areas are filled with a colour you choose (white by default).",
      "JPEG and lossy WebP discard a little detail when saved. PNG is lossless.",
      "Making a picture larger cannot add detail that was never there.",
      "Details such as location and camera in a photo are not copied into the edited file.",
      "An animated GIF is edited as its first frame.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Will my picture lose quality when I edit it?", a: "Your original is never changed. Each edit is a note about what to do, and the download is drawn from the original pixels once, so repeated edits do not stack up loss. Saving as JPEG or lossy WebP still discards a little detail; PNG does not." },
      { q: "Does it make a PDF?", a: "No. This tool downloads a picture file. To put pictures in a PDF, use the image to PDF converter." },
      { q: "What size will the download be?", a: "The same size as your picture, unless you crop or resize it. A 4000 by 3000 photo downloads at 4000 by 3000." },
    ],
    related: [LINKS.compressImage, LINKS.imageToPdf, LINKS.editor],
  },
  {
    path: "/tools/compress-image",
    title: "Compress Image Online: Reduce JPG & PNG Size",
    description:
      "Reduce a photo's file size with a quality slider, free in your browser. JPG, PNG and WebP up to 60 MB. Your pictures are never uploaded.",
    h1: "Compress images online",
    intro:
      "Make a photo smaller with a quality-to-size slider and see the estimated size first. Your original is never changed.",
    crumbs: [TOOLS_CRUMB, { name: "Compress image", path: "/tools/compress-image" }],
    appName: "FreePDFScanner image compressor",
    features: ["Quality-to-size slider", "Size estimate", "Optional target size and image dimensions", "Original is never changed"],
    how: [
      "Choose a JPG, PNG or WebP picture (up to 60 MB).",
      "Move the slider and watch the estimated size. Open More options to choose a target size or a smaller image size.",
      "Choose Compress image, check the preview, then download the smaller copy.",
    ],
    goodFor: "Photos that are too big to email, attach to a form or upload to a website.",
    formats: "JPG, PNG and WebP images up to 60 MB.",
    limits: [
      "Smaller files mean lower quality: check the preview before you use the result.",
      "If compressing would not make the file smaller, you get the original back.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Does compressing change my original photo?", a: "No. You download a separate, smaller copy." },
      { q: "Can I turn several images into one PDF?", a: "Yes. Use the image to PDF converter, then compress the PDF if it is still too big." },
    ],
    related: [LINKS.compressPdf, LINKS.imageToPdf, LINKS.scan, LINKS.guideCompressTarget, LINKS.guideCompress200],
  },
  {
    path: "/tools/compress-word",
    title: "Compress Word Document: Reduce DOCX File Size",
    description:
      "Shrink the pictures inside a Word (.docx) document to reduce its file size. Text, layout and formatting are not changed. Free, in your browser.",
    h1: "Compress a Word document",
    intro:
      "Most of a Word file's size is the pictures inside it. This shrinks those pictures and leaves your text, layout and formatting exactly as they are.",
    crumbs: [TOOLS_CRUMB, { name: "Compress Word", path: "/tools/compress-word" }],
    appName: "FreePDFScanner Word compressor",
    features: ["Shrinks pictures inside a .docx", "Text and layout untouched", "Size estimate", "Original is never changed"],
    how: [
      "Choose a Word document (.docx, up to 100 MB).",
      "Pick a level with the slider and check the estimated size.",
      "Choose Compress Word and download the smaller .docx.",
    ],
    goodFor: "Reports and documents with photos or screenshots that are too big to email.",
    formats: ".docx files up to 100 MB. The older .doc format is not supported.",
    limits: [
      "Only the pictures are compressed. A document with few pictures will barely change.",
      "Turning the document into a PDF is a separate step: use Word to PDF.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Will my formatting change?", a: "No. Only the pictures inside the file are recompressed. Text, tables, fonts and layout are left alone." },
      { q: "Can I compress an older .doc file?", a: "Not directly. Open it in Word, save it as .docx, then compress it here." },
    ],
    related: [LINKS.wordToPdf, LINKS.compressPdf, LINKS.compressImage],
  },
  {
    path: "/tools/compress-excel",
    title: "Compress Excel File: Reduce XLSX File Size",
    description:
      "Shrink the pictures inside an Excel (.xlsx) workbook to reduce its size. Formulas, sheets and formatting stay exactly as they are. Free, in your browser.",
    h1: "Compress an Excel file",
    intro:
      "If an Excel workbook is big, it is usually because of pictures. This shrinks them and leaves your formulas, sheets and formatting exactly as they are.",
    crumbs: [TOOLS_CRUMB, { name: "Compress Excel", path: "/tools/compress-excel" }],
    appName: "FreePDFScanner Excel compressor",
    features: ["Shrinks pictures inside an .xlsx", "Formulas, sheets and formatting untouched", "Size estimate", "Original is never changed"],
    how: [
      "Choose an Excel workbook (.xlsx, up to 100 MB).",
      "Pick a level with the slider and check the estimated size.",
      "Choose Compress Excel and download the smaller workbook.",
    ],
    goodFor: "Workbooks with logos, screenshots or photos that are too large to email.",
    formats: ".xlsx files up to 100 MB. The older .xls format is not supported.",
    limits: [
      "Only pictures are compressed. A workbook made of data alone will barely change.",
      "To turn a workbook into a PDF instead, use Excel to PDF.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Will my formulas still work?", a: "Yes. Formulas, sheets and formatting are not touched; only embedded pictures are recompressed." },
      { q: "Does it work on .xls files?", a: "No, only .xlsx. Save older workbooks as .xlsx in Excel first." },
    ],
    related: [LINKS.excelToPdf, LINKS.compressPdf, LINKS.compressImage],
  },
  {
    path: "/convert/image-to-pdf",
    title: "JPG to PDF: Convert Images to PDF Online",
    description:
      "Turn JPG, PNG and other photos into one PDF for free. Crop, enhance and reorder the pages first. Your pictures never leave your browser.",
    h1: "Convert images to PDF",
    intro:
      "Combine photos and pictures into a single PDF. Crop, straighten and reorder them first, then download. It is free and needs no account.",
    crumbs: [CONVERT_CRUMB, { name: "Image to PDF", path: "/convert/image-to-pdf" }],
    appName: "FreePDFScanner image to PDF converter",
    features: ["Convert JPG, PNG and other images to PDF", "Combine several images into one PDF", "Crop, rotate and enhance each page", "Reorder pages"],
    how: [
      "Add your images with Upload document (you can choose several at once).",
      "Crop, rotate or enhance any page, and use the arrows to put the pages in order.",
      "Choose Create PDF, then download it.",
    ],
    goodFor: "Photos of paperwork, screenshots, receipts and artwork that need to be one PDF for a form, an email or a print job.",
    formats: "JPG, PNG and other image types, up to 25 MB each. Each picture becomes one A4 page in the same orientation (portrait or landscape), fitted without cropping or stretching.",
    limits: [
      "The PDF is made from images, so its text is not selectable. Use OCR if you need the words as text.",
      "Very large batches depend on your device's memory. If a browser struggles, convert fewer images at a time.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I combine several images into one PDF?", a: "Yes. Add them all, put them in order and create one PDF." },
      { q: "Will it change my image quality?", a: "Pictures are kept up to 4,096 pixels on their long side, about 350 dpi on an A4 page, so text stays sharp. Use the compressor afterwards if you need the file smaller." },
      { q: "Does it work for PNG?", a: "Yes. JPG, PNG and other common image types are accepted." },
    ],
    related: [LINKS.guideImages, LINKS.scan, LINKS.compressPdf, LINKS.ocr, LINKS.editor, LINKS.pdfToJpg, LINKS.guideScan],
  },
  {
    path: "/convert/word-to-pdf",
    title: "Word to PDF: Convert DOCX to PDF Free",
    description:
      "Convert Word (.docx) documents to PDF for free, in your browser. Fonts, tables, pictures, headers and footers are kept. Your file is never uploaded.",
    h1: "Convert Word to PDF",
    intro:
      "Turn a Word document into a PDF that keeps your fonts, spacing, margins, tables, pictures, headers and footers. It runs in your browser and needs no account.",
    crumbs: [CONVERT_CRUMB, { name: "Word to PDF", path: "/convert/word-to-pdf" }],
    appName: "FreePDFScanner Word to PDF converter",
    features: ["Convert .docx to PDF", "Keeps fonts, tables, pictures, headers and footers", "Preview the first page", "Edit and sign the result"],
    how: [
      "Choose your Word document (.docx).",
      "Wait a moment while it is converted. You will see the page count and a preview of the first page.",
      "Download the PDF, print it, or open it in the editor to sign it.",
    ],
    goodFor: "CVs, letters, reports and forms that must look the same on every device.",
    formats: ".docx files up to 15 MB. The older .doc format is not supported.",
    limits: [
      "Common fonts (Calibri, Arial, Times New Roman, Courier New, Cambria) are matched with look-alike fonts of the same widths, so lines usually break where they do in Word. Other fonts, such as Aptos, need their font file to match Word's layout: upload it or enable installed fonts. Without it a look-alike is used and the result says so.",
      "Very complex layouts may not match Word exactly. Check the preview before you share the PDF.",
      "The PDF is made from the document's layout, not by Microsoft Word.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Do I need Microsoft Word?", a: "No. The conversion happens in your browser." },
      { q: "Can I convert .doc files?", a: "Not directly. Open the file in Word, save it as .docx, then convert it here." },
      { q: "Can I sign the PDF afterwards?", a: "Yes. Choose Edit & sign this PDF after converting." },
    ],
    related: [LINKS.createWord, LINKS.pdfToWord, LINKS.sign, LINKS.compressWord, LINKS.compressPdf],
  },
  {
    path: "/convert/pdf-to-word",
    title: "PDF to Word: Convert PDF to Editable DOCX",
    description:
      "Convert a PDF to an editable Word document (.docx) for free. Scanned pages are read with English text recognition. Nothing is uploaded.",
    h1: "Convert PDF to Word",
    intro:
      "Get an editable Word document from a PDF. Text PDFs convert directly, and scanned pages are read with text recognition. It runs in your browser.",
    crumbs: [CONVERT_CRUMB, { name: "PDF to Word", path: "/convert/pdf-to-word" }],
    appName: "FreePDFScanner PDF to Word converter",
    features: ["Convert PDF to .docx", "Reads scanned pages with OCR", "Runs in the browser"],
    how: [
      "Choose your PDF (up to 100 pages).",
      "Wait while the text and layout are read. Scanned pages take longer because they are recognised page by page.",
      "Download the .docx and open it in Word or another word processor.",
    ],
    goodFor: "Reusing the text of a PDF you received, or fixing a document you no longer have the original file for.",
    formats: "PDF files up to 100 pages. Scanned pages are read in English.",
    limits: [
      "PDFs do not store paragraphs the way Word does, so complex layouts, columns and tables may need tidying after conversion.",
      "Scanned pages depend on scan quality and are read as English text only.",
      "Password-protected PDFs are not supported.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I write a new Word document instead of converting a PDF?", a: "Yes. Create Word Document opens a blank page in your browser, with no file to upload, and downloads a .docx when you are done. PDF to Word is for turning a PDF you already have into an editable Word file." },
      { q: "Does it work on scanned PDFs?", a: "Yes, using English text recognition. Sharp, straight scans read best." },
      { q: "Will the formatting be perfect?", a: "Simple documents convert well. Complicated layouts usually need some tidying in Word." },
    ],
    related: [LINKS.guidePdfToWord, LINKS.createWord, LINKS.ocr, LINKS.wordToPdf, LINKS.pdfToExcel, LINKS.pdfToPowerPoint],
  },
  {
    path: "/convert/pdf-to-powerpoint",
    title: "PDF to PowerPoint: Convert PDF to Editable PPTX",
    description:
      "Convert a PDF to a PowerPoint presentation (.pptx) for free. Each page becomes a slide with text you can edit, and the file is never uploaded.",
    h1: "Convert PDF to PowerPoint",
    intro:
      "Turn a PDF into a PowerPoint presentation. Every page becomes a slide: the text comes back as text boxes you can edit, and pictures, shapes, lines and colours stay where they were. It runs in your browser.",
    crumbs: [CONVERT_CRUMB, { name: "PDF to PowerPoint", path: "/convert/pdf-to-powerpoint" }],
    appName: "FreePDFScanner PDF to PowerPoint converter",
    features: ["Convert PDF to .pptx", "One slide per page", "Editable text boxes in place", "Pictures, shapes and colours kept", "Runs in the browser"],
    how: [
      "Choose your PDF (up to 25 MB and 100 pages).",
      "Keep Editable text to change the words on the slides, or pick Exact look for slides that are pictures of the pages.",
      "Choose Convert to PowerPoint and wait while each page is turned into a slide.",
      "Download the .pptx and open it in PowerPoint, Keynote or Google Slides.",
    ],
    goodFor:
      "Presenting a report or handout you only have as a PDF, reusing slides someone sent you as a PDF, or editing the words of a PDF before you present it.",
    formats: "PDF files up to 25 MB and 100 pages. Output: a PowerPoint .pptx file, with slides the same shape as the PDF's pages.",
    limits: [
      "The text is rebuilt line by line, so each line or paragraph is its own text box. Adding a lot of text to a box does not move the boxes below it.",
      "If the PDF's font isn't on your computer, the slide uses a similar common font, so lines can end up a little longer or shorter.",
      "Pictures, shapes, charts and table lines are kept as one background picture per slide: they look the same but can't be edited as separate shapes.",
      "Scanned pages have no real text, so they become picture-only slides. Run OCR first if you need the words.",
      "Rotated or vertical text stays part of the picture. Password-protected PDFs are not supported.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I edit the text on the slides?", a: "Yes. With Editable text, the words on each page come back as normal PowerPoint text boxes in the same place, size, colour and weight, so you can change them, copy them or restyle them." },
      { q: "Will the slides look the same as the PDF?", a: "Very close. Pictures, shapes, lines and colours are kept exactly. The text is real text, so it looks the same when the PDF's fonts are on your computer, and slightly different when a similar font is used instead. Exact look keeps every page pixel for pixel, but the text can't be edited." },
      { q: "What size are the slides?", a: "The same shape as the PDF's pages. A landscape slide deck stays 16:9 or 4:3, and an A4 or Letter document becomes portrait slides." },
      { q: "Does it work in Google Slides and Keynote?", a: "Yes. The file is a standard .pptx, which Google Slides, Keynote and LibreOffice Impress can all open." },
    ],
    related: [LINKS.pdfToWord, LINKS.pdfToJpg, LINKS.ocr, LINKS.compressPdf, LINKS.splitPdf, LINKS.convert],
  },
  {
    path: "/convert/pdf-to-jpg",
    title: "PDF to JPG: Convert PDF Pages to JPG Images",
    description:
      "Convert PDF pages to JPG images for free in your browser. Choose the pages and a resolution up to 300 DPI, then download one JPG or a ZIP. Nothing is uploaded.",
    h1: "Convert PDF to JPG",
    intro:
      "Turn every page of a PDF, or just the pages you pick, into a JPG image you can post, email or drop into a slide. Free, no watermark, and it runs in your browser.",
    crumbs: [CONVERT_CRUMB, { name: "PDF to JPG", path: "/convert/pdf-to-jpg" }],
    appName: "FreePDFScanner PDF to JPG converter",
    features: ["Convert PDF pages to JPG images", "72, 150 or 300 DPI", "Choose which pages to convert", "Download one image or a ZIP of all pages", "Runs in the browser"],
    how: [
      "Choose a PDF (up to 25 MB and 100 pages).",
      "Keep JPG selected, pick a resolution, and choose all pages or type the ones you want, such as 1-3, 5.",
      "Choose Convert to JPG. Each page is drawn as a picture at the size you picked.",
      "Download a single page, or all of them together in a ZIP file.",
    ],
    goodFor:
      "Sharing a page where a PDF won't open or isn't allowed: a social post, a chat message, a website form that only takes pictures, or a slide in a presentation.",
    formats: "PDF files up to 25 MB and 100 pages. Output: JPG images at 72, 150 or 300 DPI.",
    limits: [
      "Each page becomes a picture, so its text can no longer be selected or searched. To get the words, use PDF to text or OCR instead.",
      "Pages are given a white background, like paper. JPG has no transparency.",
      "Very large pages, such as posters or drawings, are made at a lower resolution so a browser can draw them; the resolution is written into each file.",
      "All images are made in your browser's memory, so one run can produce about 400 million pixels: for example all 100 pages of an A4 PDF at 150 DPI, or about 45 pages at 300 DPI.",
      "Password-protected PDFs are not supported.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Should I choose JPG or PNG?", a: "For pages with photos or scans, JPG files are usually two to three times smaller, which suits sharing and email. For pages of plain text the two are close in size, and PNG keeps every letter and thin line perfectly crisp. You can switch between them on this page." },
      { q: "Which resolution should I pick?", a: "Standard (150 DPI) is sharp on any screen and fine for most uses. Pick High (300 DPI) to print the image or to zoom into small text, and Small (72 DPI) for quick previews and the smallest files." },
      { q: "Can I convert only one page of a PDF to JPG?", a: "Yes. Choose Only these pages and type the page number, or a list such as 2, 4-6. A single page downloads as one JPG; several pages download as a ZIP." },
      { q: "Is there a watermark or a page limit per day?", a: "No watermark and no daily limit. The only limits are the PDF's size (25 MB) and length (100 pages)." },
    ],
    related: [LINKS.pdfToPng, LINKS.imageToPdf, LINKS.compressImage, LINKS.editImage, LINKS.pdfToWord, LINKS.ocr],
  },
  {
    path: "/convert/pdf-to-png",
    title: "PDF to PNG: Convert PDF Pages to PNG Images",
    description:
      "Turn PDF pages into lossless PNG images with crisp text, free in your browser. Pick the pages and a resolution up to 300 DPI, then download one PNG or a ZIP.",
    h1: "Convert PDF to PNG",
    intro:
      "Save PDF pages as lossless PNG images, with text and fine lines kept perfectly sharp. Convert every page or only the ones you choose. Free, and it runs in your browser.",
    crumbs: [CONVERT_CRUMB, { name: "PDF to PNG", path: "/convert/pdf-to-png" }],
    appName: "FreePDFScanner PDF to PNG converter",
    features: ["Convert PDF pages to lossless PNG images", "72, 150 or 300 DPI", "Choose which pages to convert", "Download one image or a ZIP of all pages", "Runs in the browser"],
    how: [
      "Choose a PDF (up to 25 MB and 100 pages).",
      "Keep PNG selected and pick a resolution: High (300 DPI) for printing or detailed drawings.",
      "Convert all pages, or type the ones you want, such as 1-3, 5, then choose Convert to PNG.",
      "Download a single image, or every page together in a ZIP file.",
    ],
    goodFor:
      "Screenshots of documents for a report, a website or a presentation where text must stay sharp, diagrams and charts with thin lines, and pages you want to edit further in an image editor without losing quality.",
    formats: "PDF files up to 25 MB and 100 pages. Output: PNG images at 72, 150 or 300 DPI.",
    limits: [
      "Each page becomes a picture, so its text can no longer be selected or searched. To get the words, use PDF to text or OCR instead.",
      "For pages with photos or scans, PNG files are usually two to three times larger than JPG. In our tests an A4 page at 300 DPI came out between about 0.2 and 2.2 MB as PNG.",
      "Pages are given a white background, like paper; transparent areas are not kept.",
      "One run can produce about 400 million pixels, for example all 100 pages of an A4 PDF at 150 DPI, or about 45 pages at 300 DPI. Very large pages are made at a lower resolution so a browser can draw them.",
      "Password-protected PDFs are not supported.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Are PNG files bigger than JPG?", a: "Often, yes. PNG keeps every pixel exactly, so nothing is blurred or blocky, while JPG saves space by smoothing away fine detail. For pages of plain text the two are close in size; for pages with photos or scans, PNG is usually two to three times larger." },
      { q: "Will the image print at the right size?", a: "Yes. The resolution you choose is written into each PNG, so a page made at 300 DPI prints at its real paper size in Word, image viewers and print dialogs instead of coming out too big." },
      { q: "Can I get a transparent background?", a: "No. PDF pages are given a white background, the way they look on paper and in a PDF reader." },
    ],
    related: [LINKS.pdfToJpg, LINKS.imageToPdf, LINKS.editImage, LINKS.compressImage, LINKS.pdfToWord, LINKS.ocr],
  },
  {
    path: "/convert/excel-to-pdf",
    title: "Excel to PDF: Convert XLSX & CSV to PDF",
    description:
      "Turn Excel (.xlsx) and CSV files into a tidy, paginated PDF for free, in your browser. Values, fonts, colours, borders and merged cells are kept.",
    h1: "Convert Excel to PDF",
    intro:
      "Turn a spreadsheet into a paginated PDF that is ready to share or print. Choose which sheets to include and how they are laid out.",
    crumbs: [CONVERT_CRUMB, { name: "Excel to PDF", path: "/convert/excel-to-pdf" }],
    appName: "FreePDFScanner Excel to PDF converter",
    features: ["Convert .xlsx and CSV to PDF", "Choose sheets", "Keeps values, fonts, colours, borders and merged cells", "Optional gridlines"],
    how: [
      "Choose an Excel workbook (.xlsx) or a CSV file.",
      "Pick the sheets to include, the page orientation, and whether to show gridlines.",
      "Choose Convert to PDF, then download or print the result.",
    ],
    goodFor: "Sharing a report, invoice or price list that should look the same for everyone.",
    formats: ".xlsx and CSV files up to 15 MB and 20,000 rows. The older .xls format is not supported.",
    limits: [
      "It is a table renderer, not a spreadsheet engine: charts, images, shapes and conditional formatting are not carried over.",
      "Text outside the Latin alphabet is not carried over.",
      "Wide sheets are split across pages; check the preview before you share.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Do I need Excel installed?", a: "No. The conversion happens in your browser." },
      { q: "Does it keep my formatting?", a: "Values (with their Excel number and date formats), column widths, fonts, colours, fills, borders and merged cells are kept. Charts, images, shapes and conditional formatting are not." },
    ],
    related: [LINKS.guideExcelToPdf, LINKS.pdfToExcel, LINKS.compressExcel, LINKS.wordToPdf, LINKS.compressPdf],
  },
  {
    path: "/convert/pdf-to-excel",
    title: "PDF to Excel: Extract PDF Tables to XLSX",
    description:
      "Pull tables out of a PDF into an Excel spreadsheet you can calculate with, free in your browser. Scanned pages are read with English text recognition.",
    h1: "Convert PDF to Excel",
    intro:
      "Extract the tables from a PDF into a real spreadsheet with numbers you can add up. It runs in your browser.",
    crumbs: [CONVERT_CRUMB, { name: "PDF to Excel", path: "/convert/pdf-to-excel" }],
    appName: "FreePDFScanner PDF to Excel converter",
    features: ["Extract PDF tables to .xlsx", "Numbers become real numbers", "Reads scanned pages with OCR (one line per row)"],
    how: [
      "Choose a PDF (up to 100 pages).",
      "Wait while the tables are found. Pages that are scans are recognised one at a time.",
      "Download the .xlsx and open it in Excel or another spreadsheet app.",
    ],
    goodFor: "Getting statements, price lists and reports out of a PDF so you can sort, filter and calculate.",
    formats: "PDF files up to 100 pages.",
    limits: [
      "Digital PDFs with real columns convert best. Scanned pages come out one line per row, with no column detection.",
      "Tables without clear column gaps may need tidying in the spreadsheet.",
      "Scanned pages are read in English.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Will my numbers work in formulas?", a: "Numbers are written as numbers, so you can add them up and use them in formulas." },
      { q: "Can it read scanned tables?", a: "It reads scanned pages with text recognition, one line per row. Column detection for scans is not available yet." },
    ],
    related: [LINKS.ocr, LINKS.excelToPdf, LINKS.pdfToWord, LINKS.scan],
  },
  {
    path: "/jpg-to-pdf",
    title: "JPG to PDF Converter: Turn JPG Photos into PDF Free",
    description:
      "Convert JPG photos to PDF online for free. Combine several JPGs into one PDF, crop and reorder pages first. Runs in your browser -- nothing is uploaded.",
    h1: "Convert JPG to PDF",
    intro:
      "Turn one or more JPG photos into a single PDF. Add your files, put them in order, then download -- it is free, needs no account, and your photos never leave your browser.",
    crumbs: [{ name: "JPG to PDF", path: "/jpg-to-pdf" }],
    appName: "FreePDFScanner JPG to PDF converter",
    features: ["Convert JPG photos to PDF", "Combine several JPGs into one PDF", "Crop, rotate and enhance each page", "Reorder pages before you export"],
    how: [
      "Open the JPG to PDF converter and add your photos (choose several at once if you like).",
      "Crop, rotate or enhance any page, and put them in the order you want.",
      "Create the PDF and download it.",
    ],
    goodFor: "Turning JPG photos of receipts, ID cards, whiteboards or paperwork into a single PDF for a form, an email or printing.",
    formats: "JPG photos up to 25 MB each. Each photo becomes one A4 page in the same orientation (portrait or landscape), fitted without cropping or stretching.",
    limits: [
      "The PDF is made from the photos, so its text is not selectable. Use OCR afterwards if you need the words as text.",
      "A large batch of JPGs depends on your device's memory; convert fewer at a time if your browser struggles.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I combine several JPGs into one PDF?", a: "Yes. Add them all, arrange the order, and export one PDF." },
      { q: "Will converting reduce my photo quality?", a: "Photos are kept up to 4,096 pixels on their long side, about 350 dpi on an A4 page. Compress the PDF afterwards if you need it smaller." },
    ],
    related: [LINKS.imageToPdf, LINKS.guideImages, LINKS.scan, LINKS.compressPdf, LINKS.ocr, { ...LINKS.pdfToJpg, note: "The other way round: turn PDF pages back into JPG images." }],
  },
  {
    path: "/png-to-pdf",
    title: "PNG to PDF Converter: Turn PNG Images into PDF Free",
    description:
      "Convert PNG images to PDF online for free. Combine several PNGs into one PDF, crop and reorder pages first. Runs in your browser -- nothing is uploaded.",
    h1: "Convert PNG to PDF",
    intro:
      "Turn one or more PNG images into a single PDF. Add your files, put them in order, then download -- it is free, needs no account, and your images never leave your browser.",
    crumbs: [{ name: "PNG to PDF", path: "/png-to-pdf" }],
    appName: "FreePDFScanner PNG to PDF converter",
    features: ["Convert PNG images to PDF", "Combine several PNGs into one PDF", "Crop, rotate and enhance each page", "Reorder pages before you export"],
    how: [
      "Open the PNG to PDF converter and add your images (choose several at once if you like).",
      "Crop, rotate or enhance any page, and put them in the order you want.",
      "Create the PDF and download it.",
    ],
    goodFor: "Turning PNG screenshots, scanned pages or graphics with transparency into a single PDF for a form, an email or printing.",
    formats: "PNG images up to 25 MB each. Each image becomes one A4 page in the same orientation (portrait or landscape), fitted without cropping or stretching. Transparent areas are filled white.",
    limits: [
      "The PDF is made from the images, so its text is not selectable. Use OCR afterwards if you need the words as text.",
      "A large batch of PNGs depends on your device's memory; convert fewer at a time if your browser struggles.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I combine several PNGs into one PDF?", a: "Yes. Add them all, arrange the order, and export one PDF." },
      { q: "What happens to transparent areas?", a: "A PDF page has no transparency, so transparent areas in a PNG are filled white." },
    ],
    related: [LINKS.imageToPdf, LINKS.guideImages, LINKS.scan, LINKS.compressPdf, LINKS.ocr, { ...LINKS.pdfToPng, note: "The other way round: turn PDF pages back into PNG images." }],
  },
  {
    path: "/scan-to-pdf",
    title: "Scan to PDF with Your Phone: Free Online Document Scanner",
    description:
      "Turn your phone or computer camera into a document scanner. Photograph pages, straighten and crop them automatically, then export one PDF. Free and private.",
    h1: "Scan to PDF with your phone or camera",
    intro:
      "Use your phone or computer's camera as a document scanner: photograph each page, let FreePDFScanner straighten and crop it, then export one tidy PDF -- all in your browser.",
    crumbs: [{ name: "Scan to PDF", path: "/scan-to-pdf" }],
    appName: "FreePDFScanner document scanner",
    features: [
      "Photograph pages with your phone or webcam",
      "Automatic edge detection, crop and straighten",
      "Enhance, grayscale and black and white modes",
      "Combine several pages into one PDF",
    ],
    how: [
      "Open the scanner and choose Use camera (or upload photos you already took).",
      "Each page's edges are found and straightened automatically; adjust the crop by hand if needed.",
      "Add more pages, put them in order, then create and download the PDF.",
    ],
    goodFor: "Turning paper receipts, contracts, forms and notes into a PDF using just your phone -- no scanner hardware or app install needed.",
    formats: "Live camera capture, or uploaded photos (JPG, PNG and more) up to 25 MB each.",
    limits: [
      "The camera needs your browser's permission and a secure (https) connection.",
      "Automatic edge detection works best on a page lying on a plain, contrasting surface in good light.",
      "The PDF is made from page images, so its text is not selectable -- use OCR if you need to copy the words.",
    ],
    privacy: `${PRIVATE} Only if you choose Save to account is the finished PDF stored for you.`,
    faq: [
      { q: "Do I need to install an app to scan with my phone?", a: "No. Open FreePDFScanner in your phone's browser and allow camera access -- there is nothing to install." },
      { q: "Does it straighten crooked photos automatically?", a: "Yes. Page edges are detected and the page is straightened for you, and you can always adjust the crop by hand." },
    ],
    related: [LINKS.ocr, LINKS.compressPdf, LINKS.sign, LINKS.editor, LINKS.guideScan, LINKS.guideCamScanner],
  },
  {
    path: "/edit-pdf",
    title: "Edit PDF Online Free: Add Text, Crop & Sign",
    description:
      "Edit a PDF online for free: crop and reorder pages, add text, highlights and your signature, then save one PDF. Runs in your browser -- nothing is uploaded.",
    h1: "Edit a PDF online for free",
    intro:
      "Crop, rotate and reorder pages, then add text, marks and your signature on top -- all for free, in your browser, with no account needed.",
    crumbs: [{ name: "Edit PDF", path: "/edit-pdf" }],
    appName: "FreePDFScanner PDF editor",
    features: [
      "Crop, rotate and straighten pages",
      "Reorder and remove pages",
      "Add text, highlights, drawings, check marks, dates and signatures",
      "Save the result as one PDF",
    ],
    how: [
      "Open the PDF editor and upload your PDF or images.",
      "Choose a page to crop, rotate, or add text, marks and a signature.",
      "Reorder or remove pages, then create and download the edited PDF.",
    ],
    goodFor: "Filling in and marking up forms, signing a contract, tidying a scan, or reordering pages, without installing anything.",
    formats: "PDF files (the first 50 pages) and images (JPG, PNG and more, up to 25 MB each).",
    limits: [
      "This is a page-level editor: it adds text and marks on top of pages, and does not rewrite text already in a PDF.",
      "Pages that come from a PDF keep their own text, sharpness and size in the saved file, and what you add is drawn on top as real PDF content. A page you enhance (Grayscale, Black & White, brightness, contrast) and any photo or scan is saved as a picture, so its text is not selectable.",
      "Password-protected PDFs cannot be opened.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I edit the existing text in a PDF?", a: "No. You can cover, mark up and add to a page, but this editor does not rewrite text that is already in the PDF." },
      { q: "Do I need an account to edit a PDF?", a: "No. Editing, signing and downloading all work as a guest." },
    ],
    related: [LINKS.mergePdf, LINKS.fillSign, LINKS.deletePages, LINKS.rotatePdf, LINKS.cropPdf, LINKS.sign, LINKS.compressPdf],
  },
  {
    path: "/pdf-converter",
    title: "Free PDF Converter: Word, Excel, Images & More",
    description:
      "Convert PDF to Word, Excel, JPG or PNG, and Word, Excel or images to PDF, all free in your browser. Pick a format below; nothing is uploaded to a server.",
    h1: "Free online PDF converter",
    intro:
      "One place for every PDF conversion FreePDFScanner offers: turn a PDF into Word, Excel or images, or turn Word, Excel and images into a PDF. Pick the conversion you need below.",
    crumbs: [{ name: "PDF converter", path: "/pdf-converter" }],
    appName: "FreePDFScanner PDF converter",
    features: ["Convert PDF to Word (.docx)", "Convert PDF to Excel (.xlsx)", "Convert PDF pages to JPG or PNG images", "Convert Word, Excel, CSV and images to PDF", "Everything runs in your browser"],
    how: [
      "Choose the conversion you need: PDF to Word, PDF to Excel, PDF to JPG or PNG, Word to PDF, Excel to PDF, or images to PDF.",
      "Upload your file. Scanned PDFs are read with text recognition automatically.",
      "Download the converted file.",
    ],
    goodFor: "Reusing the content of a PDF in Word or Excel, or turning a document or photos into a shareable PDF.",
    formats: "PDF, Word (.docx), Excel (.xlsx), CSV and common image types, depending on the conversion you pick.",
    limits: [
      "Each conversion direction has its own honest limits (page counts, file sizes, scanned-page handling) -- see that converter's own page for the details.",
      "Complex layouts, columns and tables may need tidying after a PDF-to-Word or PDF-to-Excel conversion.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Which PDF conversions are available?", a: "PDF to Word, PDF to Excel, PDF to JPG, PDF to PNG, Word to PDF, Excel to PDF, and images to PDF -- each is its own free tool." },
      { q: "Do scanned PDFs work?", a: "Yes. Scanned pages are read with English text recognition where a conversion needs their text." },
    ],
    related: [LINKS.createWord, LINKS.pdfToWord, LINKS.pdfToExcel, LINKS.pdfToJpg, LINKS.wordToPdf, LINKS.excelToPdf, LINKS.imageToPdf, LINKS.guideAlternatives],
  },
  {
    path: "/create-word-document",
    title: "Create a Word Document Online Free: Write and Download .docx",
    description:
      "Write a new Word document from a blank page, format it, add pictures and links, and download a real .docx. Free, no account, and nothing is uploaded.",
    h1: "Create a Word document online",
    intro:
      "Start with a blank A4 page, write and format your document, add pictures and links, then download it as a real Word (.docx) file you can keep editing in Word. Free, no account, and nothing is uploaded.",
    crumbs: [{ name: "Create Word document", path: "/create-word-document" }],
    appName: "FreePDFScanner Word document creator",
    features: [
      "Blank A4 page that grows to as many pages as you need",
      "Fonts, a list of standard font sizes, colours, highlights, headings, lists, alignment, line and paragraph spacing, and indents",
      "Page margins (Normal, Narrow, Moderate, Wide or your own) and Add page for a new page whenever you want one",
      "Made for phones too: a bottom bar for the main actions and on-screen navigation keys",
      "Pictures, your signature and links",
      "Automatic draft saving in your browser",
      "Download a genuine, editable .docx",
    ],
    how: [
      "Open the page and start typing: there is nothing to upload and no account to make.",
      "Use the toolbar to format text, add headings and lists, insert pictures, add your signature and links, set spacing and margins, and start new pages.",
      "Your draft is saved in this browser as you type. Choose Download Word (.docx) when you are done.",
    ],
    goodFor: "Letters, notes, CVs, simple reports and any document you want to start from scratch and finish in Word.",
    formats: "Pictures: PNG, JPEG, WebP and GIF (WebP and GIF are converted to PNG so Word can keep them). Download: Word (.docx).",
    limits: [
      "Drafts are kept in this browser on this device only. They are not saved to an account and do not sync, so download the .docx to keep or share a copy.",
      "Word and your browser lay out pages with different engines, so line and page breaks can move slightly in Word. Text, formatting, pictures and links are kept.",
      "Pictures can be up to 10 MB each. Tables, headers, footers and page numbers are not available yet.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Do I need an account?", a: "No. Open the page and start writing. Drafts are saved in your own browser." },
      { q: "Will my work be lost if I refresh the page?", a: "No. It is saved in your browser as you type and restored when you come back. Clearing the site's data in your browser removes saved drafts, so download the .docx for anything important." },
      { q: "Can I edit the downloaded file in Microsoft Word?", a: "Yes. It is a real .docx file with real headings, lists, links and pictures, so it opens and edits in Word and other office apps." },
    ],
    related: [LINKS.guideCreateWord, LINKS.wordToPdf, LINKS.pdfToWord, LINKS.convert],
  },
  {
    path: "/document-converter",
    title: "Free Online Document Converter: PDF, Word & Excel",
    description:
      "Convert documents between PDF, Word and Excel for free, in your browser. Scan paper documents to PDF too. Nothing is uploaded to a server.",
    h1: "Free online document converter",
    intro:
      "Convert between PDF, Word and Excel, or scan a paper document straight to PDF -- all free, all in your browser, with nothing uploaded to a server.",
    crumbs: [{ name: "Document converter", path: "/document-converter" }],
    appName: "FreePDFScanner document converter",
    features: ["Convert PDF, Word and Excel between each other", "Scan paper documents to PDF", "Combine images into a PDF", "Everything runs in your browser"],
    how: [
      "Pick what you have and what you need: a paper document to scan, or a file to convert between PDF, Word and Excel.",
      "Upload your file, or use your camera for a paper document.",
      "Download the result.",
    ],
    goodFor: "Getting any everyday document -- a scan, a Word file, a spreadsheet or a PDF -- into the format you actually need.",
    formats: "PDF, Word (.docx), Excel (.xlsx), CSV, and photos or camera captures for scanning.",
    limits: [
      "Each conversion has its own file-size and page limits -- see that specific tool's page for the details.",
      "Scanned and photographed pages depend on the source: a sharp, well-lit, straight page gives the best result.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "Can I scan a paper document and convert it too?", a: "Yes. Scan it to PDF first, then use OCR or PDF to Word if you need the text out of it." },
      { q: "Is there a limit on how many files I can convert?", a: "No daily limit and no account needed -- just the per-file size and page limits shown on each tool's page." },
    ],
    related: [LINKS.createWord, LINKS.scan, LINKS.pdfToWord, LINKS.pdfToExcel, LINKS.wordToPdf, LINKS.convert],
  },
  {
    path: "/pdf-to-text",
    title: "PDF to Text: Extract TXT from a PDF or Scan Free",
    description:
      "Turn a PDF or scanned document into a plain .txt file for free. Scanned pages are read with English text recognition. Runs in your browser, no upload.",
    h1: "Convert PDF to text (.txt)",
    intro:
      "Get the words out of a PDF or a scanned document as a plain .txt file. Upload or scan the pages, and download the text -- free, in your browser, no account needed.",
    crumbs: [{ name: "PDF to text", path: "/pdf-to-text" }],
    appName: "FreePDFScanner document scanner",
    features: ["Upload a PDF or scan pages with your camera", "Read scanned pages with English text recognition", "Export a plain .txt file"],
    how: [
      "Open the scanner and upload your PDF, photos, or use your camera.",
      "Under Export, choose TXT. Pages are read with text recognition automatically.",
      "Download the .txt file.",
    ],
    goodFor: "Pulling the words out of a scanned letter, receipt or photographed page as plain text you can paste anywhere.",
    formats: "PDF files, photos and camera captures. Scanned pages are read in English.",
    limits: [
      "Text recognition accuracy depends on scan quality: a sharp, well-lit, straight page reads best.",
      "The .txt file has no formatting, images or layout -- just the recognised words, one line per line of text.",
      "English only for now.",
    ],
    privacy: `${PRIVATE} The text engine is served from FreePDFScanner itself, not a third-party service.`,
    faq: [
      { q: "Does this work on scanned PDFs?", a: "Yes. Scanned and photographed pages are read with English text recognition before being exported as text." },
      { q: "Will the text keep the PDF's layout?", a: "No. A .txt file is plain text with no formatting, columns or images -- just the words." },
    ],
    related: [LINKS.createWord, LINKS.ocr, LINKS.pdfToWord, LINKS.scan, LINKS.compressPdf],
  },
  {
    path: "/pdf-to-csv",
    title: "PDF to CSV: Extract Table Data from a PDF Free",
    description:
      "Turn a PDF or scanned document into a .csv file for free. Scanned pages are read with English text recognition, one line per row. Runs in your browser.",
    h1: "Convert PDF to CSV",
    intro:
      "Get the content of a PDF or a scanned document as a .csv file you can open in a spreadsheet. Upload or scan the pages, then download the CSV -- free, in your browser.",
    crumbs: [{ name: "PDF to CSV", path: "/pdf-to-csv" }],
    appName: "FreePDFScanner document scanner",
    features: ["Upload a PDF or scan pages with your camera", "Read scanned pages with English text recognition", "Export a genuine .csv file"],
    how: [
      "Open the scanner and upload your PDF, photos, or use your camera.",
      "Under Export, choose CSV. Pages are read with text recognition automatically.",
      "Download the .csv file and open it in a spreadsheet app.",
    ],
    goodFor: "Getting a quick, line-by-line CSV out of a scanned receipt, list or simple table when you don't need full spreadsheet formatting.",
    formats: "PDF files, photos and camera captures. Scanned pages are read in English.",
    limits: [
      "This reads plain text, one line per CSV row -- it does not detect table columns. For real column detection from a digital PDF's tables, use PDF to Excel instead.",
      "Text recognition accuracy depends on scan quality: a sharp, well-lit, straight page reads best.",
      "English only for now.",
    ],
    privacy: `${PRIVATE} The text engine is served from FreePDFScanner itself, not a third-party service.`,
    faq: [
      { q: "Does this detect table columns?", a: "No. Each line of recognised text becomes one CSV row. For real column detection from a digital PDF's tables, use PDF to Excel instead." },
      { q: "Can I open the CSV in Excel or Google Sheets?", a: "Yes. It's a genuine, correctly-escaped CSV file that opens in any spreadsheet app." },
    ],
    related: [LINKS.pdfToExcel, LINKS.ocr, LINKS.scan, LINKS.compressPdf],
  },
  // ---- Page-level PDF tasks: each is something the PDF editor really does, explained for the
  // person who searched for exactly that task. ----
  {
    path: "/merge-pdf",
    title: "Merge PDF Files Online Free: Combine PDFs",
    description:
      "Merge PDF files into one for free. Add several PDFs or photos, put the pages in order and download one PDF. Text stays selectable. Nothing is uploaded.",
    h1: "Merge PDF files into one",
    intro:
      "Combine several PDFs, or PDFs and photos together, into a single file. Put the pages in the order you want, remove the ones you do not need, and download one PDF. It is free and runs in your browser.",
    crumbs: [{ name: "Merge PDF", path: "/merge-pdf" }],
    cta: { href: "/tools/pdf-editor", label: "Merge PDFs in the editor" },
    appName: "FreePDFScanner PDF editor",
    features: ["Combine several PDFs into one file", "Mix PDFs, photos, Word and Excel files", "Reorder and remove pages before saving", "Original text and page sizes are kept"],
    how: [
      "Open the PDF editor and choose your first PDF. You can select several files at once.",
      "To add another file later, use Upload document under Add more pages. Its pages are added after the ones already there.",
      "Select a page and use Move page earlier or Move page later to put the pages in order. Remove any page you do not want.",
      "Choose Create PDF, then download the merged file.",
    ],
    goodFor:
      "Putting an application together from separate files: a form, an ID copy, certificates and receipts as one PDF. Also joining chapters, statements or scanned pages that arrived as separate files.",
    formats: "PDF files (the first 50 pages of each, up to 25 MB each), photos (JPG, PNG and more), Word (.docx), Excel (.xlsx) and CSV. Word, Excel and CSV files are converted to PDF pages first.",
    limits: [
      "Only the first 50 pages of each PDF are added. Split a longer file into parts before merging.",
      "Pages keep their own size and orientation, so a merged file can mix A4, Letter, portrait and landscape pages.",
      "Bookmarks, links and fillable form fields from the original files are not carried into the merged PDF.",
      "A PDF that needs a password to open cannot be added. A PDF that carries editing restrictions is added as page pictures, so its text is not selectable.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I combine PDF files for free?", a: "Open the PDF editor, add each PDF, put the pages in order and choose Create PDF. It is free, needs no account and adds no watermark." },
      { q: "Does merging lower the quality?", a: "No. Pages that come from a PDF are copied into the new file as they are, with their text, fonts and pictures. Nothing is re-compressed." },
      { q: "Can I merge a PDF with photos or a Word file?", a: "Yes. Photos become pages of their own, and Word, Excel and CSV files are converted to PDF pages, so everything ends up in one file." },
      { q: "Can I change the page order?", a: "Yes. Select a page and move it earlier or later until the order is right, then create the PDF." },
      { q: "The merged file is too big to send. What can I do?", a: "Run it through the PDF compressor afterwards. It shrinks the pictures inside the file and keeps the text." },
    ],
    related: [LINKS.splitPdf, LINKS.compressPdf, LINKS.deletePages, LINKS.rotatePdf, LINKS.protectPdf],
  },
  {
    // The tool itself is on this page (components/split/SplitPdfTool.tsx). Limits must match
    // utils/split/splitCore.ts (MAX_SPLIT_FILE_BYTES, MAX_SPLIT_PAGES, MAX_SPLIT_PARTS).
    path: "/split-pdf",
    title: "Split PDF Online Free: Separate or Extract Pages",
    description:
      "Split a PDF into separate files for free: every page, every few pages or your own ranges, or extract pages into one PDF. Text stays sharp. Nothing is uploaded.",
    h1: "Split a PDF into separate files",
    intro:
      "Cut a PDF into several smaller PDFs, or pull out just the pages you need. Pages are copied as they are, so text stays selectable and nothing is re-compressed. Free, with no account, and your file never leaves your device.",
    crumbs: [{ name: "Split PDF", path: "/split-pdf" }],
    appName: "FreePDFScanner Split PDF",
    features: [
      "Split every page into its own PDF",
      "Split into equal parts of a few pages each",
      "Split by your own page ranges, one PDF per range",
      "Extract chosen pages into a single new PDF",
      "Download one PDF or all parts in a ZIP",
      "Pages keep their text, size and orientation",
    ],
    how: [
      "Choose your PDF, or drop it on the box. The tool shows how many pages it has.",
      "Under How to split, choose Every page, Every few pages, Custom ranges or Extract pages.",
      "For Every few pages, enter how many pages go in each file. For Custom ranges, type ranges such as 1-3, 4-6: each range becomes its own PDF. For Extract pages, type the pages to keep, such as 1, 3, 5-7.",
      "Choose Split PDF (or Extract pages), then Download all to get a ZIP of the parts, or download each PDF on its own.",
    ],
    goodFor:
      "Breaking a long scan into one PDF per document, sending only the chapter or statement page someone asked for, getting under an upload limit by sending a file in parts, or saving each page of a form as its own file.",
    formats: "PDF files up to 100 MB and 2,000 pages.",
    limits: [
      "A PDF that needs a password to open, or that has editing restrictions, cannot be split. Save an unprotected copy in a PDF reader first.",
      "Bookmarks and fillable form fields are not carried into the new files.",
      "Each new file carries its own copy of shared parts such as fonts, so the parts together can be larger than the original.",
      "Up to 500 files at a time. Very large PDFs depend on your device's memory, especially on a phone.",
      "Pages are split in the order of the original. To reorder or remove pages as well, use the PDF editor.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I split a PDF for free?", a: "Choose your PDF, pick how to split it (every page, every few pages or your own ranges), choose Split PDF and download the parts. It is free, needs no account and adds no watermark." },
      { q: "How do I extract pages from a PDF?", a: "Choose Extract pages, type the pages you want, for example 2, 5-7, and choose Extract pages. They are saved together as one new PDF, in their original order." },
      { q: "Can I split a PDF into single pages?", a: "Yes. Choose Every page and each page becomes its own PDF, named with its page number. Download them all at once as a ZIP." },
      { q: "Does splitting reduce the quality?", a: "No. Pages are copied into the new files as they are, with their text, fonts and pictures untouched. Nothing is redrawn or re-compressed." },
      { q: "Is my PDF uploaded?", a: "No. The split runs in your browser, on your own device. FreePDFScanner never receives the file or its pages." },
      { q: "A part is still too big to send. What can I do?", a: "Run that part through the PDF compressor. It shrinks the pictures inside the file and keeps the text." },
    ],
    related: [LINKS.mergePdf, LINKS.compressPdf, LINKS.deletePages, LINKS.editor, LINKS.pdfToJpg],
  },
  {
    path: "/delete-pdf-pages",
    title: "Delete Pages from a PDF Online Free",
    description:
      "Remove pages from a PDF for free, or keep only the pages you need. The remaining pages keep their text and quality. Runs in your browser, no upload.",
    h1: "Delete pages from a PDF",
    intro:
      "Remove the pages you do not want from a PDF, or keep just a few pages and save them as a new file. The pages you keep are not re-compressed. Free, in your browser, with no account.",
    crumbs: [{ name: "Delete PDF pages", path: "/delete-pdf-pages" }],
    cta: { href: "/tools/pdf-editor", label: "Remove pages in the editor" },
    appName: "FreePDFScanner PDF editor",
    features: ["Remove any page from a PDF", "Keep only the pages you need (extract pages)", "Reorder the remaining pages", "Remaining pages keep their text and quality"],
    how: [
      "Open the PDF editor and choose your PDF. Each page appears as a thumbnail.",
      "Select a page you do not want and choose Remove page. Repeat for every page to delete.",
      "To extract a few pages instead, remove all the others so only the ones you want are left.",
      "Choose Create PDF and download the new file. Your original PDF is not changed.",
    ],
    goodFor:
      "Dropping a blank or duplicate page from a scan, removing a page with private details before sharing, or pulling one statement page or one certificate out of a longer PDF.",
    formats: "PDF files (the first 50 pages, up to 25 MB).",
    limits: [
      "Pages are removed one at a time: there is no page-range box, so a very long file takes more taps.",
      "Only the first 50 pages of a PDF are opened.",
      "Bookmarks, links and fillable form fields are not carried into the new PDF.",
      "Password-protected PDFs cannot be opened.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I remove one page from a PDF?", a: "Open the PDF in the editor, select that page, choose Remove page, then create and download the PDF." },
      { q: "Can I split a PDF or extract pages?", a: "Yes. The Split PDF tool cuts a PDF into several files in one go (every page, every few pages or your own ranges) and can extract chosen pages into one new PDF. Here in the editor you can also keep a few pages by removing all the others." },
      { q: "Is the deleted page really gone from the new file?", a: "Yes. The new PDF is built only from the pages you kept, so a removed page is not inside it. Your original file stays as it was on your device." },
      { q: "Will the remaining pages lose quality?", a: "No. They are copied into the new file as they are, with their text and pictures untouched." },
    ],
    related: [LINKS.splitPdf, LINKS.mergePdf, LINKS.rotatePdf, LINKS.cropPdf, LINKS.compressPdf],
  },
  {
    path: "/rotate-pdf",
    title: "Rotate PDF Pages Online Free",
    description:
      "Rotate PDF pages left or right for free and save the result. Turn one page or several, and the text stays sharp and selectable. Nothing is uploaded.",
    h1: "Rotate PDF pages",
    intro:
      "Turn sideways or upside-down pages the right way up and save the PDF so it stays that way. Rotate only the pages that need it. Free, in your browser, with no account.",
    crumbs: [{ name: "Rotate PDF", path: "/rotate-pdf" }],
    cta: { href: "/tools/pdf-editor", label: "Rotate pages in the editor" },
    appName: "FreePDFScanner PDF editor",
    features: ["Rotate a page left or right in quarter turns", "Rotate only the pages that need it", "The rotation is saved in the PDF", "Text stays selectable after rotating"],
    how: [
      "Open the PDF editor and choose your PDF.",
      "Select a page that is the wrong way round and choose Edit page.",
      "Choose Rotate left or Rotate right until it is upright, then Done editing. Repeat for other pages.",
      "Choose Create PDF and download it. The pages open the right way up in any PDF reader.",
    ],
    goodFor:
      "Scans that came out sideways, a landscape table in a portrait document, or phone photos saved the wrong way up. The fix is permanent, unlike turning the view in a PDF reader.",
    formats: "PDF files (the first 50 pages, up to 25 MB) and photos (JPG, PNG and more, up to 25 MB each).",
    limits: [
      "Pages turn in quarter turns (90 degrees). To straighten a slightly crooked scan, use Adjust crop on that page instead.",
      "Each page is rotated on its own. There is no rotate-all button.",
      "Only the first 50 pages of a PDF are opened, and password-protected PDFs cannot be opened.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I rotate a PDF and save it?", a: "Open it in the editor, rotate the pages that need it, then choose Create PDF. The downloaded file keeps the new orientation." },
      { q: "Can I rotate just one page?", a: "Yes. Only the pages you turn are changed. Every other page stays exactly as it was." },
      { q: "Does rotating reduce quality?", a: "No. A rotated PDF page keeps its text, fonts and pictures. It is turned, not re-drawn as a picture." },
      { q: "Can I rotate a scanned page or a photo?", a: "Yes. Photos and scans rotate the same way and are saved in the PDF the right way up." },
    ],
    related: [LINKS.cropPdf, LINKS.deletePages, LINKS.mergePdf, LINKS.editor, LINKS.scan],
  },
  {
    path: "/crop-pdf",
    title: "Crop PDF Pages Online Free",
    description:
      "Crop a PDF page to remove margins or keep one part of it. Free, in your browser, and the page's text stays sharp. Your file is never uploaded.",
    h1: "Crop PDF pages",
    intro:
      "Trim the margins off a PDF page, or keep only the part you need, by dragging a crop box. The text and drawings inside the crop stay as sharp as the original. Free, with no account.",
    crumbs: [{ name: "Crop PDF", path: "/crop-pdf" }],
    cta: { href: "/tools/pdf-editor", label: "Crop pages in the editor" },
    appName: "FreePDFScanner PDF editor",
    features: ["Drag a crop box on any page", "Text and vector drawing stay sharp inside the crop", "Option to remove the cut-away area for good", "Undo the crop at any time before saving"],
    how: [
      "Open the PDF editor and choose your PDF.",
      "Select the page and choose Edit page, then Adjust crop.",
      "Drag the corners or sides of the box to what you want to keep, and confirm.",
      "Choose Create PDF and download it. The page in the new file is the size of your crop.",
    ],
    goodFor:
      "Removing wide white margins so a page reads better on a phone, cutting a single chart, table or label out of a page, or trimming scanner edges and shadows off a scanned sheet.",
    formats: "PDF files (the first 50 pages, up to 25 MB) and photos or scans (JPG, PNG and more, up to 25 MB each).",
    limits: [
      "A normal crop hides the area outside the box. That content is still stored inside the PDF. Tick Remove the cut-away area for good to delete it, which saves that page as a picture.",
      "Each page is cropped on its own. The same crop is not applied to every page automatically.",
      "On a page from a PDF the crop is a straight rectangle. A skewed crop that straightens perspective is for photos and scans.",
      "Only the first 50 pages of a PDF are opened, and password-protected PDFs cannot be opened.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: "How do I crop a PDF page for free?", a: "Open the PDF in the editor, choose Edit page and then Adjust crop, set the box, then create and download the PDF." },
      { q: "Does cropping a PDF delete the hidden part?", a: "Not by default. The cropped-away area is hidden but still in the file. If it contains something private, tick Remove the cut-away area for good before saving." },
      { q: "Does the text stay selectable after cropping?", a: "Yes, with a normal crop. If you choose to remove the cut-away area for good, that page becomes a picture drawn at about 300 dpi." },
      { q: "Can I crop a scanned page or photo?", a: "Yes. For photos and scans you can also drag the four corners separately to straighten a page photographed at an angle." },
    ],
    related: [LINKS.rotatePdf, LINKS.deletePages, LINKS.editor, LINKS.compressPdf, LINKS.editImage],
  },
  {
    path: "/fill-and-sign-pdf",
    title: "Fill and Sign PDF Forms Online Free",
    description:
      "Fill in a PDF form online for free: type in the blanks, tick boxes, add the date and your signature, then download. No account, nothing is uploaded.",
    h1: "Fill in and sign a PDF form",
    intro:
      "Complete a form without printing it. Type into the blanks, tick the boxes, add today's date and your signature, and download the finished PDF. It works on a phone or a computer and needs no account.",
    crumbs: [{ name: "Fill and sign PDF", path: "/fill-and-sign-pdf" }],
    cta: { href: "/tools/annotate", label: "Fill in a form now" },
    appName: "FreePDFScanner PDF editor",
    features: ["Type text anywhere on the page", "Check marks and X marks for tick boxes", "Add the date in one tap", "Draw, type or upload your signature", "Works on scanned and photographed forms too"],
    how: [
      "Open the tool and choose the form: a PDF, or a photo or scan of a paper form.",
      "Choose Text, tap a blank and type. Drag the text to line it up and change its size if needed.",
      "Use Check or X for tick boxes and Date for today's date. On a phone these are under More.",
      "Choose Signature, then draw, type or upload your signature and place it on the line.",
      "Choose Done editing, then Create PDF, and download the completed form.",
    ],
    goodFor:
      "Application forms, bank and school forms, tenancy agreements, consent forms and job offers: anything you would otherwise print, fill in by hand, sign and scan back.",
    formats: "PDF files (the first 50 pages, up to 25 MB), photos and scans (JPG, PNG and more), and Word (.docx) files, which are converted to PDF first.",
    limits: [
      "Text is typed on top of the page wherever you tap. Built-in fillable fields are not filled in as fields, so the tab key does not jump between boxes and automatic calculations do not run.",
      "Fillable fields, links and bookmarks from the original are not kept in the saved PDF.",
      "The signature is a picture of your signature placed on the page. It is not a certificate-based digital signature.",
      "Typed text uses a standard typeface. Letters outside the Latin alphabet are added as a picture of the text.",
    ],
    privacy: `${PRIVATE} Your signature is only kept on your device, and only if you choose to save it there.`,
    faq: [
      { q: "How do I fill in a PDF form that is not fillable?", a: "Open it in the tool, choose Text and type directly over each blank. It works on any PDF, including a scan of a paper form." },
      { q: "Can I sign the form as well?", a: "Yes. Choose Signature to draw it with your finger or mouse, type it, or upload a photo of it, then place it on the signature line." },
      { q: "Is the typed text sharp when printed?", a: "Yes. Typed text, check marks and pen strokes are saved as real PDF text and drawing, so they stay crisp at any zoom and in print." },
      { q: "Is it legally valid?", a: "A drawn or typed signature on a PDF is accepted for many everyday documents, but rules differ by country and by document. Check with whoever is asking for the form if you are unsure." },
      { q: "Can I fill in a form on my phone?", a: "Yes. Open FreePDFScanner in your phone's browser. You can also photograph a paper form with the camera and fill that in." },
    ],
    related: [LINKS.sign, LINKS.guideSign, LINKS.annotate, LINKS.scan, LINKS.protectPdf, LINKS.mergePdf],
  },
  {
    path: "/image-to-text",
    title: "Image to Text Converter: Free Online OCR",
    description:
      "Turn a photo, screenshot or scanned page into text you can copy, free. English text recognition that runs in your browser. Your picture is not uploaded.",
    h1: "Convert an image to text",
    intro:
      "Get the words out of a picture. Upload a photo, a screenshot or a scanned page and copy the recognised text, ready to paste into a message or a document. Free, with no account, and the picture stays on your device.",
    crumbs: [{ name: "Image to text", path: "/image-to-text" }],
    cta: { href: "/tools/ocr", label: "Extract text from an image" },
    appName: "FreePDFScanner OCR",
    features: ["Read text from JPG and PNG pictures and screenshots", "Works on photos of printed pages", "Correct the text before you copy it", "Runs in the browser, so the picture is not uploaded"],
    how: [
      "Open the text recognition tool and upload your picture, or take a photo with your camera.",
      "If the page is crooked or has a busy background, crop it first so only the text is left.",
      "Open More options and choose Extract text, then wait while the picture is read.",
      "Check the result in the Extracted text panel, fix any mistakes, and choose Copy text.",
    ],
    goodFor:
      "Copying text from a screenshot, a photographed notice, a page of a book, a receipt or a slide, instead of typing it out again.",
    formats: "Photos and screenshots (JPG, PNG and other image types, up to 25 MB each) and scanned PDFs (the first 50 pages).",
    limits: [
      "English only for now.",
      "Printed text reads well. Handwriting, decorative fonts and very small or blurred text read poorly.",
      "Up to 30 pages are read in one run.",
      "Columns and tables come out as lines of text. The layout of the picture is not rebuilt.",
      "Always check numbers, names and codes: similar characters such as 0 and O can be confused.",
    ],
    privacy: `${PRIVATE} The text engine is served from FreePDFScanner itself, not a third-party service.`,
    faq: [
      { q: "How do I copy text from a picture?", a: "Upload the picture, choose Extract text, then Copy text. The words are on your clipboard, ready to paste." },
      { q: "Can it read a screenshot?", a: "Yes. Screenshots usually read very accurately, because the text is sharp and straight." },
      { q: "Can it read handwriting?", a: "Not reliably. It is made for printed text. Neat block capitals sometimes work, joined handwriting usually does not." },
      { q: "Can I save the text as a file?", a: "Yes. In the scanner, the Export options include TXT and DOCX, which read the pages and download the text as a file." },
      { q: "Is my picture uploaded to a server?", a: "No. The recognition runs in your browser, so the picture never leaves your device." },
    ],
    related: [LINKS.ocr, LINKS.pdfToWord, LINKS.scan, LINKS.imageToPdf, LINKS.createWord],
  },
];


// One Office protection landing page (Word, Excel or PowerPoint): the same tool and the same
// honest limits, worded for the application.
function officePage(o: {
  path: string;
  crumb: string;
  appName: string;
  app: "Word" | "Excel" | "PowerPoint";
  noun: string;
  title: string;
  description: string;
  h1: string;
  formats: string;
  sample: string;
  faqExtra: FaqItem[];
  related: RelatedLink[];
}): LandingPage {
  return {
    path: o.path,
    title: o.title,
    description: o.description,
    h1: o.h1,
    intro: `Add a password so it has to be entered to open the file in Microsoft ${o.app}. Works with ${o.formats}. No account, and nothing is uploaded: the file is encrypted on your own device.`,
    crumbs: [TOOLS_CRUMB, { name: o.crumb, path: o.path }],
    appName: o.appName,
    features: [
      `Encrypts your ${o.noun} with a password`,
      `Uses Microsoft Office's own encryption format, so ${o.app} asks for the password`,
      "Checks the protected copy before you download it",
      "Runs in your browser: no upload, no account",
      "Original file is never changed",
    ],
    how: [
      `Choose your ${o.noun} (${o.formats}, up to 50 MB).`,
      "Type a password and confirm it.",
      "Choose the Protect button.",
      `Download the protected copy, then open it once to check that ${o.app} asks for the password.`,
    ],
    goodFor: `Sending ${o.sample} by email or chat so that only people who know the password can open it.`,
    formats: `${o.formats}, up to 50 MB. Also Office "XML Document" files from a current version of Office, which are converted to the regular file they describe first. Old binary files (.doc, .xls, .ppt), 2003 XML files and files that already have a password are not supported.`,
    limits: [
      "If you forget the password, the file cannot be opened. FreePDFScanner never sees the password and cannot recover it.",
      "Old .doc, .xls and .ppt files are refused: open them in Office and save in the current format first.",
      "Macro-enabled files are encrypted exactly as they are. Macros are not run, changed or removed, and the application decides whether to run them after you enter the password.",
      "A file's contents must match its type: a macro-enabled file saved under a plain .docx, .xlsx or .pptx name is refused.",
      "The password protects the file at rest. Anyone you give the password to can open, copy and edit it.",
      "Protected files open in Microsoft Office 2010 and later and in apps that support Office file encryption. Some other apps and online viewers cannot open them.",
      "Choose a password that is not easy to guess, and send it separately from the file.",
    ],
    privacy: PRIVATE,
    faq: [
      { q: `How do I password protect an ${o.noun} for free?`, a: `Choose your file, enter a password twice, and choose the Protect button. Then download the protected copy. It is free and needs no account.` },
      { q: "Is my file or password uploaded?", a: "No. The file is encrypted by code running in your browser, so neither the file nor the password is sent to FreePDFScanner." },
      { q: `Will ${o.app} ask for the password?`, a: `Yes. The protected file uses the same password format as ${o.app}'s own File > Info > Protect > Encrypt with Password, so ${o.app} asks for the password before it opens.` },
      ...o.faqExtra,
      { q: "Can I protect an old .doc, .xls or .ppt file?", a: "No. Those formats cannot be password-protected the way Office does it. Open the file in Office, save it in the current format, then protect that file." },
      { q: "Can I recover a forgotten password?", a: "No. Nobody, including FreePDFScanner, can open the file without it." },
    ],
    related: o.related,
  };
}

export function getLanding(path: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.path === path);
}

export const LANDING_PATHS = LANDING_PAGES.map((p) => p.path);

// The keyword pages: each explains one task and leads into the tool that does it. Listed in the sitemap
// and linked from the footer of every page, so none of them depends on the sitemap alone to be found.
export const KEYWORD_PATHS = [
  "/merge-pdf",
  "/split-pdf",
  "/edit-pdf",
  "/fill-and-sign-pdf",
  "/delete-pdf-pages",
  "/rotate-pdf",
  "/crop-pdf",
  "/scan-to-pdf",
  "/jpg-to-pdf",
  "/png-to-pdf",
  "/image-to-text",
  "/pdf-to-text",
  "/pdf-to-csv",
  "/pdf-converter",
  "/document-converter",
  "/create-word-document",
] as const;

export const KEYWORD_LINKS = KEYWORD_PATHS.map((path) => {
  const page = LANDING_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`no landing page for ${path}`);
  return { href: path, label: page.crumbs[page.crumbs.length - 1].name };
});

// Exposed so the footer and hub pages link to the same, correctly described places.
export { LINKS as RELATED };
