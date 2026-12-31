import { Button } from "@/components/ui/Button";
import { demoCta, primaryCta, signupHref } from "@/lib/content";

/** The two choices every page ends on: start the trial, or book a demo. */
export function CtaPair({
  on = "dark",
  className = "",
}: {
  on?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`.trim()}>
      <Button href={signupHref} size="lg">
        {primaryCta}
      </Button>
      <Button
        href={demoCta.href}
        size="lg"
        variant={on === "dark" ? "outline" : "secondary"}
      >
        {demoCta.label}
      </Button>
    </div>
  );
}
