import { Plus } from "lucide-react";
import type { Faq } from "@/lib/content";

/**
 * Renders a FAQ list. Each question is a real heading with the answer
 * immediately below it — the structure answer engines extract from — and the
 * answer text ships in the HTML rather than being revealed by JavaScript.
 *
 * Pair with `faqPageSchema(faqs)` so the visible copy and the FAQPage JSON-LD
 * always come from the same source.
 *
 * `headingLevel` keeps the document outline valid: use h2 when the list is the
 * page's own section, h3 when it sits under a section heading.
 */
export function FaqList({
  faqs,
  headingLevel = "h3",
  defaultOpen = false,
}: {
  faqs: Faq[];
  headingLevel?: "h2" | "h3";
  defaultOpen?: boolean;
}) {
  const Heading = headingLevel;

  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-[8px] border border-slate-200 bg-white">
      {faqs.map((faq) => (
        <details key={faq.q} className="group px-5 py-5 sm:px-7 sm:py-6" open={defaultOpen}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <Heading className="font-sans text-lg font-semibold !tracking-normal text-ink sm:text-xl">
              {faq.q}
            </Heading>
            <Plus
              className="h-5 w-5 shrink-0 text-brass-dark transition-transform group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 max-w-[640px] text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
