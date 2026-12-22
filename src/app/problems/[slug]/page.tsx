import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { ExampleChat } from "@/components/ExampleChat";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import {
  graph,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/lib/schema";
import { brand, primaryCta, signupHref, trial } from "@/lib/content";
import { findProblemPage, problemPages } from "@/lib/problems";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return problemPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const page = findProblemPage(slug);
  if (!page) return {};

  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/problems/${page.slug}`,
  });
}

const h2 =
  "text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl";

export default async function ProblemRoute({ params }: Params) {
  const { slug } = await params;
  const page = findProblemPage(slug);
  if (!page) notFound();

  const path = `/problems/${page.slug}`;
  const pageGraph = graph([
    webPageSchema({
      name: page.metaTitle,
      description: page.metaDescription,
      path,
    }),
    breadcrumbSchema([{ name: page.h1, path }]),
    faqPageSchema(page.faqs),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      {/* The problem */}
      <section className="py-12 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-slate-700">
              {page.lede}
            </p>
            <div className="mt-8">
              <Button href={signupHref} size="lg" className="w-full sm:w-auto">
                {primaryCta}
              </Button>
              <p className="mt-3 text-base text-slate-600">
                {trial.short}
              </p>
            </div>
          </div>
          <div className="w-full max-w-md lg:justify-self-end">
            <ExampleChat chat={page.before} />
          </div>
        </Container>
      </section>

      {/* Afterkey */}
      <section className="border-y border-drywall bg-white py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={h2}>{page.product.title}</h2>
            <ul className="mt-8 space-y-7">
              {page.product.points.map((point) => (
                <li key={point.title} className="border-l-2 border-brass pl-5">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-lg leading-relaxed text-slate-700">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-md lg:justify-self-end">
            <ExampleChat chat={page.product.chat} />
          </div>
        </Container>
      </section>

      {/* What the middle costs */}
      <section className="bg-ink py-16 text-paper sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {page.cost.title}
          </h2>
          <div className="mt-8 flex flex-wrap gap-x-14 gap-y-6">
            {page.cost.figures.map((f) => (
              <p key={f.label} className="flex items-baseline gap-3">
                <span className="font-display text-7xl font-semibold leading-none">
                  {f.value}
                </span>
                <span className="text-2xl">{f.label}</span>
              </p>
            ))}
          </div>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-drywall">
            {page.cost.body}{" "}
            <a
              href={page.cost.sourceHref}
              rel="nofollow noopener"
              className="underline underline-offset-4 hover:text-paper"
            >
              {page.cost.sourceLabel}
            </a>
          </p>
        </Container>
      </section>

      {/* By hand */}
      <section className="py-16 sm:py-24">
        <Container>
          <h2 className={h2}>{page.byHand.title}</h2>
          <ol className="mt-8 max-w-3xl divide-y divide-drywall border-y border-drywall">
            {page.byHand.items.map((item) => (
              <li
                key={item.title}
                className="grid gap-1 py-5 sm:grid-cols-2 sm:gap-8"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-lg leading-relaxed text-slate-700">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-xl text-xl font-semibold leading-relaxed text-slate-900">
            {page.byHand.close}
          </p>
        </Container>
      </section>

      {/* Questions */}
      <section className="border-t border-drywall bg-white py-16 sm:py-24">
        <Container>
          <h2 className={h2}>Questions builders ask</h2>
          <div className="mt-8 max-w-3xl">
            <FaqList faqs={page.faqs} />
          </div>
        </Container>
      </section>

      {/* Start */}
      <section className="border-t border-drywall bg-drywall/50 py-16 sm:py-24">
        <Container>
          <h2 className={h2}>Let the next callback skip your phone</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
            {trial.body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={signupHref} size="lg">
              {primaryCta}
            </Button>
            <Button href="/pricing" size="lg" variant="secondary">
              See pricing
            </Button>
          </div>
          <p className="mt-5 max-w-xl text-base text-slate-600">
            {trial.fine}
          </p>
          <p className="mt-2 text-base text-slate-600">{brand.founder}</p>
        </Container>
      </section>
    </>
  );
}
