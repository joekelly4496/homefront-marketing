import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CtaPair } from "@/components/site/CtaPair";
import { PhoneScreen, ScreenCard, screens } from "@/components/site/Screens";
import { pageMetadata } from "@/lib/seo";
import {
  graph,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/lib/schema";
import { visiblePosts } from "@/lib/blog";
import { guides } from "@/lib/guides";
import { useCases, findUseCase } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

/** Every page is rendered at build time. */
/** Hourly, for the list of blog posts (src/lib/blog.ts). */
export const revalidate = 3600;

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const useCase = findUseCase(slug);
  if (!useCase) return {};

  return pageMetadata({
    title: useCase.metaTitle,
    description: useCase.metaDescription,
    path: `/use-cases/${useCase.slug}`,
    absoluteTitle: useCase.metaTitle.length > 48,
  });
}

const h2 =
  "text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]";

export default async function UseCasePage({ params }: Params) {
  const { slug } = await params;
  const useCase = findUseCase(slug);
  if (!useCase) notFound();

  const path = `/use-cases/${useCase.slug}`;
  const related = useCases.filter((u) => u.slug !== useCase.slug);
  const shot = screens[useCase.screen];
  const tall = shot.height > shot.width * 1.6;

  const pageGraph = graph([
    webPageSchema({
      name: useCase.metaTitle,
      description: useCase.metaDescription,
      path,
    }),
    breadcrumbSchema([
      { name: "Use cases", path: "/use-cases" },
      { name: useCase.title, path },
    ]),
    faqPageSchema(useCase.faqs),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      {/* The h1, with the quotable answer right under it. */}
      <PageHeader
        eyebrow={
          <nav aria-label="Breadcrumb">
            <Link href="/use-cases" className="hover:text-paper">
              Use cases
            </Link>
          </nav>
        }
        title={useCase.h1}
        subtitle={useCase.lede}
      >
        <CtaPair />
      </PageHeader>

      {/* The problem */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className={`${h2} lg:col-span-5`}>{useCase.problem.title}</h2>
          <ul className="lg:col-span-7">
            {useCase.problem.points.map((point) => (
              <li
                key={point}
                className="border-t border-rule py-5 text-lg leading-normal text-slate-700 sm:text-xl"
              >
                {point}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How it runs, beside the real screen */}
      <section className="overflow-hidden bg-drywall">
        <Container
          size="7xl"
          className={`grid gap-12 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-16 ${
            tall ? "" : "pb-16 sm:pb-24"
          }`}
        >
          <div className={`lg:col-span-7 ${tall ? "lg:pb-24" : ""}`}>
            <h2 className={h2}>{useCase.solution.title}</h2>
            <dl className="mt-9">
              {useCase.solution.points.map((point) => (
                <div key={point.title} className="border-t border-rule py-6">
                  <dt className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
                    {point.title}
                  </dt>
                  <dd className="mt-2 max-w-[620px] text-lg leading-normal text-slate-600">
                    {point.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div
            className={`flex justify-center lg:col-span-5 ${
              tall ? "items-end" : "items-start lg:pt-24"
            }`}
          >
            {tall ? (
              <PhoneScreen
                shot={shot}
                width={330}
                cut={620}
                className="max-sm:!h-[480px] max-sm:!w-[300px]"
              />
            ) : (
              <figure className="w-full max-w-[440px]">
                <ScreenCard shot={shot} />
                <figcaption className="mt-4 text-[15px] leading-normal text-slate-600">
                  A real screen from the app, using our made-up demo company.
                </figcaption>
              </figure>
            )}
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className={`${h2} lg:col-span-5`}>Common questions</h2>
          <div className="lg:col-span-7">
            <FaqList faqs={useCase.faqs} defaultOpen />
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="bg-drywall">
        <Container size="7xl" className="py-16 sm:py-20">
          <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
            Related
          </h2>
          <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
            {slug === "warranty-service-requests" &&
              visiblePosts().map((post) => (
                <li key={post.slug} className="border-t border-rule">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block py-4 text-lg font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-brass sm:text-xl"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            {slug === "warranty-service-requests" &&
              guides.map((g) => (
                <li key={g.slug} className="border-t border-rule">
                  <Link
                    href={`/guides/${g.slug}`}
                    className="block py-4 text-lg font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-brass sm:text-xl"
                  >
                    {g.h1}
                  </Link>
                </li>
              ))}
            {related.map((item) => (
              <li key={item.slug} className="border-t border-rule">
                <Link
                  href={`/use-cases/${item.slug}`}
                  className="block py-4 text-lg font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-brass sm:text-xl"
                >
                  {item.title}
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
