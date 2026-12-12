import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { PdfToPowerPointTool } from "@/components/convert/PdfToPowerPointTool";

import { JsonLd } from "@/components/seo/JsonLd";
import { SeoContent } from "@/components/seo/SeoContent";
import { getLanding } from "@/utils/seo/landing";
import { pageMetadata } from "@/utils/seo/metadata";
import { graph, webApplicationSchema, webPageSchema } from "@/utils/seo/schema";

// getLanding("/convert/pdf-to-powerpoint") always resolves (see utils/seo/landing.ts).
const landing = getLanding("/convert/pdf-to-powerpoint")!;

export const metadata: Metadata = pageMetadata({
  title: landing.title,
  description: landing.description,
  path: "/convert/pdf-to-powerpoint",
});

export default function PdfToPowerPointPage() {
  return (
    <PageShell width="narrow" ads="workflow">
      <JsonLd data={graph(webApplicationSchema("/convert/pdf-to-powerpoint", landing.appName, landing.description, landing.features), webPageSchema("/convert/pdf-to-powerpoint", landing.h1, landing.description, false))} />
      <PageHeader title={landing.h1}>
        Free, no account needed. The conversion happens in your browser, so your file is never uploaded.
      </PageHeader>
      <PdfToPowerPointTool />
      <SeoContent page={landing} />
    </PageShell>
  );
}
