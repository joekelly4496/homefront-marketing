import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { pageMetadata } from "@/lib/seo";
import { graph, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { useCases } from "@/lib/content";

const title = "Use Cases for Home Builders";
const description =
  "How home builders and remodelers use Afterkey: paid jobs after closing, repairs past the warranty, callbacks, subs, maintenance reminders and the homeowner portal.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/use-cases",
});

export default function UseCasesPage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path: "/use-cases" }),
    breadcrumbSchema([{ name: "Use cases", path: "/use-cases" }]),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow="Use cases"
        title="What builders use Afterkey for"
        subtitle="Paid work on homes you’ve finished, callbacks, your subs, and everything the homeowner needs from you. It’s all on every plan."
      />

      <section className="bg-paper">
        <Container size="7xl" className="py-16 sm:py-24">
          <ul className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            {useCases.map((useCase) => (
              <li key={useCase.slug} className="border-t-2 border-ink pt-6">
                <h2 className="text-[26px] font-semibold leading-tight text-ink sm:text-[32px]">
                  <Link
                    href={`/use-cases/${useCase.slug}`}
                    className="underline decoration-transparent decoration-2 underline-offset-[6px] hover:decoration-brass"
                  >
                    {useCase.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[560px] text-lg leading-normal text-slate-600">
                  {useCase.lede}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
