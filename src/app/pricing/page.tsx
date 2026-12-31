import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CtaPair } from "@/components/site/CtaPair";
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
  commitments,
  demoCta,
  pricingFaqs,
  smsStatus,
} from "@/lib/content";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

const title = `Pricing: Plans From $${pricing.startingPrice}/Month by Active Homes`;
const starterAi = pricing.ai.plans[0];

const description = `Plans by size: ${pricing.plans.map((p, i) => `$${p.price}${i === 0 ? "/month" : ""} up to ${p.homes}${i === 0 ? " active homes" : ""}`).join(", ")}. Unlimited users and subcontractors. No contracts, no quote calls.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/pricing",
});

/** On every plan. Short on purpose; /features has the detail. */
const included = [
  "Paid jobs, with your markup on them",
  "The payment split between you and your sub",
  "Services homeowners can request, at your price",
  "Maintenance reminders with “Yes, handle it for me”",
  "A homeowner portal with your name, logo and colors",
  "Callbacks sent straight to the sub, with a deadline",
  "Reminders to the sub, and a heads-up to you",
  "Urgent requests handled after hours",
  "Job links for subs, with no app and no login",
  "Photos on every finished job",
  "Subs’ insurance and license dates tracked",
  "A home binder with appliances and warranties",
  "QR stickers for each home",
  "A summary email every morning",
  "Unlimited team members and subs",
  "Import homes from a spreadsheet, and export everything any time",
];

export default function PricingPage() {
  const pageGraph = graph([
    webPageSchema({ name: title, description, path: "/pricing" }),
    breadcrumbSchema([{ name: "Pricing", path: "/pricing" }]),
    faqPageSchema(pricingFaqs),
  ]);

  const h2 =
    "text-balance text-[34px] font-semibold leading-[1.05] text-ink sm:text-[46px]";

  return (
    <>
      <JsonLd data={pageGraph} />

      {/* 1. The prices, first thing on the page. */}
      <section className="overflow-hidden bg-ink text-paper">
        <Container size="7xl" className="pb-16 pt-14 sm:pb-24 sm:pt-20">
          <p className="text-base font-medium text-brass">Pricing</p>
          <h1 className="mt-3 max-w-3xl text-balance text-[42px] font-semibold leading-[1] sm:text-[64px]">
            One flat price for your size
          </h1>
          <p className="mt-5 max-w-[560px] text-pretty text-lg leading-normal text-mist sm:text-xl">
            Pick the plan that fits the number of finished homes you’re covering
            now. Unlimited team and subs on every plan.
          </p>
          <h2 className="sr-only">Plans</h2>
          <ul className="mt-10 flex flex-col sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {pricing.plans.map((plan) => (
              <li
                key={plan.key}
                className="border-t border-line py-[18px] sm:border-[#5c6b86] sm:pb-0 sm:pt-6"
              >
                <div className="flex items-baseline justify-between sm:block">
                  <h3 className="font-sans text-lg font-medium text-[#d5dbe6] sm:text-[19px]">
                    {plan.name}
                  </h3>
                  <p className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] sm:mt-[18px] sm:text-[72px]">
                    {money(plan.price)}
                    <span className="font-sans text-base font-normal tracking-normal text-mist sm:mt-2 sm:block sm:text-[17px]">
                      {" "}
                      a month
                    </span>
                  </p>
                </div>
                <p className="mt-1 text-base text-mist sm:mt-4">{plan.blurb}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[760px] text-base leading-normal text-mist">
            More than {pricing.customAbove} homes?{" "}
            <Link
              href={demoCta.href}
              className="font-medium text-paper underline decoration-brass decoration-2 underline-offset-4"
            >
              Book a demo
            </Link>{" "}
            and we’ll set up a plan with you. Archived homes are free and don’t
            count.
          </p>
          <CtaPair className="mt-9" />
          <p className="mt-2 max-w-[620px] text-base leading-normal text-mist">
            Cancel anytime before then and you pay nothing. Month to month, no
            contracts.
          </p>
        </Container>
      </section>

      {/* 2. What homeowners' payments cost. */}
      <section className="bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className={h2}>No platform fee on your jobs</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-[640px] text-pretty text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-relaxed">
              When a homeowner pays for a job, the only cost is processing. You
              set your own markup, and we don’t take a piece of it.
            </p>
            <dl className="mt-8 grid max-w-[640px] grid-cols-2 gap-8">
              <div className="border-t-2 border-ink pt-5">
                <dt className="text-lg text-slate-600">Paid by bank</dt>
                <dd className="mt-2 font-display text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[52px]">
                  {pricing.processing.bankPercent}%
                </dd>
              </div>
              <div className="border-t-2 border-ink pt-5">
                <dt className="text-lg text-slate-600">Paid by card</dt>
                <dd className="mt-2 font-display text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[52px]">
                  {pricing.processing.cardPercent}%
                  <span className="text-2xl sm:text-3xl">
                    {" "}
                    + {pricing.processing.cardFixedCents}¢
                  </span>
                </dd>
              </div>
            </dl>
            <p className="mt-6 max-w-[640px] text-base leading-normal text-slate-600">
              Those are Afterkey’s all-in rates and include every Stripe
              processing and payout fee.
            </p>
          </div>
        </Container>
      </section>

      {/* 3. Everything in every plan */}
      <section id="included" className="scroll-mt-20 bg-drywall">
        <Container size="7xl" className="py-16 sm:py-24">
          <h2 className={`${h2} max-w-[640px]`}>Every plan has everything</h2>
          <p className="mt-4 max-w-[560px] text-lg leading-normal text-slate-600">
            The plans differ only by how many homes they cover.
          </p>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {included.map((item) => (
              <li
                key={item}
                className="flex gap-3.5 border-t border-rule py-4 text-lg leading-snug text-ink"
              >
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Add-ons */}
      <section className="bg-paper">
        <Container size="7xl" className="py-16 sm:py-24">
          <h2 className={h2}>Two optional add-ons</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="border-t-2 border-ink pt-6">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                Texting
              </h3>
              <p className="mt-2 text-lg text-slate-600">
                <span className="font-semibold text-ink">
                  ${pricing.sms.price} a month
                </span>
                {smsStatus === "live" ? "" : " (coming soon)"}
              </p>
              <p className="mt-4 text-lg leading-normal text-slate-600">
                Your own business number for texting homeowners and subs, with
                calls forwarded to you. It includes{" "}
                {pricing.sms.includedSegments.toLocaleString("en-US")} text
                segments. After that it’s ${pricing.sms.overagePer1000} per
                1,000, with a limit you set.
              </p>
              <p className="mt-4 text-base leading-normal text-slate-600">
                Texts send under {brand.legalName}’s carrier registration. Email
                is free, always.
              </p>
            </div>
            <div className="border-t-2 border-ink pt-6">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                AI plans
              </h3>
              <p className="mt-2 text-lg text-slate-600">
                <span className="font-semibold text-ink">
                  From ${starterAi.price} a month
                </span>
              </p>
              <p className="mt-4 text-lg leading-normal text-slate-600">
                AI reads a home’s manuals and drafts its maintenance schedule
                for you to check, with a source on every line. Reading a manual
                usually takes {pricing.ai.manualCredits} credits.
              </p>
              <dl className="mt-5">
                {pricing.ai.plans.map((p) => (
                  <div
                    key={p.name}
                    className="flex justify-between border-t border-rule py-3 text-lg"
                  >
                    <dt className="text-ink">
                      {p.name}, ${p.price} a month
                    </dt>
                    <dd className="text-slate-600">
                      {p.credits.toLocaleString("en-US")} credits
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-base leading-normal text-slate-600">
                Every builder gets {pricing.ai.freeCredits} free credits a month
                without a plan. Past a plan, it’s ${pricing.ai.overagePer100}{" "}
                per 100 credits, up to a monthly cap you set (${pricing.ai.defaultCap}{" "}
                to start).
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. The commitments (anchor: /pricing#commitments) */}
      <section id="commitments" className="scroll-mt-20 bg-drywall">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className={h2}>Seven things we put in writing</h2>
          </div>
          <div className="lg:col-span-7">
            <FaqList
              faqs={commitments.map((c) => ({ q: c.title, a: c.description }))}
            />
          </div>
        </Container>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="scroll-mt-20 bg-paper">
        <Container
          size="7xl"
          className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <h2 className={h2}>Pricing questions</h2>
            <p className="mt-5 text-base">
              <Link
                href="/faq"
                className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:decoration-ink"
              >
                All questions
              </Link>
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={pricingFaqs} />
          </div>
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
