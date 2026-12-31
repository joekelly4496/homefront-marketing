import Link from "next/link";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import {
  graph,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/lib/schema";
import {
  brand,
  pricing,
  coreFaqs,
  pricingFaqs,
} from "@/lib/content";

const title = "Frequently Asked Questions";
const description =
  "What Afterkey is, who it is for, what it costs, what the AI does, how homeowners use it, and how it differs from a CRM. Straight answers, no sales call.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/faq",
});

/**
 * Pricing questions — processing rates, add-on prices — render on /pricing
 * and nowhere else. This page links to them instead of repeating them.
 */
const allFaqs = coreFaqs;
const pricingQuestionCount = pricingFaqs.length;

export default function FaqPage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path: "/faq" }),
    breadcrumbSchema([{ name: "FAQ", path: "/faq" }]),
    faqPageSchema(allFaqs),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      <PageHeader
        eyebrow="FAQ"
        title="Questions builders ask"
        subtitle={brand.definition}
      />

      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <h2 className="text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]">
              How it works
            </h2>
            <p className="mt-5 max-w-[360px] text-lg leading-normal text-slate-600">
              Can’t find yours? Email{" "}
              <a
                href={`mailto:${brand.email}`}
                className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4"
              >
                {brand.email}
              </a>{" "}
              and a person will answer.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={coreFaqs} />
          </div>
        </Container>
      </section>

      <section className="bg-drywall">
        <Container
          size="7xl"
          className="grid gap-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16"
        >
          <h2 className="text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px] lg:col-span-4">
            About the price
          </h2>
          <p className="max-w-[640px] text-lg leading-normal text-slate-700 sm:text-xl lg:col-span-8">
            Plans start at ${pricing.startingPrice} a month for up to{" "}
            {pricing.plans[0].homes} active homes, with no contract.{" "}
            <Link
              href="/pricing#faq"
              className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:decoration-ink"
            >
              The {pricingQuestionCount} pricing questions
            </Link>{" "}
            are on the pricing page.
          </p>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
