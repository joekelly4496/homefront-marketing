import { Container } from "@/components/ui/Container";
import { biggerJob, earningsExample as ex } from "@/lib/content";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/**
 * What the small jobs could add up to. Arithmetic on inputs the builder
 * controls, never a customer result, and always tagged "Example".
 */
export function EarningsExample() {
  const cells = [
    { n: `${ex.homes}`, t: "finished homes" },
    { n: `${ex.jobsPerHome}`, t: "paid jobs a year at each" },
    { n: money(ex.markup), t: "your markup, like on the outlets" },
  ];
  return (
    <section className="bg-ink text-paper">
      <Container
        size="7xl"
        className="flex flex-col gap-11 py-[72px] sm:py-32 lg:flex-row lg:gap-20"
      >
        <div className="lg:flex-1">
          <p className="inline-block rounded-[4px] bg-brass px-3 py-2 text-[15px] font-semibold leading-none text-ink">
            Example
          </p>
          <h2 className="mt-[22px] max-w-[460px] text-balance text-[38px] font-semibold leading-[1.02] sm:text-[56px]">
            What the small jobs add up to
          </h2>
          <p className="mt-[18px] max-w-[400px] text-lg leading-normal text-mist sm:text-xl">
            Your homes, your prices and your markup will be different. You set
            the markup on every job.
          </p>
        </div>
        <div className="lg:flex-[1.35]">
          <div className="flex gap-3 sm:gap-6">
            {cells.map((c, i) => (
              <div key={c.t} className="contents">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="text-[22px] leading-10 text-[#7384a2] sm:text-[34px] sm:leading-[68px]"
                  >
                    ×
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="font-display text-[40px] font-semibold leading-none tracking-[-0.035em] sm:text-[68px]">
                    {c.n}
                  </div>
                  <div className="mt-2.5 text-[15px] leading-[1.35] text-mist sm:text-lg">
                    {c.t}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 font-display text-[68px] font-semibold leading-[.95] tracking-[-0.045em] text-brass sm:mt-14 sm:text-[112px]">
            {money(ex.yearly)}
          </div>
          <p className="mt-2.5 text-lg text-mist sm:text-xl">
            a year in markup, after your subs are paid
          </p>
          <dl className="mt-7 text-lg sm:mt-9 sm:text-xl">
            <div className="flex justify-between gap-5 border-t border-line py-[18px] text-[#d5dbe6]">
              <dt>
                Afterkey, ${ex.planPrice} a month for 12 months
              </dt>
              <dd className="whitespace-nowrap">−{money(ex.afterkeyYearly)}</dd>
            </div>
            <div className="flex justify-between gap-5 border-t border-line py-[18px] font-semibold">
              <dt>What’s left for you</dt>
              <dd className="whitespace-nowrap">{money(ex.left)} a year</dd>
            </div>
          </dl>
          <div className="mt-12 border-l-2 border-brass pl-6 sm:mt-14 sm:pl-8">
            <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] sm:text-[32px]">
              {biggerJob.title}
            </h3>
            <p className="mt-3 max-w-[600px] text-pretty text-lg leading-normal text-mist sm:text-xl">
              {biggerJob.body}
            </p>
            <p className="mt-7 font-display text-[44px] font-semibold leading-none tracking-[-0.035em] sm:text-[64px]">
              {money(biggerJob.price)}
            </p>
            <p className="mt-3 max-w-[600px] text-pretty text-lg leading-normal text-mist sm:text-xl">
              is what one finished basement can run on Long Island, and some
              pass {money(biggerJob.high)}. That’s the full price of the job,
              before your subs and materials.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
