"use client";

import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { REPLAY_CONSENT_KEY } from "@/lib/consent";
import { useScrolled } from "@/lib/useScrolled";

/**
 * Asks once before PostHog records a visit (session replay is off until
 * the visitor allows it - see instrumentation-client.ts). Pageview counts
 * don't need this; only the recording does. Renders nothing when PostHog
 * isn't configured or the visitor already chose.
 *
 * Phones: waits for the first scroll so it never covers the headline and its
 * buttons, then sits flat along the bottom. While it's up, <html
 * data-consent="open"> hides the other things pinned down there (the
 * "Questions?" bubble and StickyCta).
 */
export function ReplayConsent() {
  const scrolled = useScrolled();
  const [ask, setAsk] = useState(false);
  // Once it's up it stays up, even if they scroll back to the top.
  const [seen, setSeen] = useState(false);
  if (ask && scrolled && !seen) setSeen(true);

  useEffect(() => {
    if (!ask || !seen) return;
    document.documentElement.dataset.consent = "open";
    return () => {
      delete document.documentElement.dataset.consent;
    };
  }, [ask, seen]);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(REPLAY_CONSENT_KEY);
    } catch {
      return;
    }
    // Deferred so the first paint isn't blocked by the bar.
    const t = setTimeout(() => setAsk(!stored), 1200);
    return () => clearTimeout(t);
  }, []);

  function choose(granted: boolean) {
    try {
      localStorage.setItem(REPLAY_CONSENT_KEY, granted ? "granted" : "declined");
    } catch {
      // Not stored; we'll ask again next visit.
    }
    if (granted) posthog.startSessionRecording();
    setAsk(false);
  }

  if (!ask) return null;

  return (
    <div
      role="dialog"
      aria-label="Recording your visit"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-paper px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 shadow-lg sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm sm:rounded-[10px] sm:border sm:p-4 ${seen ? "" : "max-sm:hidden"}`}
    >
      <p className="text-sm leading-relaxed text-slate-700">
        Can we record this visit to see where the site is confusing? It&rsquo;s anonymous, and
        anything you type stays hidden.{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-ink">
          Privacy
        </a>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:flex">
        <button
          type="button"
          onClick={() => choose(true)}
          className="min-h-11 rounded-[6px] bg-ink px-3.5 py-2 text-sm font-semibold text-paper hover:opacity-90"
        >
          Allow
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="min-h-11 rounded-[6px] border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          No thanks
        </button>
      </div>
    </div>
  );
}
