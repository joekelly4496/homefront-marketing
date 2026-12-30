"use client";

import { useSyncExternalStore } from "react";

const PAST = 80;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}
/** True past the first screenful's top, or when the page is too short to scroll. */
function snapshot() {
  return window.scrollY > PAST || document.documentElement.scrollHeight <= window.innerHeight + PAST;
}

/**
 * Has the visitor started reading? Phones keep the "Questions?" bubble and the
 * recording question off the headline and its buttons until then.
 */
export function useScrolled(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
