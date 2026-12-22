import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { MessageThread } from "@/components/MessageThread";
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
  "text-balance text-3xl font-semibold tracking-tight text-slate-900";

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

      {/* The problem, told as the thread every builder has on his phone */}
      <section className="py-14 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:pt-6">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              {page.lede}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
              You can fix most of this without buying anything.{" "}
              <a
                href="#what-to-change"
                className="font-medium text-tape underline underline-offset-4 hover:text-tape-dark"
              >
                Skip to the five changes
              </a>
            </p>
          </div>
          <div className="lg:col-span-6">
            <MessageThread thread={page.before} />
          </div>
        </Container>
      </section>

      <section className="border-y border-drywall bg-white py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className={h2}>{page.why.title}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              {page.why.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                {page.source.text}{" "}
                <a
                  href={page.source.href}
                  rel="nofollow noopener"
                  className="text-tape underline underline-offset-4 hover:text-tape-dark"
                >
                  {page.source.label}
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="what-to-change" className="scroll-mt-20 py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className={h2}>{page.steps.title}</h2>
            <p className="mt-4 text-lg text-slate-600">{page.steps.intro}</p>
            <ol className="mt-8 space-y-7">
              {page.steps.items.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 font-display text-2xl font-semibold leading-7 text-brass-dark"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-7 text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className={`${h2} mt-16`}>{page.worry.title}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              {page.worry.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-drywall bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className={h2}>{page.product.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {page.product.intro}
            </p>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-600 marker:text-brass">
              {page.product.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mt-6 text-base text-slate-600">{brand.founder}</p>
          </div>
          <div className="lg:col-span-6">
            <MessageThread thread={page.after} />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className={h2}>Questions builders ask</h2>
            <div className="mt-8">
              <FaqList faqs={page.faqs} />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-drywall bg-drywall/50 py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className={h2}>Let the next callback skip your phone</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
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
            <p className="mt-4 text-sm text-slate-500">{trial.fine}</p>
            <p className="mt-8 text-base text-slate-600">
              Want the details first? Read how{" "}
              <Link
                href="/use-cases/warranty-service-requests"
                className="text-tape underline underline-offset-4 hover:text-tape-dark"
              >
                service requests
              </Link>{" "}
              work, or{" "}
              <Link
                href="/for-subcontractors"
                className="text-tape underline underline-offset-4 hover:text-tape-dark"
              >
                what your subs see
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
