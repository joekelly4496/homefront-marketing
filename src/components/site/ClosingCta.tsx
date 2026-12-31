import { Container } from "@/components/ui/Container";
import { CtaPair } from "@/components/site/CtaPair";
import { StreetArt } from "@/components/site/HouseArt";
import { trial } from "@/lib/content";

/** The dark band that ends a page: one line, the trial, two buttons, the street. */
export function ClosingCta({
  title = "Free for 30 days",
  children,
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden bg-ink text-paper">
      <Container size="7xl" className="pb-6 pt-[72px] sm:pb-10 sm:pt-28">
        <div className="max-w-[760px]">
          <h2 className="text-balance text-[38px] font-semibold leading-[1.02] text-brass sm:text-[56px]">
            {title}
          </h2>
          {children && (
            <p className="mt-[18px] max-w-[620px] text-lg leading-normal text-paper sm:text-xl">
              {children}
            </p>
          )}
          <p className="mt-[18px] max-w-[620px] text-lg leading-normal text-[#d5dbe6] sm:text-xl">
            {trial.body}
          </p>
          <CtaPair className="mt-7" note={false} />
          <p className="mt-5 max-w-[620px] text-[15px] leading-normal text-mist">
            {trial.fine}
          </p>
        </div>
      </Container>
      <StreetArt className="mt-6" />
    </section>
  );
}
