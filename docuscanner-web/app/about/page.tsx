// About FreePDFScanner: what the site is, how it handles files, how it is paid for, who
// runs it and how to reach us. Directory reviewers, app stores and visitors deciding
// whether to trust a free tool look for this page.
//
// Keep every statement checkable against the product: the operator name and contact
// address come from the privacy policy (app/privacy/page.tsx); the "no sign-up, no
// watermark, supported by ads" claims match the home page. The two addresses split the
// same way as the privacy policy: support@ for help with the tools, info@ for privacy and
// everything else. Both were confirmed to receive outside mail (support@ on 2026-12-04).

import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/utils/seo/metadata";
import { absoluteUrl } from "@/utils/seo/site";
import { breadcrumbSchema, graph, organizationSchema, webPageSchema } from "@/utils/seo/schema";

const PATH = "/about";
const TITLE = "About FreePDFScanner";
// Search-result title: the 20-character heading alone is too short to say what the site is.
const META_TITLE = "About FreePDFScanner: Free PDF Tools in Your Browser";
const DESCRIPTION =
  "Who runs FreePDFScanner, how its free PDF scanner and document tools work in your browser, how the site is paid for, and how to contact us.";

export const metadata: Metadata = pageMetadata({ title: META_TITLE, description: DESCRIPTION, path: PATH });

const OPERATOR = "S.O AJOSE TECH INTEGRATED SERVICE LTD";
const CONTACT_EMAIL = "info@freepdfscanner.com";
const SUPPORT_EMAIL = "support@freepdfscanner.com";

const TOOLS: { href: string; label: string }[] = [
  { href: "/scan", label: "scan documents to PDF" },
  { href: "/convert", label: "convert between PDF, Word, Excel and images" },
  { href: "/tools/pdf-editor", label: "edit" },
  { href: "/tools/sign-pdf", label: "sign" },
  { href: "/tools/ocr", label: "extract text" },
  { href: "/tools/compress-pdf", label: "compress" },
  { href: "/tools/protect-pdf", label: "password-protect" },
];

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="card scroll-mt-20 p-5 sm:p-6">
      <h2 className="section-title">{title}</h2>
      <div className="muted mt-3 space-y-3 text-sm leading-6">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd
        data={graph(
          { ...webPageSchema(PATH, TITLE, DESCRIPTION), "@type": "AboutPage", about: { "@id": `${absoluteUrl("/")}#organization` } },
          {
            ...organizationSchema(),
            legalName: OPERATOR,
            email: CONTACT_EMAIL,
            contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: SUPPORT_EMAIL, availableLanguage: "en" },
          },
          breadcrumbSchema(PATH, [{ name: "About", path: PATH }]),
        )}
      />
      <PageHeader title={TITLE}>Free online tools to scan, convert, edit, sign and compress documents, right in your browser.</PageHeader>

      <div className="space-y-4">
        <Section title="What FreePDFScanner is">
          <p>
            FreePDFScanner is a set of free document tools that work in a web browser on a phone, tablet or computer. You can{" "}
            {TOOLS.map((tool, i) => (
              <span key={tool.href}>
                {i > 0 && (i === TOOLS.length - 1 ? " and " : ", ")}
                <Link href={tool.href} className="underline hover:no-underline">
                  {tool.label}
                </Link>
              </span>
            ))}{" "}
            PDFs without installing an app.
          </p>
          <p>
            It is built for the everyday jobs that come with paperwork: turning a phone photo of a paper document into a clean
            PDF, getting a file under an upload limit, signing a form, or turning a PDF back into something you can edit.
          </p>
        </Section>

        <Section title="Your files stay on your device">
          <p>
            The tools do their work inside your browser. When you scan, convert, compress, sign or protect a file, it is not sent to
            our servers. The only exception is a document you choose to save to your account, which is then kept so you can find
            it under History.
          </p>
          <p>
            You do not have to take our word for it: the guide{" "}
            <Link href="/guides/how-to-check-a-pdf-site-does-not-upload-your-file" className="underline hover:no-underline">
              how to check that a PDF site does not upload your file
            </Link>{" "}
            shows how to watch what any site sends, using the tools already in your browser. The{" "}
            <Link href="/privacy" className="underline hover:no-underline">
              Privacy Policy
            </Link>{" "}
            explains what information we do collect, such as anonymous usage statistics when you allow them.
          </p>
        </Section>

        <Section title="Free, with no sign-up">
          <p>
            Every tool works without an account, and downloads carry no watermark. The site is paid for by advertising, which is
            why you will see ads on some pages. An account is optional and only needed to save documents to History.
          </p>
        </Section>

        <Section title="Who runs it">
          <p>
            FreePDFScanner.com is operated by {OPERATOR}. Alongside the tools we publish{" "}
            <Link href="/guides" className="underline hover:no-underline">
              practical guides
            </Link>{" "}
            that explain what each one does, including its limits.
          </p>
        </Section>

        <Section id="contact" title="Contact us">
          <p>
            For help with a tool, bug reports and feedback, email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="underline hover:no-underline">
              {SUPPORT_EMAIL}
            </a>
            . If something did not work, tell us which tool you used, your device and browser, and what happened; please do not
            attach private documents.
          </p>
          <p>
            For partnership or press enquiries and anything else, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:no-underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p>
            For privacy questions and requests about your information, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:no-underline">
              {CONTACT_EMAIL}
            </a>
            ; the{" "}
            <Link href="/privacy" className="underline hover:no-underline">
              Privacy Policy
            </Link>{" "}
            explains your rights.
          </p>
        </Section>
      </div>
    </PageShell>
  );
}
