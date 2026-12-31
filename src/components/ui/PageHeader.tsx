import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { HouseArt } from "@/components/site/HouseArt";

/**
 * The top of every inside page: midnight, a short headline on the left, and
 * the house standing on the ground line to the right (computers only).
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  art = "house",
  children,
}: {
  eyebrow?: ReactNode;
  title: string;
  subtitle?: ReactNode;
  art?: "house" | "addition" | "none";
  /** Buttons or links under the subtitle. */
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      {art !== "none" && (
        <HouseArt
          priority
          addition={art === "addition"}
          className={`absolute bottom-0 hidden lg:block ${
            art === "addition"
              ? "left-[50%] w-[max(620px,49vw)]"
              : "left-[62%] w-[max(560px,46vw)] opacity-80"
          }`}
        />
      )}
      <Container
        size="7xl"
        className="relative flex flex-col justify-center py-14 sm:py-20 lg:min-h-[400px]"
      >
        <div className={art === "none" ? "max-w-3xl" : "max-w-3xl lg:max-w-[56%]"}>
          {eyebrow && (
            <div className="text-base font-medium text-brass">{eyebrow}</div>
          )}
          <h1 className="mt-3 text-balance text-[42px] font-semibold leading-[1] sm:text-[64px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-[600px] text-pretty text-lg leading-normal text-mist sm:text-xl">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
      <div className="h-0.5 bg-[#8593ac]" />
    </section>
  );
}
