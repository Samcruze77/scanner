import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeoContent } from "@/components/seo/SeoContent";
import { SplitPdfTool } from "@/components/split/SplitPdfTool";
import { getLanding } from "@/utils/seo/landing";
import { pageMetadata } from "@/utils/seo/metadata";
import { graph, webApplicationSchema, webPageSchema } from "@/utils/seo/schema";

// getLanding("/split-pdf") always resolves (see utils/seo/landing.ts).
const landing = getLanding("/split-pdf")!;

export const metadata: Metadata = pageMetadata({
  title: landing.title,
  description: landing.description,
  path: "/split-pdf",
});

export default function SplitPdfPage() {
  return (
    <PageShell width="narrow" ads="workflow">
      <JsonLd
        data={graph(
          webApplicationSchema("/split-pdf", landing.appName, landing.description, landing.features),
          webPageSchema("/split-pdf", landing.h1, landing.description, false),
        )}
      />
      <PageHeader title={landing.h1}>{landing.intro}</PageHeader>
      <SplitPdfTool />
      <SeoContent page={landing} />
    </PageShell>
  );
}
