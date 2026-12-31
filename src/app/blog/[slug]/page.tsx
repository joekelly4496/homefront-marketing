import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { pageMetadata } from "@/lib/seo";
import { blogPostSchema, breadcrumbSchema, faqPageSchema, graph } from "@/lib/schema";
import { findPost, postDate, visiblePosts } from "@/lib/blog";

type Params = { params: Promise<{ slug: string }> };

/**
 * Hourly, so an approved post appears on its day (src/lib/blog.ts). Until then,
 * and for any address that isn't a post, the page is a 404.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return visiblePosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params) {
  const post = findPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    absoluteTitle: post.metaTitle.length > 48,
    article: { published: post.date },
  });
}

export default async function BlogPostPage({ params }: Params) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const others = visiblePosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const { Body } = post;

  return (
    <>
      <JsonLd
        data={graph([
          blogPostSchema(post),
          breadcrumbSchema([
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ]),
          ...(post.faqs.length > 0 ? [faqPageSchema(post.faqs)] : []),
        ])}
      />

      {!post.approved && (
        <p className="bg-brass px-5 py-3 text-center text-base font-semibold text-ink">
          Draft. Only people with this preview link can see it.
        </p>
      )}

      <article>
        <PageHeader
          art="none"
          eyebrow={
            <nav aria-label="Breadcrumb">
              <Link href="/blog" className="hover:text-paper">
                Blog
              </Link>
            </nav>
          }
          title={post.title}
          subtitle={post.answer}
        >
          <p className="text-base text-mist">
            Afterkey, <time dateTime={post.date}>{postDate(post.date)}</time>
          </p>
        </PageHeader>

        <div className="bg-paper">
          <Container size="7xl" className="py-14 sm:py-20">
            <div className="max-w-[680px] text-lg leading-[1.65] text-slate-700 sm:text-xl sm:leading-[1.65] [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:decoration-brass [&_a]:decoration-2 [&_a]:underline-offset-4 [&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:text-balance [&_h2]:text-[30px] [&_h2]:font-semibold [&_h2]:leading-[1.1] [&_h2]:text-ink sm:[&_h2]:text-[38px] [&_h3]:mb-2 [&_h3]:mt-9 [&_h3]:text-[22px] [&_h3]:font-semibold [&_h3]:leading-tight [&_h3]:text-ink sm:[&_h3]:text-2xl [&_strong]:font-semibold [&_strong]:text-ink [&_li]:border-t [&_li]:border-rule [&_li]:py-4 [&_p+p]:mt-6 [&_ul]:mt-7">
              <Body />
              {post.faqs.length > 0 && (
                <>
                  <h2>Questions builders ask</h2>
                  {post.faqs.map((f) => (
                    <div key={f.q}>
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </Container>
        </div>
      </article>

      {others.length > 0 && (
        <section className="bg-drywall">
          <Container size="7xl" className="py-14 sm:py-20">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
              Read next
            </h2>
            <ul className="mt-6">
              {others.map((p) => (
                <li key={p.slug} className="border-t border-rule">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="block py-4 text-lg font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-brass sm:text-xl"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <ClosingCta />
    </>
  );
}
