import { ScreenCard, screens } from "@/components/site/Screens";

/** One request as the homeowner sees it, from asking to assigned. A real screen. */
export function RequestFlow({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <ScreenCard shot={screens.request} />
    </div>
  );
}
