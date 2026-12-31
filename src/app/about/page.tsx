import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { pageMetadata } from "@/lib/seo";
import { graph, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { brand } from "@/lib/content";

const title = "About Afterkey: Built by a Long Island Home Builder";
const description =
  "Afterkey is built by a residential home builder on Long Island. It helps builders and remodelers stay the first call at every home they’ve finished, and earn on the work.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/about",
  absoluteTitle: true,
});

const values = [
  {
    title: "Your name goes first",
    body: "Your company, your logo and your colors lead everything your homeowners see. Ours stays small.",
  },
  {
    title: "Prices you can read",
    body: "Every plan, add-on and processing rate is on the pricing page. Nobody has to get on the phone to find out what this costs.",
  },
  {
    title: "Nobody argues from memory",
    body: "Requests, prices, photos and visits are kept on the home’s record, so you, the sub and the homeowner are all looking at the same thing.",
  },
];

export default function AboutPage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path: "/about" }),
    breadcrumbSchema([{ name: "About", path: "/about" }]),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow="About"
        title="Everything after the keys"
        subtitle={brand.founder}
        art="addition"
      />

      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-28 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className="text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px] lg:col-span-5">
            You built the house. You should be the one they call.
          </h2>
          <div className="max-w-[640px] space-y-6 text-pretty text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-relaxed lg:col-span-7">
            <p>
              A finished house keeps needing work. The gutters fill up. Somebody
              wants two outlets on the patio. A few years later they’re ready to
              finish the basement. Your subs already know that house, and your
              name is already on it.
            </p>
            <p>
              A lot of that work goes to whoever they find online, because
              nobody at a building company has time to take the call, set up the
              visit, chase the sub and collect the money for a $400 job.
            </p>
            <p>
              Afterkey does that part. The homeowner asks in a portal under your
              name, your sub gets the job, and they approve a price with your
              markup in it. When the work is done, the payment splits between
              you and the sub.
            </p>
            <p>
              Callbacks go through the same place. They reach the right sub with
              photos and a deadline, and warranty repairs stay free for the
              homeowner. You can see all of it, and you only step in when
              something needs you.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-drywall">
        <Container size="7xl" className="py-16 sm:py-28">
          <h2 className="text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]">
            How we work
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {values.map((v) => (
              <li key={v.title} className="border-t-2 border-ink pt-6">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {v.title}
                </h3>
                <p className="mt-3 text-lg leading-normal text-slate-600">
                  {v.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
