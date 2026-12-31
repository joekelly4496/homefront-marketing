import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CtaPair } from "@/components/site/CtaPair";
import { HouseArt } from "@/components/site/HouseArt";
import { DemoVideo } from "@/components/site/DemoVideo";
import { PaidJobSteps } from "@/components/site/PaidJobSteps";
import { FounderBand } from "@/components/site/FounderBand";
import { EarningsExample } from "@/components/site/EarningsExample";
import { PhoneScreen, ScreenCard, screens } from "@/components/site/Screens";
import { homeDescription, homeTitle } from "@/lib/home-seo";
import { pageMetadata } from "@/lib/seo";
import { graph, faqPageSchema, webPageSchema } from "@/lib/schema";
import {
  coreFaqs,
  demoCta,
  pricing,
  processingShort,
  thesis,
} from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  absoluteTitle: true,
});

/** The questions a builder asks first. Also what answer engines read here. */
const homeFaqs = [
  "What is Afterkey?",
  "How does a builder make money with Afterkey?",
  "Who decides whether a request is warranty or billable?",
  "Do subcontractors have to pay for Afterkey?",
  "How much does Afterkey cost?",
].flatMap((q) => coreFaqs.filter((f) => f.q === q));

const h2 =
  "text-balance text-[38px] font-semibold leading-[1.02] sm:text-[56px]";
const lede = "mt-[18px] text-pretty text-lg leading-normal sm:text-xl";

export default function HomePage() {
  const pageGraph = graph([
    webPageSchema({ name: homeTitle, description: homeDescription, path: "/" }),
    faqPageSchema(homeFaqs),
  ]);

  return (
    <>
      <JsonLd data={pageGraph} />

      {/* 1. Headline, two buttons, the house. */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="relative mx-auto max-w-[1440px] lg:min-h-[max(660px,min(53vw,768px))]">
          <Container size="7xl" className="relative z-10 pt-12 sm:pt-16 lg:pb-16 lg:pt-[84px]">
            <div className="max-w-[690px] lg:max-w-[47vw] xl:max-w-[690px]">
              <p className="text-base font-medium text-brass sm:text-[17px]">
                Built by a Long Island home builder, for builders and remodelers
              </p>
              <h1 className="mt-3.5 text-balance text-[clamp(2.65rem,12vw,4.25rem)] font-semibold leading-[.98] text-paper sm:mt-[18px] lg:text-[clamp(3.4rem,5.55vw,5rem)] lg:leading-[.96]">
                {thesis.headline}
              </h1>
              <p className="mt-5 max-w-[500px] text-pretty text-lg leading-normal text-mist sm:mt-[26px] sm:text-xl">
                {thesis.subhead}
              </p>
              <CtaPair className="mt-7 sm:mt-8" />
              <p className="mt-2 text-base text-mist">
                From ${pricing.startingPrice} a month after that. No contracts.
              </p>
            </div>
          </Container>

          {/* Phones and tablets: the drawing sits under the words. */}
          <div className="relative mx-auto mt-[34px] h-[424px] w-full lg:hidden">
            <HouseArt
              priority
              className="absolute bottom-0 left-1/2 w-[684px] -translate-x-[50.2%]"
            />
            <Leader className="left-[calc(50%+73px)] top-[120px] h-[142px]" />
            <GutterCard className="left-[calc(50%-107px)] top-1 w-[282px]" />
          </div>

          {/* Computers: the drawing sits behind them, to the right. */}
          <div className="absolute bottom-[30px] left-[41.5%] hidden w-[75.7%] lg:block">
            <HouseArt priority className="w-full" />
            <Leader className="bottom-[55.9%] left-[54.5%] top-[-28px]" />
            <GutterCard className="bottom-[calc(100%+28px)] left-[36.9%] w-[clamp(270px,23.6vw,340px)]" />
          </div>
        </div>
        <div className="relative h-0.5 bg-[#8593ac] lg:mb-[28px] lg:mt-[-30px]" />
      </section>

      <FounderBand />

      {/* 2. How one paid job runs, in real screens. */}
      <section id="how-it-works" className="scroll-mt-16 bg-paper">
        <Container size="7xl" className="py-[72px] sm:py-32">
          <h2 className={`${h2} max-w-[640px] text-ink`}>
            One paid job, start to finish
          </h2>
          <p className={`${lede} max-w-[620px] text-slate-600`}>
            Say a homeowner wants two outlets on the patio, a year after
            closing.
          </p>
          <DemoVideo className="mt-9 sm:mt-12" />
          <PaidJobSteps className="mt-14 sm:mt-20" />
          <p className="mt-9 text-[15px] text-slate-600 sm:mt-12 sm:text-base">
            Real screens from the app, using our made-up demo company, Harbor
            Ridge Homes.
          </p>
          <p className="mt-6 text-lg">
            <Link
              href="/how-it-works"
              className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4"
            >
              See how the rest of it works
            </Link>
          </p>
        </Container>
      </section>

      {/* 3. What it could add up to. Always labeled as an example. */}
      <EarningsExample />

      {/* 4. What the homeowner sees. */}
      <section className="overflow-hidden bg-drywall">
        <Container
          size="7xl"
          className="flex flex-col gap-12 pt-[72px] sm:pt-28 lg:flex-row lg:items-end lg:gap-20"
        >
          <div className="order-2 flex justify-center lg:order-1 lg:flex-1">
            <PhoneScreen
              shot={screens.services}
              width={296}
              cut={600}
              className="mr-6 hidden sm:block"
            />
            <PhoneScreen
              shot={screens.maintenance}
              width={300}
              cut={540}
              className="self-end max-sm:!h-[470px]"
            />
          </div>
          <div className="order-1 lg:order-2 lg:flex-1 lg:self-center lg:pb-24">
            <h2 className={`${h2} max-w-[520px] text-ink`}>
              Your company’s name, at every home you’ve built
            </h2>
            <p className={`${lede} max-w-[460px] text-slate-600`}>
              Your logo and your colors. When something at the house is due,
              one button hands it to you.
            </p>
            <ul className="mt-7 max-w-[460px]">
              {[
                "A reminder before the tune-up is due",
                "A price before any work starts",
                "The same place to ask about the basement or the addition",
              ].map((line) => (
                <li
                  key={line}
                  className="border-t border-rule py-4 text-lg font-medium leading-snug text-ink sm:text-xl"
                >
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-[15px] text-slate-600">
              Receipts carry a small “Powered by Afterkey” line.
            </p>
          </div>
        </Container>
      </section>

      {/* 5. Callbacks: one part of it. */}
      <section className="overflow-hidden bg-paper">
        <Container
          size="7xl"
          className="flex flex-col items-center gap-12 pt-[72px] sm:pt-28 lg:flex-row lg:gap-20"
        >
          <div className="w-full lg:flex-1 lg:pb-24">
            <h2 className={`${h2} max-w-[480px] text-ink`}>
              Callbacks are covered too
            </h2>
            <p className={`${lede} max-w-[460px] text-slate-600`}>
              A leak under the sink goes straight to your plumber, with photos
              and a deadline. If he goes quiet, he gets reminded, and then you
              hear about it.
            </p>
            <p className="mt-3.5 max-w-[460px] text-lg leading-normal text-ink sm:text-xl">
              Warranty repairs stay free for the homeowner.
            </p>
            <p className="mt-6 text-base">
              <Link
                href="/use-cases/warranty-service-requests"
                className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:decoration-ink"
              >
                How callbacks work
              </Link>
            </p>
          </div>
          <div className="flex justify-center self-end lg:flex-1">
            <PhoneScreen
              shot={screens.callback}
              width={340}
              cut={600}
              className="max-sm:!h-[440px] max-sm:!w-[300px]"
            />
          </div>
        </Container>
      </section>

      {/* 6. Short answers. */}
      <section className="bg-drywall">
        <Container size="7xl" className="py-[72px] sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className={`${h2} text-ink sm:!text-[44px]`}>
                What builders ask first
              </h2>
              <p className="mt-5 text-base">
                <Link
                  href="/faq"
                  className="font-semibold text-ink underline decoration-brass decoration-2 underline-offset-4 hover:decoration-ink"
                >
                  All questions
                </Link>
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqList faqs={homeFaqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Price, then the trial. */}
      <section id="price" className="scroll-mt-16 bg-ink text-paper">
        <Container size="7xl" className="pt-[72px] sm:pt-32">
          <h2 className={`${h2} max-w-[640px]`}>One flat price for your size</h2>
          <p className={`${lede} max-w-[520px] text-mist`}>
            Unlimited team and subs on every plan. Month to month, no
            contracts.
          </p>
          <ul className="mt-9 flex flex-col sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {pricing.plans.map((plan) => (
              <li
                key={plan.key}
                className="flex items-baseline justify-between border-t border-line py-[18px] sm:block sm:border-[#5c6b86] sm:pb-0 sm:pt-6"
              >
                <span className="text-lg font-medium text-[#d5dbe6] sm:block sm:text-[19px]">
                  {plan.name}
                </span>
                <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] sm:mt-[18px] sm:block sm:text-[72px]">
                  ${plan.price}
                  <span className="font-sans text-base font-normal tracking-normal text-mist sm:mt-2 sm:block sm:text-[17px]">
                    {" "}
                    a month
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[760px] text-base leading-normal text-mist sm:mt-8">
            Homes means the finished homes you’re covering now. More than{" "}
            {pricing.customAbove}?{" "}
            <Link
              href={demoCta.href}
              className="font-medium text-paper underline decoration-brass decoration-2 underline-offset-4"
            >
              Book a demo
            </Link>
            . {processingShort}
          </p>
        </Container>
      </section>
      <ClosingCta />
    </>
  );
}

/** The gold line that ties the card to the gutter it's about. */
function Leader({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute w-[1.6px] bg-brass after:absolute after:bottom-[-5px] after:left-1/2 after:h-2.5 after:w-2.5 after:-translate-x-1/2 after:rounded-full after:bg-brass ${className}`}
    />
  );
}

function GutterCard({ className }: { className: string }) {
  return (
    <div className={`absolute ${className}`}>
      <ScreenCard shot={screens.gutter} sizes="340px" priority />
    </div>
  );
}
