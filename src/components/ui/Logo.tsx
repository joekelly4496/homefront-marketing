import Link from "next/link";
import { brand } from "@/lib/content";
import {
  KEY_PATH,
  LOCKUP_MARK_TRANSFORM,
  LOCKUP_VIEWBOX,
  LOCKUP_WORD_TRANSFORM,
  WORDMARK_PATH,
} from "./logo-geometry";

/** The house-key mark, in its native 199×90 box. */
export function AfterkeyMarkShapes({
  className = "fill-brass",
}: {
  className?: string;
}) {
  return <path d={KEY_PATH} fillRule="evenodd" className={className} />;
}

/**
 * The full lockup: house-key mark + lowercase "afterkey" wordmark (outlined
 * Bricolage Grotesque, so it renders identically everywhere). The wordmark
 * takes currentColor so it follows the text color it sits in.
 */
export function AfterkeyLockup({
  className = "",
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <svg
      viewBox={LOCKUP_VIEWBOX}
      className={className}
      role="img"
      aria-label={brand.name}
    >
      <g transform={LOCKUP_MARK_TRANSFORM}>
        <AfterkeyMarkShapes className={markClassName} />
      </g>
      <path transform={LOCKUP_WORD_TRANSFORM} d={WORDMARK_PATH} fill="currentColor" />
    </svg>
  );
}

export function Logo({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const text = tone === "light" ? "text-paper" : "text-ink";
  return (
    <Link
      href="/"
      aria-label={`${brand.name} home`}
      className={`inline-flex items-center ${text} ${className}`.trim()}
    >
      <AfterkeyLockup
        className="h-7 w-auto"
        markClassName={tone === "light" ? "fill-brass" : "fill-brass-dark"}
      />
    </Link>
  );
}
