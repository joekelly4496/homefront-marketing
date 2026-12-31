import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CtaPair } from "@/components/site/CtaPair";
import { DemoVideo } from "@/components/site/DemoVideo";
import { PaidJobSteps } from "@/components/site/PaidJobSteps";
import { PhoneScreen, ScreenCard, screens } from "@/components/site/Screens";
import { pageMetadata } from "@/lib/seo";
import {
  graph,
  breadcrumbSchema,
  faqPageSchema,
  videoSchema,
  webPageSchema,
} from "@/lib/schema";
import { findPost } from "@/lib/blog";
import { demoVideo, howItWorks as how } from "@/lib/content";

const title = "How Afterkey Works, Start to Finish";
const description =
  "Add your homes and subs once. Homeowners ask you, your sub gets the job, and the payment splits. See each step in real screens from the app.";
const path = "/how-it-works";

export const metadata = pageMetadata({
  title,
  description,
  path,
  absoluteTitle: true,
});

const h2 =
  "text-balance text-[34px] font-semibold leading-[1.05] sm:text-[46px]";

export default function HowItWorksPage() {
  const middleman = findPost("middleman-between-homeowners-and-subs");
  const pageGraph = graph([
    webPageSchema({ name: title, description, path }),
    breadcrumbSchema([{ name: "How it works", path }]),
    videoSchema(demoVideo, path),
    faqPageSchema(how.faqs),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow="How it works"
        title="Set it up once. Your subs take it from there."
        subtitle={how.answer}
      >
        <CtaPair />
      </PageHeader>

      {/* Before the first request */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className={`${h2} text-ink lg:col-span-5`}>
            Before the first job comes in
          </h2>
          <dl className="lg:col-span-7">
            {how.setup.map((s) => (
              <div key={s.title} className="border-t border-rule py-6">
                <dt className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">
                  {s.title}
                </dt>
                <dd className="mt-2 max-w-[620px] text-lg leading-normal text-slate-600">
                  {s.body}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* One job, in real screens */}
      <section className="bg-ink text-paper">
        <Container size="7xl" className="py-16 sm:py-28">
          <h2 className={`${h2} max-w-[640px]`}>Then a homeowner asks</h2>
          <p className="mt-5 max-w-[620px] text-lg leading-normal text-mist sm:text-xl">
            This one wants two outlets on the patio, a year after closing.
          </p>
          <DemoVideo className="mt-9 sm:mt-12" />
          <PaidJobSteps on="dark" className="mt-14 sm:mt-20" />
          <p className="mt-9 text-[15px] text-mist sm:mt-12 sm:text-base">
            Real screens from the app, using our made-up demo company, Harbor
            Ridge Homes.
          </p>
        </Container>
      </section>

      {/* What can come in */}
      <section className="overflow-hidden bg-drywall">
        <Container size="7xl" className="pt-16 sm:pt-24">
          <h2 className={`${h2} max-w-[700px] text-ink`}>
            Three things a homeowner can send you
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-14 sm:mt-14 lg:grid-cols-3">
            {how.kinds.map((k) => (
              <li key={k.title} className="flex flex-col">
                <h3 className="text-2xl font-semibold leading-tight text-ink sm:text-[28px]">
                  {k.title}
                </h3>
                <p className="mt-2.5 max-w-[400px] text-lg leading-normal text-slate-600">
                  {k.body}
                </p>
                <div className="mt-8 flex justify-center lg:mt-auto lg:pt-10">
                  <PhoneScreen shot={screens[k.screen]} width={300} cut={430} />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* When it stalls */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className={`${h2} text-ink`}>If a sub goes quiet</h2>
            <p className="mt-5 text-lg leading-normal text-slate-600 sm:text-xl">
              {how.quiet}
            </p>
            {middleman && (
              <p className="mt-6 text-lg">
                <Link
                  href={`/blog/${middleman.slug}`}
                  className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4"
                >
                  What being the middleman costs you
                </Link>
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <ScreenCard
              shot={screens.attention}
              sizes="(min-width: 1024px) 700px, 100vw"
            />
          </div>
        </Container>
      </section>

      {/* Who does what */}
      <section className="bg-panel text-paper">
        <Container size="7xl" className="py-16 sm:py-24">
          <h2 className={h2}>Who does what</h2>
          <div className="mt-10 grid gap-12 sm:mt-12 lg:grid-cols-3 lg:gap-12">
            {how.people.map((p) => (
              <div key={p.who}>
                <h3 className="text-2xl font-semibold text-brass sm:text-[28px]">
                  {p.who}
                </h3>
                <ul className="mt-5">
                  {p.does.map((d) => (
                    <li
                      key={d}
                      className="border-t border-line py-4 text-lg leading-normal text-[#d5dbe6]"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Questions */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className={`${h2} text-ink`}>Common questions</h2>
            <p className="mt-5 text-lg text-slate-600">
              <Link
                href="/features"
                className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4"
              >
                Every feature
              </Link>
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={how.faqs} />
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
