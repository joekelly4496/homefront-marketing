import Image from "next/image";

/**
 * Real screens from the app, photographed in the made-up demo company
 * (Harbor Ridge Homes). Never draw an app screen by hand: take a new
 * photograph instead.
 */
export const screens = {
  request: {
    src: "/screens/homeowner-request.webp",
    width: 1170,
    height: 1318,
    alt: "The homeowner’s portal under the name Harbor Ridge Homes: a request for two outdoor outlets, assigned to Bright Line Electric.",
  },
  subJob: {
    src: "/screens/sub-job-link.webp",
    width: 1070,
    height: 1369,
    alt: "The sub’s job page: the address, the homeowner’s name and phone number, and what needs doing.",
  },
  price: {
    src: "/screens/homeowner-price.webp",
    width: 1070,
    height: 822,
    alt: "The homeowner’s price before any work happens: $473.93 by bank or $485.29 by card.",
  },
  paid: {
    src: "/screens/job-paid.webp",
    width: 1070,
    height: 646,
    alt: "The builder’s view of a paid job: the homeowner pays $473.93, the sub gets $360, and the builder keeps about $108.",
  },
  services: {
    src: "/screens/homeowner-services.webp",
    width: 1170,
    height: 2532,
    alt: "The services Harbor Ridge Homes offers this homeowner, each with a price and a button to request it.",
  },
  maintenance: {
    src: "/screens/homeowner-maintenance.webp",
    width: 1170,
    height: 2310,
    alt: "An HVAC tune-up is due, with a button that says Yes, handle it for me.",
  },
  callback: {
    src: "/screens/homeowner-callback.webp",
    width: 1170,
    height: 2532,
    alt: "A leak under the sink went to the plumber, and the homeowner can see he is on site.",
  },
  gutter: {
    src: "/screens/gutter-cleaning.webp",
    width: 1075,
    height: 473,
    alt: "Gutter cleaning, $225, with a button to request the service.",
  },
  attention: {
    src: "/screens/requests-attention.webp",
    width: 1360,
    height: 675,
    alt: "The builder’s list of requests that need him: two jobs where the sub is overdue.",
  },
  binderItem: {
    src: "/screens/binder-item.webp",
    width: 712,
    height: 445,
    alt: "A sump pump in the home’s binder, with its model and serial number, install date and warranty.",
  },
} as const;

export type ScreenName = keyof typeof screens;

type Shot = { src: string; width: number; height: number; alt: string };

/** A piece of a real screen, as a card. */
export function ScreenCard({
  shot,
  sizes = "440px",
  className = "",
  priority = false,
}: {
  shot: Shot;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={shot.src}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      sizes={sizes}
      quality={90}
      priority={priority}
      className={`block h-auto w-full rounded-[8px] shadow-[0_1px_2px_rgba(12,19,31,.10),0_10px_24px_-12px_rgba(12,19,31,.28)] ${className}`.trim()}
    />
  );
}

/** A full real screen inside a plain phone. `cut` crops it at that height. */
export function PhoneScreen({
  shot,
  width = 320,
  cut,
  className = "",
}: {
  shot: Shot;
  width?: number;
  cut?: number;
  className?: string;
}) {
  const r = Math.round(width * 0.125);
  const pad = Math.round(width * 0.028);
  return (
    <div
      className={`max-w-full shrink-0 overflow-hidden bg-[#05090f] shadow-[0_0_0_1px_#3a4760,0_30px_60px_-20px_rgba(5,9,15,.45)] ${className}`.trim()}
      style={
        cut
          ? {
              width,
              height: cut,
              padding: `${pad}px ${pad}px 0`,
              borderRadius: `${r}px ${r}px 0 0`,
            }
          : { width, padding: pad, borderRadius: r }
      }
    >
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={`${width}px`}
        quality={90}
        className="block h-auto w-full"
        style={{
          borderRadius: cut ? `${r - pad}px ${r - pad}px 0 0` : r - pad,
        }}
      />
    </div>
  );
}
