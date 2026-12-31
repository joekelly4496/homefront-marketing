/**
 * The brand drawing: a finished house drawn in thin lines, the way a set of
 * plans shows its front, with one window lit. Vector files in /public/art, so
 * it's sharp at any size. Drawn for dark (`bg-ink`) grounds only.
 */
export function HouseArt({
  className = "",
  addition = false,
  priority = false,
}: {
  className?: string;
  /** The same house with an addition dashed in gold. */
  addition?: boolean;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a vector file; there is nothing to optimize
    <img
      src={addition ? "/art/house-addition.svg" : "/art/house.svg"}
      width={addition ? 1420 : 1160}
      height={501}
      alt=""
      loading={priority ? "eager" : "lazy"}
      className={`block h-auto max-w-none ${className}`.trim()}
    />
  );
}

/** A street of finished houses with their lights on. Closes a dark section. */
export function StreetArt({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a vector file; there is nothing to optimize
    <img
      src="/art/street.svg"
      width={1440}
      height={330}
      alt=""
      loading="lazy"
      className={`block h-[190px] w-full object-cover object-bottom sm:h-auto ${className}`.trim()}
    />
  );
}
