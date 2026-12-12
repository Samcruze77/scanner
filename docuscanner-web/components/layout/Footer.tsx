// Site footer: links to every main tool, converter and guide from every page, so people
// (and crawlers) can always reach them, and one honest line about how the site works.

import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { Logo } from "@/components/layout/Logo";
import { FEATURES } from "@/utils/features/plans";
import { GUIDES } from "@/utils/seo/guides";
import { KEYWORD_LINKS } from "@/utils/seo/landing";
import { SITE_NAME } from "@/utils/seo/site";

const TOOLS = [
  { href: "/scan", label: "Scan to PDF" },
  { href: "/tools/pdf-editor", label: "Edit PDF" },
  { href: "/tools/sign-pdf", label: "Sign PDF" },
  { href: "/tools/annotate", label: "Annotate PDF" },
  { href: "/tools/add-image", label: "Add image to PDF" },
  { href: "/tools/ocr", label: "OCR: extract text" },
  { href: "/tools/edit-image", label: "Edit image" },
  { href: "/tools/compress-pdf", label: "Compress PDF" },
  { href: "/tools/compress-image", label: "Compress image" },
  { href: "/tools/protect-pdf", label: "Protect PDF" },
  ...(FEATURES["protect.docx"].implemented
    ? [
        { href: "/tools/protect-word", label: "Protect Word document" },
        { href: "/tools/protect-excel", label: "Protect Excel workbook" },
        { href: "/tools/protect-powerpoint", label: "Protect PowerPoint" },
      ]
    : []),
];

const CONVERT = [
  { href: "/convert/image-to-pdf", label: "Image to PDF" },
  { href: "/convert/word-to-pdf", label: "Word to PDF" },
  { href: "/convert/pdf-to-word", label: "PDF to Word" },
  { href: "/convert/pdf-to-powerpoint", label: "PDF to PowerPoint" },
  { href: "/convert/excel-to-pdf", label: "Excel to PDF" },
  { href: "/convert/pdf-to-excel", label: "PDF to Excel" },
  { href: "/convert/pdf-to-jpg", label: "PDF to JPG" },
  { href: "/convert/pdf-to-png", label: "PDF to PNG" },
];

const linkClass = "inline-flex min-h-11 items-center text-sm hover:underline";

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="panel-title mb-1">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-chrome">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Logo variant="full" />
            <p className="muted mt-2 max-w-xs text-sm leading-6">
              Free online PDF scanner and document tools. Your files are processed in your browser and are not uploaded.
            </p>
          </div>
          <Column title="Tools" links={TOOLS} />
          <Column title="Convert" links={CONVERT} />
          <Column title="Popular tasks" links={KEYWORD_LINKS} />
          <Column
            title="Guides"
            links={[{ href: "/guides", label: "All guides" }, ...GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1.replace(/^How to /, "How to ") }))]}
          />
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="muted text-xs">
            &copy; {new Date().getFullYear()} {SITE_NAME}. Free to use and supported by ads.{" "}
            <Link href="/about" className="underline hover:no-underline">
              About
            </Link>
            {" · "}
            <Link href="/privacy" className="underline hover:no-underline">
              Privacy Policy
            </Link>
            {" \u00B7 "}
            <CookieSettingsButton />
            {" · "}
            <a href="/licenses/third-party-notices.txt" className="underline hover:no-underline">
              Open-source notices
            </a>
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <span className="muted">
              General inquiries:{" "}
              <a href="mailto:info@freepdfscanner.com" className="hover:underline">
                info@freepdfscanner.com
              </a>
            </span>
            <span className="muted">
              Support &amp; report issues:{" "}
              <a href="mailto:support@freepdfscanner.com" className="hover:underline">
                support@freepdfscanner.com
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
