import { ScreenCard, screens } from "@/components/site/Screens";

/** One appliance in a home's binder. A real screen. */
export function BinderMockup({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <ScreenCard shot={screens.binderItem} />
    </div>
  );
}
