import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CtaPair } from "@/components/site/CtaPair";
import { pageMetadata } from "@/lib/seo";
import {
  graph,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildertrend as bt } from "@/lib/content";

const title = "Afterkey vs. Buildertrend for Work After Closing";
const description =
  "Buildertrend runs the build. Afterkey runs what comes after it: paid jobs, callbacks and maintenance at homes you’ve finished. An honest side-by-side.";
const path = "/compare/buildertrend";

export const metadata = pageMetadata({
  title,
  description,
  path,
  absoluteTitle: true,
});

const h2 =
  "text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]";

export default function BuildertrendPage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path }),
    breadcrumbSchema([
      { name: "Compare", path: "/compare" },
      { name: "Buildertrend", path },
    ]),
    faqPageSchema(bt.faqs),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow={
          <nav aria-label="Breadcrumb">
            <Link href="/compare" className="hover:text-paper">
              Compare
            </Link>
          </nav>
        }
        title="Afterkey and Buildertrend"
        subtitle={bt.answer}
      >
        <CtaPair />
      </PageHeader>

      <section className="bg-paper">
        <Container size="7xl" className="py-16 sm:py-24">
          <h2 className={h2}>Side by side</h2>
          {/* On phones each row stacks: the topic, then ours, then theirs. */}
          <div className="mt-10">
            <table className="w-full border-collapse text-left max-md:block">
              <thead className="max-md:hidden">
                <tr className="align-bottom">
                  <th scope="col" className="w-[24%] pb-4">
                    <span className="sr-only">What it covers</span>
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] pb-4 pr-8 font-display text-2xl font-semibold tracking-[-0.02em] text-ink"
                  >
                    Afterkey
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] pb-4 font-display text-2xl font-semibold tracking-[-0.02em] text-slate-600"
                  >
                    Buildertrend
                  </th>
                </tr>
              </thead>
              <tbody className="max-md:block">
                {bt.rows.map((row) => (
                  <tr key={row.label} className="border-t border-rule align-top max-md:block max-md:py-6">
                    <th
                      scope="row"
                      className="py-5 pr-6 text-lg font-semibold text-ink max-md:block max-md:py-0"
                    >
                      {row.label}
                    </th>
                    <td className="py-5 pr-8 text-lg leading-normal text-ink max-md:mt-3 max-md:block max-md:p-0">
                      <span className="block text-base font-semibold text-brass-dark md:hidden">
                        Afterkey
                      </span>
                      {row.afterkey}
                    </td>
                    <td className="py-5 text-lg leading-normal text-slate-600 max-md:mt-3 max-md:block max-md:p-0">
                      <span className="block text-base font-semibold text-slate-600 md:hidden">
                        Buildertrend
                      </span>
                      {row.them}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-[760px] text-[15px] leading-normal text-slate-600">
            {bt.checked} Buildertrend is a trademark of its owner. Afterkey
            isn’t affiliated with them.
          </p>
        </Container>
      </section>

      <section className="bg-drywall">
        <Container
          size="7xl"
          className="grid gap-12 py-16 sm:py-24 md:grid-cols-2 md:gap-16"
        >
          {[bt.pickThem, bt.pickUs].map((col) => (
            <div key={col.title}>
              <h2 className="text-balance text-[28px] font-semibold leading-tight text-ink sm:text-[36px]">
                {col.title}
              </h2>
              <ul className="mt-6">
                {col.points.map((p) => (
                  <li
                    key={p}
                    className="border-t border-rule py-4 text-lg leading-normal text-slate-700"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className={`${h2} lg:col-span-5`}>Common questions</h2>
          <div className="lg:col-span-7">
            <FaqList faqs={bt.faqs} defaultOpen />
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
