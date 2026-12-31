import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { brand, founderPhoto } from "@/lib/content";

/**
 * Who built it, right under the headline, with a real jobsite photo. Renders nothing
 * until `founderPhoto` is set in content.ts.
 */
export function FounderBand() {
  if (!founderPhoto) return null;
  return (
    <section className="bg-panel text-paper">
      <Container
        size="7xl"
        className="grid gap-8 py-12 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16"
      >
        <Image
          src={founderPhoto.src}
          width={founderPhoto.width}
          height={founderPhoto.height}
          alt={founderPhoto.alt}
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          quality={90}
          className="h-auto w-full rounded-[10px]"
        />
        <div>
          <p className="max-w-[520px] text-balance font-display text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[48px]">
            {brand.founder}
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block text-base font-semibold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
          >
            Why we built it
          </Link>
        </div>
      </Container>
    </section>
  );
}
