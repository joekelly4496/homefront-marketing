import { jobSteps } from "@/lib/content";
import { ScreenCard } from "@/components/site/Screens";

/** One paid job in four real screens: two by two on a computer, one column on a phone. */
export function PaidJobSteps({
  className = "",
  on = "light",
  headingLevel: Heading = "h3",
}: {
  className?: string;
  on?: "light" | "dark";
  headingLevel?: "h2" | "h3";
}) {
  const dark = on === "dark";
  return (
    <ol
      className={`grid gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 ${className}`.trim()}
    >
      {jobSteps.map((step, i) => (
        <li key={step.title} className="flex flex-col gap-5">
          <div
            className={`order-2 flex justify-center overflow-hidden rounded-[10px] px-[18px] py-5 md:order-1 md:items-center ${
              i < 2 ? "md:h-[604px]" : "md:h-[372px]"
            } ${dark ? "bg-panel" : "bg-drywall"} ${
              i === 1 ? "max-md:max-h-[286px] max-md:pb-0" : ""
            }`}
          >
            <div className="w-full max-w-[440px]">
              <ScreenCard shot={step.image} />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="flex items-baseline gap-3.5">
              <span
                aria-hidden="true"
                className={`font-display text-2xl font-semibold sm:text-[28px] ${
                  dark ? "text-brass" : "text-brass-dark"
                }`}
              >
                {i + 1}
              </span>
              <Heading
                className={`font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-[28px] ${
                  dark ? "text-paper" : "text-ink"
                }`}
              >
                {step.title}
              </Heading>
            </div>
            <p
              className={`mt-2 text-[17px] leading-[1.45] sm:text-lg ${
                dark ? "text-mist" : "text-slate-600"
              }`}
            >
              {step.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
