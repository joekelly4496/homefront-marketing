import { Button } from "@/components/ui/Button";
import { demoCta, primaryCta, signupHref, trial } from "@/lib/content";

/** The two choices every page ends on: start the trial, or book a demo. */
export function CtaPair({
  on = "dark",
  className = "",
  note = true,
}: {
  on?: "dark" | "light";
  className?: string;
  /** The card line under the main button. Off where the full terms sit beside it. */
  note?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-y-4 ${className}`.trim()}>
      <Button href={signupHref} size="lg">
        {primaryCta}
      </Button>
      <Button
        href={demoCta.href}
        size="lg"
        variant={on === "dark" ? "outline" : "secondary"}
        className="order-2"
      >
        {demoCta.label}
      </Button>
      {note && (
        <p
          className={`order-1 text-base sm:order-3 sm:w-full ${on === "dark" ? "text-mist" : "text-slate-600"}`}
        >
          {trial.cardNote}
        </p>
      )}
    </div>
  );
}
