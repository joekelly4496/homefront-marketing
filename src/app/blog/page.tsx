import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { pageMetadata } from "@/lib/seo";
import { graph, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { postDate, visiblePosts } from "@/lib/blog";

const title = "Blog for Home Builders and Remodelers";
const description =
  "One problem at a time that builders run into after they hand over the keys: what it costs, and what to do about it.";

/** Hourly, so an approved post appears on its day (src/lib/blog.ts). */
export const revalidate = 3600;

export const metadata = pageMetadata({ title, description, path: "/blog" });

export default function BlogPage() {
  const posts = visiblePosts();
  if (posts.length === 0) notFound();

  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ name: title, description, path: "/blog" }),
          breadcrumbSchema([{ name: "Blog", path: "/blog" }]),
        ])}
      />

      <PageHeader
        eyebrow="Blog"
        title="After the keys"
        subtitle="The problems builders and remodelers run into once the job is done, one at a time."
      />

      <section className="bg-paper">
        <Container size="7xl" className="py-14 sm:py-20">
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="border-t border-rule last:border-b">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-3 py-9 sm:py-12 lg:grid-cols-12 lg:gap-16"
                >
                  <p className="text-base text-slate-600 lg:col-span-3 lg:pt-2">
                    <time dateTime={post.date}>{postDate(post.date)}</time>
                    {!post.approved && (
                      <span className="ml-3 rounded-[4px] bg-brass px-2 py-1 text-sm font-semibold text-ink">
                        Draft
                      </span>
                    )}
                  </p>
                  <div className="lg:col-span-9">
                    <h2 className="max-w-[760px] text-balance text-[30px] font-semibold leading-[1.08] text-ink decoration-brass decoration-2 underline-offset-[6px] group-hover:underline sm:text-[42px]">
                      {post.title}
                    </h2>
                    <p className="mt-4 max-w-[680px] text-pretty text-lg leading-normal text-slate-600">
                      {post.metaDescription}
                    </p>
                  </div>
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
