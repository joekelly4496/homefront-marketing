import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { brand, founderPhoto } from "@/lib/content";

/**
 * Who built it, right under the headline, with his photo. Renders nothing
 * until `founderPhoto` is set in content.ts.
 */
export function FounderBand() {
  if (!founderPhoto) return null;
  return (
    <section className="bg-panel text-paper">
      <Container
        size="7xl"
        className="flex flex-col gap-7 py-12 sm:flex-row sm:items-center sm:gap-10 sm:py-16"
      >
        <Image
          src={founderPhoto.src}
          width={founderPhoto.width}
          height={founderPhoto.height}
          alt={founderPhoto.alt}
          sizes="180px"
          quality={90}
          className="h-[140px] w-[140px] shrink-0 rounded-[10px] object-cover sm:h-[180px] sm:w-[180px]"
        />
        <div>
          <p className="max-w-[640px] text-balance font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[38px]">
            {brand.founder}
          </p>
          <Link
            href="/about"
            className="mt-4 inline-block text-base font-semibold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
          >
            Why we built it
          </Link>
        </div>
      </Container>
    </section>
  );
}
