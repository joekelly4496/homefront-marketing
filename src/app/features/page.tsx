import Link from "next/link";
import { Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusPill } from "@/components/ui/StatusPill";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CtaPair } from "@/components/site/CtaPair";
import { PhoneScreen, ScreenCard, screens } from "@/components/site/Screens";
import { pageMetadata } from "@/lib/seo";
import { graph, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { brand, featureGroups, notList, useCases } from "@/lib/content";

// This page holds "home builder warranty software" in search. Keep the title,
// the address and the phrase in the first paragraph.
const title = "Home Builder Warranty Software";
const description =
  "Home builder warranty software that also brings in paid work: repairs with your markup, maintenance jobs, callbacks and a homeowner portal in your name.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/features",
});

/** The real screen that goes with a feature. Groups without one go without. */
const groupScreens: Record<string, React.ReactNode> = {
  "repair-billing": <ScreenCard shot={screens.paid} />,
  "maintenance-jobs": (
    <PhoneScreen shot={screens.maintenance} width={300} cut={470} />
  ),
  "white-label": <PhoneScreen shot={screens.services} width={300} cut={470} />,
  warranty: <PhoneScreen shot={screens.callback} width={300} cut={520} />,
  subcontractors: <ScreenCard shot={screens.subJob} />,
  "ai-binder": <ScreenCard shot={screens.binderItem} />,
};

const phoneGroups = new Set(["maintenance-jobs", "white-label", "warranty"]);

export default function FeaturesPage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path: "/features" }),
    breadcrumbSchema([{ name: "Features", path: "/features" }]),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow="Features"
        title="Everything after you hand over the keys"
        subtitle="Afterkey is home builder warranty software that also brings in paid work. Your homeowners ask you, your subs do the job, and it all runs under your name."
      >
        <CtaPair />
      </PageHeader>

      {/* Jump to a part */}
      <nav aria-label="On this page" className="bg-drywall">
        <Container size="7xl" className="py-5">
          <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
            {featureGroups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-block py-1 text-base font-medium text-ink underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-brass"
                >
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {featureGroups.map((group, i) => {
        const screen = groupScreens[group.id];
        const isPhone = phoneGroups.has(group.id);
        return (
          <section
            key={group.id}
            id={group.id}
            className={`scroll-mt-20 overflow-hidden ${i % 2 ? "bg-drywall" : "bg-paper"}`}
          >
            <Container
              size="7xl"
              className={`grid gap-10 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-16 ${
                isPhone ? "" : "pb-16 sm:pb-24"
              }`}
            >
              <div className="flex flex-col lg:col-span-6">
                {group.status !== "live" && (
                  <div className="mb-4">
                    <StatusPill status={group.status} />
                  </div>
                )}
                <h2 className="max-w-[560px] text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]">
                  {group.title}
                </h2>
                <p className="mt-4 max-w-[520px] text-pretty text-lg leading-normal text-slate-600">
                  {group.summary}
                </p>
                {screen && (
                  <div
                    className={`mt-10 ${
                      isPhone
                        ? "hidden flex-1 items-end justify-center lg:flex"
                        : "max-w-[440px]"
                    }`}
                  >
                    {screen}
                  </div>
                )}
              </div>
              <div className={`lg:col-span-6 ${isPhone ? "lg:pb-24" : ""}`}>
                <FaqList
                  faqs={group.points.map((p) => ({
                    q: p.title,
                    a: p.description,
                  }))}
                />
              </div>
              {screen && isPhone && (
                <div className="flex justify-center lg:hidden">{screen}</div>
              )}
            </Container>
          </section>
        );
      })}

      {/* The honest boundary list */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className="text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]">
              What {brand.name} is not
            </h2>
            <p className="mt-6 text-base">
              <Link
                href="/compare"
                className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:decoration-ink"
              >
                Compare it to a CRM, a spreadsheet or a construction suite
              </Link>
            </p>
          </div>
          <ul className="lg:col-span-7">
            {notList.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-t border-rule py-5 text-lg leading-normal text-slate-700"
              >
                <Minus
                  className="mt-1 h-5 w-5 shrink-0 text-brass-dark"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Deeper pages */}
      <section className="bg-drywall">
        <Container size="7xl" className="py-16 sm:py-24">
          <h2 className="text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]">
            Read more about one part
          </h2>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {useCases.map((u) => (
              <li key={u.slug} className="border-t border-rule">
                <Link
                  href={`/use-cases/${u.slug}`}
                  className="block py-5 text-xl font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-brass"
                >
                  {u.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
