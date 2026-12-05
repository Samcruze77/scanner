# New growth channels + redirect audit (2026-12-05)

Builds on growth-opportunities.md (2026-10-11), experiment-tracker.csv and the
GSC/Bing numbers from 2026-12-02. Nothing below has been submitted or deployed.

## Where things stand (facts, not estimates)
- Google: ~1.04K impressions / 5 clicks / avg position ~71 (28 days to 2026-11-30).
  **Links report: 0 external links.** This is the main thing holding rankings on pages 6-8.
- Bing is the strongest channel: 4.3K impressions / 111 clicks in 7 days (2026-11-24),
  "pdf scanner" at position ~4.6. Bing's index also feeds DuckDuckGo, Yahoo, Ecosia and
  (in part) ChatGPT search.
- Product Hunt (2026-12-01): #1326, 0 points, no traffic. AlternativeTo: still not live.
  public.tools: submitted 2026-12-02, awaiting review.
- Analytics referrer data was NOT re-checked today (the Supabase connector did not respond).

## Redirect / "links that go nowhere" audit (checked live today)
Working correctly: http->https, apex->www (308), trailing slash stripped (308), and the
existing aliases /pdf-to-word, /pdf-to-excel, /pdf-to-jpg, /pdf-to-png, /word-to-pdf,
/image-to-pdf, /compress-pdf, /ocr, /protect-pdf, /lock-pdf, /password-protect-pdf.

Minor: http://freepdfscanner.com takes two hops (-> https apex -> https www). Harmless.

**404s for pages that exist under a longer path** (people type these, other sites link to
them, and AI answers guess them). Each should 308 to the real page in next.config.ts:

| Typed URL | Should go to |
|---|---|
| /sign-pdf | /tools/sign-pdf |
| /excel-to-pdf, /xlsx-to-pdf | /convert/excel-to-pdf |
| /docx-to-pdf | /convert/word-to-pdf |
| /pdf-to-docx | /convert/pdf-to-word |
| /jpeg-to-pdf | /jpg-to-pdf |
| /photo-to-pdf, /picture-to-pdf | /convert/image-to-pdf |
| /compress-image, /compress-word, /compress-excel | /tools/compress-* |
| /edit-image | /tools/edit-image |
| /pdf-editor | /tools/pdf-editor |
| /annotate-pdf | /tools/annotate |
| /add-image-to-pdf | /tools/add-image |
| /pdf-scanner, /scanner, /scan-pdf | /scan |

Also 404: /about, /contact, /blog. An About/contact page is a trust signal that directory
reviewers (AlternativeTo, SaaSHub, Microsoft Store) look for; /blog could 308 to /guides.

Not features yet (real 404s, possible new pages later): /split-pdf, /unlock-pdf,
/heic-to-pdf. "split pdf" is one of the highest-volume PDF queries; a split tool would be
a new landing page, not just a redirect.

Optional: scanner-five-mocha.vercel.app serves the full site with 200 (canonical points at
www, so it is not a duplicate-content problem). A host-based 308 to www would be cleaner but
check nothing (tests, admin bookmarks) relies on that host first.

## New ways to get users (ranked; none tried before)

1. **Get listed as a CamScanner / Adobe Scan alternative, not only an iLovePDF one.**
   The product is literally a PDF *scanner*, and "CamScanner alternative no watermark / no
   app" pages are currently ranked by small browser-tool blogs (e.g. wildandfreetools.com,
   pdfxpo.pages.dev). Actions: add FreePDFScanner on AlternativeTo's CamScanner and Adobe
   Scan pages once the listing is live; write a guide "Free CamScanner alternative that
   works in your browser (no app, no watermark)". Cost $0. Effort: 1 guide + listing.

2. **Publish the site as an app in the Microsoft Store (PWA via PWABuilder).**
   Microsoft made individual developer registration free (Sept 2025). The site already has a
   valid web manifest with 192/512/maskable icons; it has **no service worker** (/sw.js 404),
   which PWABuilder may require/flag for store packaging. A Store listing is a new discovery
   surface (Store search "pdf scanner") and a strong backlink from microsoft.com.
   Effort: small service worker + package + listing text. Owner creates the account.
   (Google Play via TWA is possible later but costs $25 and new personal accounts need a
   closed test with testers for 14 days first.)

3. **Lean into Bing, since it already works.** Bing gives ~25x Google's clicks. Use the
   IndexNow key on every content change (already set up), add Bing "Recommendations" fixes,
   and check Bing Webmaster > Keywords to pick the next guides from real Bing queries
   rather than Google ones.

4. **"File too large for the portal" pages for specific upload limits.** Government,
   university, job and visa portals publish exact limits (USAJOBS, IRCC Canada, UK councils,
   NHS, Indian embassy portals all have "file too large" help pages). Pages like
   "compress a PDF under 200 KB / 500 KB / 100 KB" and "make a scan small enough for an
   online application" match how people actually search. The compress tool already supports
   a custom target, so these are content pages only. Do not claim a portal's limit unless it
   is read from the portal's own page.

5. **Earn the first real backlinks (the 0-links problem).** Ranked by quality:
   - Ask the help/IT pages that tell applicants how to shrink files (councils, universities,
     libraries) to add a free, no-upload option. The privacy angle (files never leave the
     device; there is a guide proving how to check) is the reason they would link.
   - Selective free directories with human review and real traffic (verify each one first;
     most "400 directories" lists are run by submission sellers).
   - SourceForge and Capterra vendor listings (flagged "needs research" in prospects.csv).

6. **Show HN with a technical write-up** (already planned as E05): "OCR, PDF compression and
   Word->PDF layout entirely in the browser". The custom DOCX layout engine and in-browser
   qpdf encryption are genuinely interesting to that audience. One shot; no vote asking.

7. **AI-answer visibility.** robots.txt already allows all crawlers (good: nothing blocks
   GPTBot/PerplexityBot/Bingbot). llms.txt has no proven effect; skip it. What helps is what
   the guides already do: direct answers in the first paragraph and clear step lists.

## Suggested order
1. Redirect aliases + /about (code; deploys on push).
2. CamScanner-alternative guide + AlternativeTo CamScanner/Adobe Scan entries.
3. Service worker + Microsoft Store listing.
4. Two "under X KB for an online application" pages, then outreach to 10 upload-help pages.
5. Show HN once the write-up exists.

Log each as a new row (E14+) in experiment-tracker.csv when started.

## Sources
- Microsoft: free individual developer registration -
  https://blogs.windows.com/windowsdeveloper/2025/09/10/free-developer-registration-for-individual-developers-on-microsoft-store/
- Publish a PWA to the Microsoft Store -
  https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/microsoft-store
- AlternativeTo CamScanner alternatives - https://alternativeto.net/software/camscanner/
- Example competitor page for the CamScanner angle -
  https://wildandfreetools.com/blog/camscanner-alternative-free-no-watermark-2026
- Portal "file too large" help pages: https://help.usajobs.gov/how-to/account/documents/upload ,
  https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1213 ,
  https://haringey.gov.uk/contact/help-uploading-files
- Directory-quality caveat - https://saascity.io/best-directories-for-seo
