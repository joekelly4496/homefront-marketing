import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { pageMetadata } from "@/lib/seo";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
  graph,
} from "@/lib/schema";
import { postDate } from "@/lib/blog";
import { findGuide, guides } from "@/lib/guides";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params) {
  const guide = findGuide((await params).slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    absoluteTitle: true,
    article: { published: guide.checked },
  });
}

const h2 =
  "text-balance text-[34px] font-semibold leading-[1.05] sm:text-[46px]";

export default async function GuidePage({ params }: Params) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const others = guides.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <JsonLd
        data={graph([
          articleSchema({
            path,
            title: guide.h1,
            description: guide.metaDescription,
            date: guide.checked,
          }),
          breadcrumbSchema([{ name: guide.h1, path }]),
          faqPageSchema(guide.faqs),
        ])}
      />

      <PageHeader
        eyebrow={`For ${guide.state} builders`}
        title={guide.h1}
        subtitle={guide.answer}
      >
        <p className="max-w-[600px] text-base leading-normal text-mist">
          Checked against the official text on{" "}
          <time dateTime={guide.checked}>{postDate(guide.checked)}</time>. This
          is general information, not legal advice.
        </p>
      </PageHeader>

      {/* The periods */}
      <section className="bg-paper">
        <Container size="7xl" className="py-16 sm:py-24">
          <h2 className={`${h2} max-w-[760px] text-ink`}>
            What’s covered, and for how long
          </h2>
          <dl className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-3 lg:gap-12">
            {guide.periods.map((p) => (
              <div key={p.length} className="border-t-2 border-ink pt-6">
                <dt>
                  <span className="block font-display text-[48px] font-semibold leading-none tracking-[-0.035em] text-ink sm:text-[60px]">
                    {p.length}
                  </span>
                  <span className="mt-4 block font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
                    {p.covers}
                  </span>
                </dt>
                <dd className="mt-3 text-lg leading-normal text-slate-600">
                  {p.note}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-[760px] text-lg leading-normal text-slate-700 sm:text-xl">
            {guide.periodsNote}
          </p>
        </Container>
      </section>

      {/* The rules */}
      <section className="bg-drywall">
        <Container size="7xl" className="py-16 sm:py-24">
          <div className="grid gap-16 sm:gap-20">
            {guide.sections.map((s) => (
              <div
                key={s.title}
                className="grid gap-6 lg:grid-cols-12 lg:gap-16"
              >
                <h2 className="text-balance text-[30px] font-semibold leading-[1.08] text-ink sm:text-[38px] lg:col-span-5">
                  {s.title}
                </h2>
                <div className="lg:col-span-7">
                  {s.intro && (
                    <p className="mb-5 text-lg leading-normal text-slate-700">
                      {s.intro}
                    </p>
                  )}
                  <ul>
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="border-t border-rule py-4 text-lg leading-normal text-slate-700"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Where Afterkey fits */}
      <section className="bg-panel text-paper">
        <Container
          size="7xl"
          className="grid gap-8 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className={h2}>Keeping track of it</h2>
            <p className="mt-5 text-lg leading-normal text-mist">
              Afterkey is software for builders that handles requests after you
              hand over the keys. It keeps the dates and the record. It doesn’t
              decide what the law requires.
            </p>
            <p className="mt-6">
              <Link
                href="/how-it-works"
                className="text-lg font-semibold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
              >
                How Afterkey works
              </Link>
            </p>
          </div>
          <ul className="lg:col-span-7">
            {guide.afterkey.map((a) => (
              <li
                key={a}
                className="border-t border-line py-5 text-lg leading-normal text-[#d5dbe6] sm:text-xl"
              >
                {a}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Questions and sources */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className={`${h2} text-ink lg:col-span-5`}>Common questions</h2>
          <div className="lg:col-span-7">
            <FaqList faqs={guide.faqs} />
          </div>
        </Container>
        <Container size="7xl" className="pb-16 sm:pb-24">
          <div className="border-t border-rule pt-10">
            <h2 className="text-2xl font-semibold text-ink">
              Where this comes from
            </h2>
            <ul className="mt-5 space-y-3">
              {guide.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    rel="noopener"
                    target="_blank"
                    className="text-lg text-ink underline decoration-brass decoration-2 underline-offset-4"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[760px] text-base leading-relaxed text-slate-600">
              We’re a software company, not a law firm. Laws and plans change,
              and your contract matters, so talk to a {guide.state} attorney
              about your own situation.
            </p>
            {others.map((g) => (
              <p key={g.slug} className="mt-6 text-lg">
                <Link
                  href={`/guides/${g.slug}`}
                  className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4"
                >
                  {g.h1}
                </Link>
              </p>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
