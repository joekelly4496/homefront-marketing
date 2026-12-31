import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { pageMetadata } from "@/lib/seo";
import { graph, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { brand, comparisons, notList } from "@/lib/content";

const title = "Afterkey vs. a CRM, a Spreadsheet, or a Suite";
const description =
  "How Afterkey compares with a CRM, a spreadsheet, or an all-in-one construction suite for paid work, callbacks and maintenance after closing.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/compare",
  absoluteTitle: true,
});

export default function ComparePage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path: "/compare" }),
    breadcrumbSchema([{ name: "Compare", path: "/compare" }]),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow="Compare"
        title="How Afterkey compares"
        subtitle="Most builders run the years after closing on a phone, a spreadsheet, a CRM, or a feature inside their construction software. Here’s the difference in each case."
      >
        <Link
          href="/compare/buildertrend"
          className="text-lg font-semibold text-paper underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
        >
          Looking at Buildertrend? Read that one
        </Link>
      </PageHeader>

      {comparisons.map((comparison, i) => (
        <section
          key={comparison.id}
          id={comparison.id}
          className={`scroll-mt-20 ${i % 2 ? "bg-drywall" : "bg-paper"}`}
        >
          <Container size="7xl" className="py-16 sm:py-24">
            <h2 className="max-w-[760px] text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]">
              {comparison.title}
            </h2>
            <p className="mt-5 max-w-[720px] text-pretty text-lg leading-normal text-slate-600 sm:text-xl">
              {comparison.verdict}
            </p>
            <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
              {[comparison.ours, comparison.theirs].map((side, k) => (
                <div key={side.label}>
                  <h3
                    className={`text-2xl font-semibold tracking-[-0.02em] ${k ? "text-slate-600" : "text-ink"}`}
                  >
                    {side.label}
                  </h3>
                  <ul className="mt-4">
                    {side.points.map((point) => (
                      <li
                        key={point}
                        className={`border-t border-rule py-4 text-lg leading-snug ${k ? "text-slate-600" : "text-ink"}`}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-drywall">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className="text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px] lg:col-span-5">
            What {brand.name} is not
          </h2>
          <ul className="lg:col-span-7">
            {notList.map((item) => (
              <li
                key={item}
                className="border-t border-rule py-5 text-lg leading-normal text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
