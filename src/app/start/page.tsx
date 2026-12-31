import { buttonVariants } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AdVideo } from "@/components/AdVideo";
import { TrackedCta } from "@/components/TrackedCta";
import { StickyCta } from "@/components/StickyCta";
import { PaidJobSteps } from "@/components/site/PaidJobSteps";
import { HouseArt } from "@/components/site/HouseArt";
import { LandingFooter } from "@/components/LandingFooter";
import { pageMetadata } from "@/lib/seo";
import {
  adLanding,
  trial,
  pricing,
  primaryCta,
  demoCta,
  signupHref,
  thesis,
} from "@/lib/content";

/**
 * The ad landing page. Paid traffic only: noindex (it would compete with the
 * homepage for the same query), absent from the sitemap, and no site
 * navigation. Promise, video, one decision.
 */
export const metadata = pageMetadata({
  title: "Turn your subs into your own home service business",
  description:
    `Homeowners book the work through you, your subs do it, and you earn on every paid job. From $${pricing.startingPrice}/month for up to ${pricing.plans[0].homes} active homes.`,
  path: adLanding.path,
  noIndex: true,
});

const videoTitle = "Watch one callback, start to finish";

type Cta = { href: string; label: string; cta: string };

/** The two choices. Shown under the promise (so nobody has to scroll to act)
 * and again at the end. */
function Decision({ primary, secondary }: { primary: Cta; secondary: Cta }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <TrackedCta
        href={primary.href}
        cta={primary.cta}
        className={buttonVariants({ size: "lg" })}
      >
        {primary.label}
      </TrackedCta>
      <TrackedCta
        href={secondary.href}
        cta={secondary.cta}
        className={buttonVariants({ size: "lg", variant: "outline" })}
      >
        {secondary.label}
      </TrackedCta>
    </div>
  );
}

type Props = { searchParams: Promise<{ offer?: string | string[] }> };

export default async function AdLandingPage({ searchParams }: Props) {
  // Paid ads: the demo (through the three questions) is the main button and
  // the trial is the second one. The Instagram bio's trial link
  // (/trial -> ?offer=trial) flips them.
  const trialFirst = (await searchParams).offer === "trial";
  const book: Cta = {
    href: demoCta.href,
    label: demoCta.label,
    cta: "book_call",
  };
  const signup: Cta = {
    href: signupHref,
    label: primaryCta,
    cta: "signup",
  };
  const primary = trialFirst ? signup : book;
  const secondary = trialFirst ? book : signup;

  return (
    <>
      {/* The promise */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <HouseArt
          priority
          className="absolute bottom-0 left-[60%] hidden w-[max(600px,50vw)] lg:block"
        />
        <Container
          size="7xl"
          className="relative pb-14 pt-10 sm:pb-20 sm:pt-16 lg:min-h-[600px]"
        >
          <div className="max-w-[690px] lg:max-w-[56%]">
            <p className="text-base font-medium text-brass">
              Built by a Long Island home builder, for builders and remodelers
            </p>
            <h1 className="mt-3.5 text-balance text-[clamp(2.65rem,12vw,4rem)] font-semibold leading-[.98] lg:text-[clamp(3.2rem,5.2vw,4.75rem)]">
              {thesis.headline}
            </h1>
            <p className="mt-5 max-w-[500px] text-pretty text-lg leading-normal text-mist sm:text-xl">
              {thesis.subhead}
            </p>
            <div id="lp-top-cta" className="mt-7">
              <Decision primary={primary} secondary={secondary} />
            </div>
            <p className="mt-[18px] max-w-[500px] text-base text-mist">
              {trialFirst
                ? `${trial.cardNote} Cancel anytime before then.`
                : "The free trial needs a card, and nothing is charged until day 31."}
            </p>
          </div>
        </Container>
        <div className="h-0.5 bg-[#8593ac]" />
      </section>

      {/* One paid job, in real screens */}
      <section className="bg-paper">
        <Container size="7xl" className="py-16 sm:py-28">
          <h2 className="text-balance text-[38px] font-semibold leading-[1.02] text-ink sm:text-[56px]">
            One paid job, start to finish
          </h2>
          <p className="mt-[18px] max-w-[620px] text-lg leading-normal text-slate-600 sm:text-xl">
            Say a homeowner wants two outlets on the patio, a year after
            closing.
          </p>
          <PaidJobSteps className="mt-10 sm:mt-14" />
          <p className="mt-9 text-[15px] text-slate-600 sm:text-base">
            Real screens from the app, using our made-up demo company, Harbor
            Ridge Homes.
          </p>
        </Container>
      </section>

      {/* Callbacks, with the video that shows one */}
      <section className="bg-ink text-paper">
        <Container size="7xl" className="py-16 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-balance text-[38px] font-semibold leading-[1.02] sm:text-[52px]">
                Callbacks are covered too
              </h2>
              <p className="mt-[18px] max-w-[460px] text-lg leading-normal text-mist sm:text-xl">
                A leak under the sink goes straight to your plumber, with
                photos and a deadline. Warranty repairs stay free for the
                homeowner.
              </p>
            </div>
            <div className="lg:col-span-7">
              <AdVideo
                url={adLanding.videoUrl}
                poster={adLanding.videoPoster}
                title={videoTitle}
                duration={adLanding.videoDuration}
                fallback={null}
              />
            </div>
          </div>

          {/* The decision */}
          <div className="mt-16 border-t border-line pt-12 sm:mt-24 sm:pt-16">
            <h2 className="text-[38px] font-semibold leading-[1.02] text-brass sm:text-[56px]">
              {trial.headline}
            </h2>
            <p className="mt-[18px] max-w-[620px] text-lg leading-normal text-[#d5dbe6] sm:text-xl">
              {trial.body}
            </p>
            <div className="mt-7">
              <Decision primary={primary} secondary={secondary} />
            </div>
            <p className="mt-5 max-w-[620px] text-[15px] leading-normal text-mist">
              From ${pricing.startingPrice} a month for up to{" "}
              {pricing.plans[0].homes} active homes. {trial.fine}
            </p>
          </div>
        </Container>
      </section>

      <LandingFooter />
      {/* Room under the footer for the phone-only pinned button */}
      <div className="h-24 bg-ink sm:hidden" aria-hidden />
      <StickyCta watchId="lp-top-cta" href={primary.href} cta={primary.cta} label={primary.label} />
    </>
  );
}
