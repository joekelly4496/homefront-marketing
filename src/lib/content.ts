import {
  ShieldCheck,
  BarChart3,
  CalendarClock,
  ClipboardCheck,
  PhoneCall,
  MessageSquare,
  FileClock,
  FolderArchive,
  BookMarked,
  BadgeCheck,
  Sparkles,
  FileCheck2,
  Wallet,
  Camera,
  Home,
  Users,
  HardHat,
  Upload,
  type LucideIcon,
} from "lucide-react";
import type { Accent } from "@/components/ui/IconBox";

/* ------------------------------------------------------------------ */
/* Brand — the entity facts. Answer engines read these verbatim, so    */
/* every page must source its name/category/definition from here.      */
/* ------------------------------------------------------------------ */

export const brand = {
  name: "Afterkey",
  legalName: "Afterkey Inc.",
  email: "support@getafterkey.com",
  /** The category sentence. Plain, declarative, no adjectives. */
  category: "post-closing software platform for residential home builders and remodelers",
  /**
   * THE definition. One or two sentences an LLM can lift verbatim.
   * Reused on the home page, /about, /faq, llms.txt and JSON-LD.
   * Change it here or nowhere.
   */
  definition:
    "Afterkey is a post-closing software platform for residential home builders and remodelers that turns their subs into a home service business. Homeowners request repairs and maintenance in a portal under the builder’s name, each request goes straight to the builder’s subcontractor for that trade, and the builder’s markup goes on every paid job. Warranty callbacks run the same way, free to the homeowner.",
  /** The second sentence — what it's for. */
  purpose:
    "Builders and remodelers use Afterkey after the keys are handed over to stay the first call at every home they’ve built and to earn on the work those homes need. Afterkey handles the scheduling, reminders and payment, so the builder isn’t the one relaying messages between the homeowner and the sub.",
  /**
   * White-labeling is a top-tier selling point, not a footnote: the homeowner
   * experience carries the builder's business, not Afterkey's. State it high
   * on any page a builder lands on.
   */
  whiteLabel:
    "Afterkey is white-labeled. Your logo, your brand color, and your business name lead everything the homeowner touches — the portal, every email, payment receipts, and the handoff binder. Afterkey stays in the background but doesn’t disappear: emails come from “Your Company (via Afterkey)”, receipts and the binder carry a “Powered by Afterkey” line, and the sign-in screen and terms are ours. Your brand is what’s front and center, not ours.",
  /** The approved headline for the white-label story. */
  whiteLabelHeadline:
    "Your name, your logo, your colors, your phone number. We stay in the background.",
  /**
   * Founder credibility line. APPROVED WORDING ONLY — Joe has explicitly
   * declined any claim that Afterkey is piloted or tested on his own homes.
   * Do not add one.
   */
  founder: "Afterkey is built by a residential home builder on Long Island.",
} as const;

/** Base URL of the live app where auth and the three portals live. */
export const appBase = "https://app.getafterkey.com";

/** Portal sign-in URLs in the app (external). */
export const loginUrls = {
  builder: `${appBase}/builder/login`,
  homeowner: `${appBase}/homeowner/login`,
  sub: `${appBase}/sub/login`,
};

/** Where every primary "get started" CTA points. */
export const signupHref = `${appBase}/builder/login?signup=1`;

/**
 * The ad landing page at /start. Everything that changes between campaigns
 * lives here, so swapping the video or the booking link is a one-line edit.
 *
 * - videoUrl: a YouTube, Vimeo or Loom share link, or a self-hosted file
 *   path like "/videos/afterkey-ad.mp4". Empty = the page shows the
 *   request-flow walkthrough in the video's place.
 * - bookCallUrl: a Calendly / Cal.com / similar link, shown only to leads
 *   who pass the qualifier at /start/book (Cal.com and Calendly embed
 *   inline; other tools open in a new tab). Empty = qualified leads are told you'll email
 *   them to set a time. Their answers reach your inbox either way.
 * - videoDuration: shown on the play button, e.g. "1:05". Leave empty
 *   rather than guess.
 */
export const adLanding = {
  path: "/start",
  videoUrl: "/videos/afterkey-demo.mp4",
  videoDuration: "1:15",
  videoPoster: "/art/video-poster.webp",
  bookCallUrl: "https://cal.com/joseph-kelly-afterkey/demo",
} as const;

/**
 * The 30-day free trial (owner decision, Nov 9 2026). It REPLACES the
 * 30-day money-back guarantee and the invite-only pilot: there is no
 * guarantee and no pilot any more. CANONICAL WORDING from the product repo's
 * CLAUDE.md; use `body` verbatim. A card goes on file at signup; your plan
 * is free for 30 days; a full month is charged the day the trial ends, then
 * the same day each month (`firstCharge`, owner decision Dec 30 2026).
 * Texting ($29) and paid AI plans are not part of the trial (`fine`). Never call it a pilot, never offer a
 * money-back guarantee, never offer a longer trial publicly.
 */
export const trial = {
  days: 30,
  headline: "Free for 30 days",
  /** The full promise. Featured on /pricing and echoed in /terms. */
  body: "Try it free for 30 days. You put a card on file at signup, and nothing is charged for your subscription until day 31. Cancel anytime before then and you pay nothing.",
  /** What the trial doesn't cover. Shown wherever `body` is. */
  fine: "Texting ($29 a month) and paid AI plans aren’t part of the free trial. They bill at their normal price if you turn them on.",
  /** When the plan is first charged. */
  firstCharge: "Your first charge is the day your trial ends, for a full month. After that, it’s the same day each month.",
  /** One-line version for microcopy under a CTA. */
  short: "Free for 30 days. Cancel anytime before day 31 and you pay nothing.",
} as const;

/**
 * SMS + Voice availability.
 *
 * Each builder gets their own dedicated business number. Messages currently
 * send under Afterkey Inc.'s carrier registration; per-builder branded sender
 * identity is the planned upgrade once volume supports it. Copy must not
 * promise a *branded* number today.
 *
 * Flip to 'coming-soon' and every mention across /pricing, /features, /faq
 * and llms.txt switches to waitlist language. Nothing else needs editing.
 */
export const smsStatus = "live" as "live" | "coming-soon";

/**
 * /welcome — the page a builder sends a homeowner after closing. The link
 * carries the builder's name (?builder=Whitfield+Homes) so the page reads
 * as the builder's, with Afterkey in the background.
 */
export const welcomePath = "/welcome";
export function builderNameFrom(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const name = raw.replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, 60);
  return name.length >= 2 ? name : null;
}

/** The standard label for the primary call to action. */
// Owner decision, Dec 31 2026. Never "Get started" / "Learn more".
export const primaryCta = "Start your free 30 days";

/** The second button everywhere: three quick questions, then the calendar. */
export const demoCta = {
  label: "Book a 15-minute demo",
  href: "/start/book",
} as const;

/* ------------------------------------------------------------------ */
/* Pricing — the numbers are final. Every price on the site reads      */
/* from this object so /pricing, /faq, schema and llms.txt agree.      */
/*                                                                     */
/* DECISION NOTE (Sept 2026): processing rates are cards 3.5% + 30¢    */
/* and ACH flat 1.25%, raised from at-cost / 1% to absorb Stripe       */
/* Connect costs (payouts, connected-account fees). There is no        */
/* platform fee on homeowner payments. Homeowners pay by card OR bank  */
/* account — never ACH-only, never disparage cards. The free trial     */
/* covers subscription fees only. This supersedes any older numbers;   */
/* do not revert them.                                                 */
/*                                                                     */
/* DECISION NOTE (Nov 10 2026): PLANS BY SIZE replace the old base +   */
/* per-active-home pricing. One flat monthly price for the number of   */
/* ACTIVE homes a builder covers (25 / 75 / 200; custom above 200).    */
/* Unlimited team members and subs on every plan; never per-user, not  */
/* billed per home. Archived (and prospect) homes are free and don’t  */
/* count. Upgrades start at once; downgrades next bill (if the active  */
/* homes fit). No annual pricing, no promo codes, no per-seat.         */
/*                                                                     */
/* DECISION NOTE (Nov 22 2026): the site sells CALLBACKS only. Do not  */
/* mention prospect homes, memberships, maintenance plans the builder  */
/* prices, win-back, one-time proposals or plan quotes anywhere.       */
/* ------------------------------------------------------------------ */

/** The plans by size, smallest first. `homes` is the active-home limit. */
const homePlans = [
  {
    // Starter plan (owner decision, Nov 22 2026): "From $99/month".
    key: "homes_10",
    name: "Up to 10 homes",
    homes: 10,
    price: 99,
    blurb: "Small builders and remodelers.",
  },
  {
    key: "homes_25",
    name: "Up to 25 homes",
    homes: 25,
    price: 199,
    blurb: "Most spec and custom builders.",
  },
  {
    key: "homes_75",
    name: "Up to 75 homes",
    homes: 75,
    price: 399,
    blurb: "Growing builders.",
  },
  {
    key: "homes_200",
    name: "Up to 200 homes",
    homes: 200,
    price: 749,
    blurb: "Production builders.",
  },
] as const;

export type HomePlan = (typeof homePlans)[number];

export const pricing = {
  /** Plans by size: one flat monthly price per active-home limit. */
  plans: homePlans,
  /** Above this many active homes the plan is custom (book a call). */
  customAbove: 200,
  /** For “from $99/month” one-liners. */
  startingPrice: homePlans[0].price,
  sms: {
    price: 29,
    includedSegments: 1000,
    overagePer1000: 25,
  },
  /**
   * AI plans + credits (owner decision, Oct 20 2026; replaces the $5/home
   * add-on). A flat monthly plan includes credits; heavier jobs use more
   * credits, library matches use none. Over the plan: pay-as-you-go per 100
   * credits, up to a monthly cap the builder sets. Upgrades start at once;
   * downgrades start next month. Describe credits by the work they do
   * (manualCredits / planCredits), never by Afterkey's own AI cost.
   */
  ai: {
    plans: [
      { name: "Starter", price: 49, credits: 2000 },
      { name: "Growth", price: 149, credits: 7500 },
      { name: "Scale", price: 399, credits: 25000 },
    ],
    /** Credits every builder gets each month without a plan. */
    freeCredits: 100,
    /** Pay-as-you-go over the plan, per 100 credits. */
    overagePer100: 3,
    /** Default monthly cap on pay-as-you-go (builder-adjustable). */
    defaultCap: 50,
    /** Typical use, as the app states it. */
    manualCredits: "40 to 80",
    planCredits: "about 200",
  },
  /**
   * Payment processing on homeowner payments. There is NO platform fee —
   * these are Afterkey's published flat all-in rates. FRAMING RULES (product
   * CLAUDE.md): describe them as Afterkey's all-in rates that "include every
   * Stripe processing and payout fee" — never as Stripe's own fee, and never
   * "at cost" or "we never mark it up". Allowed: "you pay only processing."
   * Not allowed: a bare "we take no cut" or "100% yours" without the
   * processing mention.
   */
  processing: {
    bankPercent: 1.25,
    cardPercent: 3.5,
    cardFixedCents: 30,
  },
} as const;

/**
 * The only approved description of homeowner-payment costs. No platform fee;
 * flat published all-in processing rates. Never "at cost", never "Stripe's
 * fee" — the rates include every processing and payout cost, and that is the
 * honest way to say it.
 */
export const processingLine = `There’s no platform fee on homeowner payments — you pay only processing, at our published flat rates: ${pricing.processing.bankPercent}% for bank (ACH) payments, ${pricing.processing.cardPercent}% + ${pricing.processing.cardFixedCents}¢ for cards. Those are Afterkey’s all-in rates and include every Stripe processing and payout fee.`;

/** The same facts in one sentence, for tight spots. */
export const processingShort = `No platform fee on homeowner payments, only processing: ${pricing.processing.bankPercent}% by bank, ${pricing.processing.cardPercent}% + ${pricing.processing.cardFixedCents}¢ by card.`;

/**
 * The smallest plan that fits a number of active homes, or null above
 * `pricing.customAbove` (a custom plan).
 */
export function planFor(homes: number): HomePlan | null {
  return pricing.plans.find((p) => homes <= p.homes) ?? null;
}

/** The plans in one phrase: “$99 a month for up to 10 active homes, $199 for up to 25, $399 for up to 75, and $749 for up to 200”. */
export const planSummary = pricing.plans
  .map((p, i) =>
    i === 0
      ? `$${p.price} a month for up to ${p.homes} active homes`
      : `${i === pricing.plans.length - 1 ? "and " : ""}$${p.price} for up to ${p.homes}`,
  )
  .join(", ");

/** The only approved one-line price summary for use outside /pricing. */
export const pricingLine = `Plans from $${pricing.startingPrice}/month for up to ${pricing.plans[0].homes} active homes. Unlimited team and subs, no per-user fees, no contracts, no quote calls.`;

/**
 * How to frame a flat plan: a home that sits quiet doesn’t move the bill.
 * Never tell the builder how to account for the plan or pass it through —
 * that is his business.
 */
export const planFraming = `Your plan is one price whether ${pricing.plans[0].homes} active homes are on it or 3, so a quiet spec home never runs up the bill.`;

/**
 * Onboarding is free and self-run: add homes and subs and start the same
 * day. Concierge onboarding is NOT offered on the site (owner decision,
 * Oct 2026) — there is no way to buy it in the product yet. Never promise
 * a setup timeline.
 */
export const onboarding = {
  headline: "Onboarding",
  body: "Onboarding is free: add your homes and your subs and start logging requests the same day.",
  short: "Onboarding is free — add a home, add your subs, and start the same day.",
} as const;

/* ------------------------------------------------------------------ */
/* The frame (owner decision, Dec 31 2026): Afterkey turns a builder's  */
/* subs into his own home service business and keeps him in the picture */
/* at every home he's built. Paid repairs and one-off maintenance jobs  */
/* lead; callbacks are one part of it and never the headline. Monthly   */
/* plans stay hidden.                                                   */
/* ------------------------------------------------------------------ */

export const thesis = {
  /** The H1 on the home page and /start. */
  headline: "Turn your subs into your own home service business",
  /** The line under it, on both. */
  subhead:
    "Homeowners book the work through you, your subs do it, and you earn on every paid job. Afterkey handles the scheduling, reminders and payment.",
  /** The one-sentence version of the whole shift. */
  short:
    "Homeowners ask you for the work, your sub gets the job, the homeowner approves a price with your markup in it, and the payment splits between you and the sub. Warranty callbacks go straight to the right sub too, and stay free.",
} as const;

/**
 * One paid job, start to finish: the outlet job on the home page, with real
 * screens from the demo company. The numbers are the ones on those screens,
 * so change them only with the screenshots.
 */
export const paidJob = {
  subPrice: 360,
  markup: 108,
  processing: 5.93,
  bankPrice: 473.93,
  cardPrice: 485.29,
} as const;

export type JobStep = {
  title: string;
  body: string;
  image: { src: string; width: number; height: number; alt: string };
};

export const jobSteps: JobStep[] = [
  {
    title: "The homeowner asks you",
    body: "Under your company name, and straight to your electrician.",
    image: {
      src: "/screens/homeowner-request.webp",
      width: 1170,
      height: 1318,
      alt: "The homeowner’s portal under the name Harbor Ridge Homes. They ask for two outdoor outlets and the request is assigned to Bright Line Electric.",
    },
  },
  {
    title: "Your sub gets the job",
    body: "The address, the request and who to call. No app, no login.",
    image: {
      src: "/screens/sub-job-link.webp",
      width: 1070,
      height: 1369,
      alt: "The electrician’s job page: the address, the homeowner’s name and phone number, and the request for two outdoor outlets.",
    },
  },
  {
    title: "They approve the price",
    body: "Nothing is charged until the work is done.",
    image: {
      src: "/screens/homeowner-price.webp",
      width: 1070,
      height: 822,
      alt: "The homeowner sees the price before any work happens: $473.93 by bank or $485.29 by card.",
    },
  },
  {
    title: "Everybody gets paid",
    body: `Paid by bank: $${paidJob.subPrice} to your sub, $${paidJob.markup} to you, $${paidJob.processing} for processing.`,
    image: {
      src: "/screens/job-paid.webp",
      width: 1070,
      height: 646,
      alt: "The builder’s view of the paid job: the homeowner pays $473.93, the sub gets $360, and the builder keeps about $108.",
    },
  },
];

/**
 * What the small jobs could add up to. Arithmetic on inputs the builder
 * controls, labeled as an example everywhere it appears. Owner approved the
 * numbers on Dec 31 2026: the markup is the outlet job's, so a reader can
 * trace it.
 */
export const earningsExample = (() => {
  const homes = 25;
  const jobsPerHome = 2;
  const markup = paidJob.markup;
  const plan = planFor(homes) ?? pricing.plans[pricing.plans.length - 1];
  const yearly = homes * jobsPerHome * markup;
  const afterkeyYearly = plan.price * 12;
  return {
    homes,
    jobsPerHome,
    markup,
    yearly,
    planPrice: plan.price,
    planHomes: plan.homes,
    afterkeyYearly,
    left: yearly - afterkeyYearly,
  };
})();

export type CallbackPoint = {
  id: "straight-to-sub" | "clock" | "status" | "after-hours" | "billable";
  icon: LucideIcon;
  title: string;
  body: string;
};

/** What changes for the builder, in order of weight. */
export const callbackPoints: CallbackPoint[] = [
  {
    id: "straight-to-sub",
    icon: HardHat,
    title: "Straight to the sub, not your cell",
    body:
      "The homeowner submits the request in your branded portal with photos and two sentences. It goes to the sub you assigned to that trade on that home the moment it’s sent: an email and a job link he opens without logging in, and a text too with the texting add-on. You’re notified, not asked.",
  },
  {
    id: "clock",
    icon: FileClock,
    title: "A clock on every request",
    body:
      "You set response targets per priority. The sub is reminded before his deadline and again after he misses it, and you’re escalated when he does. You stop chasing subs, and the record shows where every request sat.",
  },
  {
    id: "status",
    icon: MessageSquare,
    title: "The homeowner sees the status",
    body:
      "Received, assigned, scheduled, done, with the sub’s photos. The homeowner and the sub talk in one thread, so the “did anyone get my text?” call doesn’t come to you.",
  },
  {
    id: "after-hours",
    icon: CalendarClock,
    title: "After hours, nothing sits until morning",
    body:
      "Every request is sent the moment it comes in, day or night. With your after-hours setting on (the default), urgent ones start their response clock right away. Normal ones wait for your next opening.",
  },
  {
    id: "billable",
    icon: Wallet,
    title: "Billable callbacks get billed",
    body:
      "When it isn’t warranty, the sub quotes it, your markup goes on top, and the homeowner approves the price before the work is charged. They pay in your portal and the money settles to your account. The favor becomes a line item.",
  },
];

/**
 * After hours (product decision, Nov 10 2026). Every request is sent at
 * once at any hour. With the builder's after-hours setting on (default), an
 * urgent request's response clock starts right away, so the reminders and
 * escalation run overnight; with it off, the urgent clock starts at the
 * next opening. Normal and low requests always wait for the next opening.
 */
export const afterHours = {
  title: "After hours, handled the way you set it",
  points: [
    "Every request is sent the moment it’s submitted, nights and weekends included: the sub gets the email and the job link, and you get an email and an in-app alert.",
    "Urgent requests reach you and the sub the moment they’re sent. With your after-hours setting on (the default), the response clock starts at once too, so if the sub doesn’t pick it up in time, he’s nudged and you’re escalated overnight instead of when you open.",
    "Turn the setting off and urgent requests are still sent at once, with the clock starting when you open. Normal requests are queued for your next opening either way.",
    "With the texting add-on, the sub gets a text too, and urgent requests text the escalation phone you save. Without it, after-hours alerts reach you by email.",
    "The homeowner is told what happens next in your words, from your own response targets: who was alerted, when to expect an answer, and, on an urgent request, to shut off what they safely can and call for help first.",
  ],
} as const;

/** The Daily Brief (live): one email per builder each morning. */
export const dailyBrief = {
  title: "A Daily Brief every morning",
  body: "One email at 7 AM your time, house by house: the follow-ups Afterkey sent for you yesterday, what changed, the open jobs, and a short list of what needs you. You start the day knowing where every callback stands without opening a text thread.",
} as const;

/**
 * Warranty vs. billable — the homeowner-facing comparison, shown under the
 * builder's brand. Warranty is free; anything else is priced and approved
 * by the homeowner before the work is charged.
 */
export const warrantyVsBillable = {
  warranty: {
    title: "Warranty",
    lede: "What your builder is responsible for fixing. Free, always.",
    items: [
      "A window that leaks at the seal",
      "Drywall cracks beyond normal settling",
      "A door that won’t latch after the house settles",
      "Grout, caulk, and finish defects in year one",
      "Plumbing and electrical that was installed wrong",
    ],
    foot: "Covered by your builder’s warranty. You’re never charged for it.",
  },
  billable: {
    title: "Billable",
    lede: "Upkeep, wear, and anything outside the warranty. Priced before any work is charged.",
    items: [
      "A dryer vent that needs cleaning",
      "A hose bib left open over the winter",
      "HVAC service and filter changes",
      "A clogged drain or a running toilet",
      "Something added after closing, like a TV mount",
    ],
    foot: "You see the price in the portal and approve it before you’re charged.",
  },
} as const;

/** How a repair gets paid — one line per step, no jargon. */
export const repairPaySteps = [
  "The homeowner submits the request in your branded portal, and it goes straight to the sub assigned to that trade.",
  "It’s classified warranty or billable from the home’s warranty dates. A sub who disagrees flags it; you decide.",
  "If it’s billable, the sub quotes it, your markup goes on top, and the homeowner approves the price. Their card or bank account goes on file. Nothing is charged yet.",
  "The sub does the work, confirms on site that the quote still covers it, and posts completion photos — required before anything can bill.",
  "The homeowner approves the finished job, or the review window passes (24 hours by default), and the saved card or bank account is charged — never more than they approved.",
  "The money splits the moment it’s paid: the sub’s share goes straight to his bank, and the rest — your markup included — to yours, at our published processing rates and no platform fee. A sub who hasn’t linked a bank yet, you pay as you do today, and Afterkey keeps his invoice on the record.",
] as const;

/**
 * Warranty vs. billable — how every repair request gets classified.
 * Described as a feature, sold to both sides.
 */
export const classification = {
  title: "Warranty or billable, decided before the argument",
  how: [
    "Every request is classified warranty or billable the moment it comes in — from the home’s warranty dates and your per-trade extensions. Unknown warranty date? It defaults to warranty, never to a surprise bill.",
    "The sub can’t change it. If he gets there and it isn’t warranty — the “leak” that turns out to be a hose bib the homeowner left open — he flags it. You decide, and the homeowner is told.",
    "Nothing billable is charged until the homeowner has approved the price. Your markup is on the estimate before they see it.",
    "You can convert a request yourself at any point, and the homeowner hears about it the same minute.",
  ],
  homeowner:
    "No surprise bills. You see what it is and what it costs, and you approve the price before any work is charged.",
  builder:
    "Warranty work stays warranty, billable work gets billed, and nobody — not the sub, not the homeowner, not you at 9pm — has to argue about which is which after the fact.",
} as const;

/* ------------------------------------------------------------------ */
/* HIDDEN (owner decision, Nov 22 2026). Memberships, maintenance plans */
/* the builder prices, win-back and plan pricing are hidden in the app. */
/* The exports below are read ONLY by the /memberships page source,     */
/* which next.config.ts redirects to /features. Never render them on a  */
/* live page, in llms.txt or in JSON-LD.                                */
/* ------------------------------------------------------------------ */

/**
 * The membership is maintenance, never warranty. Every mention of the
 * membership on the site carries this distinction in one plain sentence.
 * HARD RULE: never imply a homeowner pays monthly for warranty service or
 * that non-members get slower warranty work.
 */
export const membershipDistinction =
  "Warranty covers what the builder got wrong and stays free; the membership covers maintenance, which every house needs from day one, whoever built it.";

/** The same rule for tight spots: hero fine print, button captions. */
export const membershipDistinctionShort =
  "The plan covers maintenance; warranty work stays free.";

/**
 * The objection to say out loud: "my homes are new, nothing needs service."
 * A brand-new house needs all of this from day one, regardless of who built it.
 */
export const newHomeMaintenance = {
  heading: "A new house still needs maintenance",
  lede: "Prospects assume a new home has nothing to service yet. It does, from the day the keys change hands, whoever built it:",
  items: [
    "HVAC serviced twice a year",
    "Boiler or furnace serviced annually",
    "Dryer vent cleaned",
    "Water heater flushed",
    "Appliances maintained on the manufacturer’s schedule",
    "Septic pumped, gutters cleaned, lawn and grounds kept up",
  ],
  close:
    "Warranty covers what the builder got wrong. Maintenance covers what every house needs. The membership sells the second one, starting at closing, and is never a paywall in front of the first.",
} as const;

export type RevenuePoint = {
  id: "membership" | "repairs" | "middle" | "sellable" | "next-job";
  icon: LucideIcon;
  title: string;
  body: string;
};

/**
 * The membership ladder. The $40 plan is the floor, not the product: the
 * ceiling is the builder running the whole house — lawn, HVAC, appliances,
 * plumbing, septic, everything — with his subs on the work and the
 * homeowner paying one number a month. Prices are what a builder CAN
 * charge, labeled as examples; Afterkey never sets them.
 */
export const membershipLadder = {
  heading: "From reminders to the whole house",
  lede:
    "A maintenance plan is whatever you decide to sell. You pick what each tier includes and what it costs; the portal shows the homeowner the list before they join.",
  tiers: [
    {
      name: "The schedule and the reminders",
      price: "$20–40 a month",
      summary: "The plan runs the calendar. The visits are extra, priced before you approve them.",
      includes: [
        "A maintenance schedule for your actual house, built from its manuals",
        "A reminder by email or text when something is due",
        "Your builder’s portal: submit a request, see the status, talk to the sub",
        "Your documents, warranties, and service history in one place",
      ],
      visits:
        "Service visits are not included. Book one from the reminder and the sub quotes it; you approve the price before anyone comes out.",
    },
    {
      name: "Scheduled service",
      price: "$100–250 a month",
      summary: "The visits are in. Your builder’s subs come on the schedule, labor included, and you never book a thing.",
      includes: [
        "Everything in the schedule-and-reminders plan",
        "Two HVAC tune-ups a year",
        "Annual boiler or furnace service",
        "Dryer vent cleaning",
        "Water heater flush",
        "Appliance maintenance on the manufacturer’s interval",
      ],
      visits:
        "Labor for the scheduled visits is included. Parts, and any repair the sub finds while there, are priced and approved before they’re charged.",
    },
    {
      name: "The whole house",
      price: "$500 a month and up",
      summary: "One number a month, one company to call. The trades who built the house keep it running.",
      includes: [
        "Everything in scheduled service",
        "Lawn and grounds",
        "Gutters cleaned",
        "Septic pumped on schedule",
        "Snow removal",
        "Plumbing and electrical check-ups",
      ],
      visits:
        "All scheduled work and labor is included. Repairs outside the plan are still priced and approved first — no surprise bills at any tier.",
    },
  ],
  builder:
    "You decide what each tier includes and what it costs. Afterkey shows the homeowner the list, bills the plan to your account, routes each visit to your sub, sends the reminders, and keeps the record.",
  foot:
    "Example tiers and prices. You set every number and every line item; your market decides what it carries, and Afterkey never sets your price. Whatever the tier, the plan covers maintenance; warranty work stays free.",
} as const;

/** The five points, in order of weight. */
export const revenuePoints: RevenuePoint[] = [
  {
    id: "membership",
    icon: Wallet,
    title: "A membership you price, billed to your account",
    body:
      "Sell your homeowners a maintenance plan at whatever your market carries — $40 a month for the schedule and the reminders, $500 for a full-service plan where your subs handle the lawn, the HVAC, the appliances, the plumbing, the septic, everything that goes into a house. Afterkey never sets your price. The homeowner puts a card or bank account on file in your branded portal, and the plan bills monthly to your own account.",
  },
  {
    id: "repairs",
    icon: FileClock,
    title: "Repair work you’ve been giving away",
    body:
      "Today a homeowner calls, you send a sub, the sub bills them direct, and you coordinated the whole thing for free. On Afterkey the sub quotes the job, your markup goes on top, the homeowner approves the price and pays in your portal, and the money settles to your account. You never invoice or chase a payment.",
  },
  {
    id: "middle",
    icon: MessageSquare,
    title: "You’re out of the middle",
    body:
      "The homeowner submits a request in the portal, it routes to the right sub, and the two of them handle it from there. You see everything and touch nothing you don’t want to.",
  },
  {
    id: "sellable",
    icon: BarChart3,
    title: "A business you can sell",
    body:
      "A builder with 200 homes on a membership has recurring revenue — an asset he can sell or step back from. A builder with a phone full of homeowner texts has a job.",
  },
  {
    id: "next-job",
    icon: PhoneCall,
    title: "First call for the next job",
    body:
      "You’re in the homeowner’s life every month: the reminder, the filter change, the furnace tune-up. When the basement, the addition, or the neighbor’s referral comes up, you’re the one they call. Afterkey is a lead engine for homes you’ve already closed.",
  },
];

/**
 * The worked example. Arithmetic on inputs the builder controls — labeled
 * as an example everywhere it appears, never as a customer result.
 */
export const workedExample = (() => {
  const homes = 60;
  const planPrice = 40;
  const fullServicePrice = 500;
  const fullServiceHomes = 10;
  const repairJob = 400;
  const markupPercent = 15;
  const repairsPerHomePerYear = 4;
  const markupPerJob = (repairJob * markupPercent) / 100;
  const membershipMonthly = homes * planPrice;
  const membershipYearly = membershipMonthly * 12;
  const repairMarkupYearly = homes * repairsPerHomePerYear * markupPerJob;
  // 60 homes fit a published plan; the non-null fallback keeps the type honest.
  const afterkeyPlan = planFor(homes) ?? pricing.plans[pricing.plans.length - 1];
  const afterkeyMonthly = afterkeyPlan.price;
  const fullServiceMonthly = fullServiceHomes * fullServicePrice;
  return {
    homes,
    planPrice,
    fullServicePrice,
    fullServiceHomes,
    fullServiceMonthly,
    fullServiceYearly: fullServiceMonthly * 12,
    repairJob,
    markupPercent,
    repairsPerHomePerYear,
    markupPerJob,
    membershipMonthly,
    membershipYearly,
    membershipYearlyAtHalf: membershipYearly / 2,
    repairMarkupYearly,
    afterkeyPlanName: afterkeyPlan.name,
    afterkeyMonthly,
    afterkeyYearly: afterkeyMonthly * 12,
    label: "Example, not a customer result",
  };
})();

/* End of HIDDEN. */

/* ------------------------------------------------------------------ */
/* The seven published commitments — brand promises, quoted verbatim   */
/* on /pricing and referenced elsewhere.                               */
/* ------------------------------------------------------------------ */

export type Commitment = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const commitments: Commitment[] = [
  {
    icon: BookMarked,
    title: "No quote calls",
    description:
      "Every plan up to 200 active homes is published on this page, and you sign up without talking to anyone. No sales gate, no “contact us for pricing.” Only a portfolio of more than 200 active homes gets a custom plan.",
  },
  {
    icon: ShieldCheck,
    title: "24-month rate lock",
    description:
      "Your rate is locked for 24 months from your first charge. After that, any increase comes with 60 days’ notice and applies at your next billing cycle. Never mid-term, never retroactive.",
  },
  {
    icon: Users,
    title: "No per-user fees",
    description:
      "Your whole team and every subcontractor you work with, included. Headcount never changes your bill.",
  },
  {
    icon: FileCheck2,
    title: "No contracts",
    description:
      "Month-to-month. Cancel anytime, no termination fee. One simple monthly bill.",
  },
  {
    icon: BarChart3,
    title: "No surprise bills",
    description:
      "Every metered feature has a live meter, alerts at 80% and 100% of your allotment, and an overage ceiling — $150 on SMS and $50 on AI, both of which you can adjust. You see spend as it happens.",
  },
  {
    icon: MessageSquare,
    title: "Email free forever",
    description:
      "We meter what costs us per unit. Email notifications aren’t metered and never will be.",
  },
  {
    icon: BadgeCheck,
    title: "30-day free trial",
    description:
      "Your plan is free for 30 days, with a card on file. Cancel anytime before day 31 and you pay nothing. Texting and paid AI plans aren’t part of the trial.",
  },
];

/* ------------------------------------------------------------------ */
/* The three portals — the structural story of the product             */
/* ------------------------------------------------------------------ */

export type Portal = {
  name: string;
  icon: LucideIcon;
  accent: Accent;
  audience: string;
  description: string;
  points: string[];
  href: string;
};

export const portals: Portal[] = [
  {
    name: "Builder portal",
    icon: Home,
    accent: "brand",
    audience: "You and your team",
    description:
      "Every home, every open request and every sub in one place, with a clock on each request and billable repairs paid out with your markup on them.",
    points: [
      "Homes and warranty callbacks, with response clocks",
      "Subcontractor dispatch and compliance",
      "Billable repairs and payouts",
      "A Daily Brief email every morning",
      "Home binder and maintenance reminders",
    ],
    href: loginUrls.builder,
  },
  {
    name: "Homeowner portal",
    icon: Users,
    accent: "emerald",
    audience: "Your buyers",
    description:
      "Your brand, not ours. Where your homeowner submits a request with photos, watches its status, talks to the sub directly, and approves the price of any billable repair before anyone is charged.",
    points: [
      "White-labeled under your business",
      "Submit a request with photos and talk to the sub",
      "Status on every request, without calling you",
      "Approve repair prices — no surprise bills",
      "Documents, maintenance reminders, and the home’s service history",
    ],
    href: loginUrls.homeowner,
  },
  {
    name: "Subcontractor portal",
    icon: HardHat,
    accent: "violet",
    audience: "Your trades",
    description:
      "Every job from a link — no app, no login — with status updates and required completion photos from the field, and a place to keep insurance and license documents current.",
    points: [
      "Assigned jobs in one list",
      "Status updates from the jobsite",
      "Completion photo uploads, required on every job",
      "Compliance document uploads",
      "Paid straight to their bank once it’s linked",
    ],
    href: loginUrls.sub,
  },
];

/* ------------------------------------------------------------------ */
/* White-labeling — what actually carries the builder's brand          */
/* ------------------------------------------------------------------ */

/**
 * The concrete white-label surfaces. Two claims are deliberately absent and
 * must NOT be added:
 *
 *   1. Custom domains. Homeowners reach the portal through branded links, not
 *      a typed URL. This is a design choice, not a gap — say so plainly rather
 *      than implying a vanity domain exists.
 *   2. Sending from the builder's own email address. The builder's business
 *      NAME appears on every email; the sending domain is Afterkey's. Never
 *      write "emails come from your address."
 */
export const whiteLabelPoints: { title: string; description: string }[] = [
  {
    title: "Your logo",
    description:
      "Upload your logo file in settings and it appears across the homeowner experience. No ticket to support, no professional-services fee. The buyer credits you for the software.",
  },
  {
    title: "Your colors",
    description:
      "Set your brand colors and the homeowner portal takes them. It looks like something your company had built, because as far as your buyer is concerned, you did.",
  },
  {
    title: "Your name on everything",
    description:
      "The portal, every email notification, payment receipts, and the handoff binder carry your business name and logo. Emails arrive as “Your Company (via Afterkey)”, and receipts and the binder carry a small “Powered by Afterkey” line — yours is still the brand the homeowner associates with the experience, and the name they give the neighbor.",
  },
  {
    title: "Your phone number",
    description:
      "With the SMS add-on, homeowners text a dedicated business number that reaches your operation — not a generic shortcode, and not your personal cell. The 9pm text goes to a business line.",
  },
];

/* ------------------------------------------------------------------ */
/* Feature groups — grouped exactly as the product is sold             */
/* ------------------------------------------------------------------ */

export type FeatureStatus = "live" | "coming-soon" | "roadmap";

export type FeatureGroup = {
  id: string;
  icon: LucideIcon;
  accent: Accent;
  status: FeatureStatus;
  label: string;
  title: string;
  summary: string;
  points: { title: string; description: string }[];
};

export const featureGroups: FeatureGroup[] = [
  {
    id: "warranty",
    icon: ClipboardCheck,
    accent: "brand",
    status: "live",
    label: "Callbacks",
    title: "Callbacks that don’t run through your phone",
    summary:
      "A callback goes straight to the sub for that trade, with photos and a deadline, and he and the homeowner work it out from there. If he goes quiet, he gets reminded, and then you hear about it.",
    points: [
      {
        title: "A deadline on every request",
        description:
          "Each request carries acknowledge and schedule targets you set per priority — two hours for an urgent one, days for a punch-list item. You see what’s on time and what’s slipping before the homeowner does.",
      },
      {
        title: "Reminders that go out on their own",
        description:
          "Reminders go out on their own: the sub hears before his response deadline and every few hours after he misses it, and you get escalated when it’s missed. Email is included free, forever. You stop being the relay, and the job still gets closed and billed.",
      },
      {
        title: "Photos before and after",
        description:
          "Photos attach to the request from submission through completion, so the record shows the condition before and after the work. You never eat a second trip over a “nobody came.”",
      },
      {
        title: "A complete service history",
        description:
          "Every request, dispatch, and completion is timestamped on the home’s record — the documentation that ends a dispute two years later in one screenshot.",
      },
      {
        title: "After hours, sent anyway",
        description:
          "Every request goes out the moment it’s submitted, nights and weekends included. With your after-hours setting on (the default), urgent ones start their response clock right away, so the reminders and escalation run overnight; normal ones wait for your next opening. The homeowner is told what happens next, from your own response targets.",
      },
      {
        title: dailyBrief.title,
        description: dailyBrief.body,
      },
      {
        title: "QR stickers in the home",
        description:
          "Print a sheet of stickers for each home and put them by the water heater, the panel and the sinks. The homeowner scans one with their phone camera to report a problem or open their binder. Anyone else who scans it only sees your name and phone number.",
      },
      {
        title: "Getting in, answered up front",
        description:
          "Every request asks whether someone will be home or it’s OK to come in, about pets, and for any gate or lockbox code. The sub sees it on the job page while the job is open. Codes are never emailed or texted, and they disappear once the job is closed.",
      },
      {
        title: "Google reviews from every finished job",
        description:
          "Add your Google review link and every homeowner is asked to review you on Google after every finished job. Everyone is asked the same way, whatever they thought of the job, which is what Google requires.",
      },
      {
        title: "When a home sells",
        description:
          "Hand the home to the new owner in one step. The previous owner’s login and saved card are removed, the new owner starts with a clean portal and the home’s binder, and you keep the full history.",
      },
    ],
  },
  {
    id: "white-label",
    icon: BadgeCheck,
    accent: "brand",
    status: "live",
    label: "Your name on it",
    title: "Your name in front of the homeowner",
    summary:
      "Afterkey is white-labeled, so the portal, the emails and the receipts lead with your logo, your colors and your company name. Ours stays small.",
    points: whiteLabelPoints,
  },
  {
    id: "maintenance-jobs",
    icon: CalendarClock,
    accent: "brand",
    status: "live",
    label: "Maintenance jobs",
    title: "A reminder that turns into a paid job",
    summary:
      "The homeowner gets a reminder when something at the house is due. If they want you to take care of it, they say so, and it goes to your sub as a paid job.",
    points: [
      {
        title: "“Yes, handle it for me”",
        description:
          "Turn on the offer for a reminder and the homeowner can answer “Yes, handle it for me” or “I’ll do it myself.” One job at a time, with nothing to sign up for.",
      },
      {
        title: "Your price, seen first",
        description:
          "Set a price for the job and the homeowner sees it, then puts a card or bank account on file before the job is booked. Leave the price open and they get one to approve before any work happens. Either way, they’re charged after the work is done.",
      },
      {
        title: "Services they can ask for",
        description:
          "List the work you want to offer, like gutter cleaning or an HVAC tune-up, with your price on it. The homeowner requests it from the same portal they use for everything else.",
      },
      {
        title: "Warranty stays separate",
        description:
          "Maintenance is upkeep, so it’s paid work. Warranty repairs stay free for the homeowner.",
      },
    ],
  },
  {
    id: "ai-binder",
    icon: Sparkles,
    accent: "violet",
    status: "live",
    label: "Home binder",
    title: "A maintenance schedule from the home’s own manuals",
    summary:
      "Upload a home’s manuals and AI drafts the maintenance schedule, with the source on every line. You check it before the homeowner sees anything. If there’s no source for something, it says so.",
    points: [
      {
        title: "Documents in, schedule out",
        description:
          "Owner’s manuals, spec sheets, and invoices become appliances in the binder and a proposed maintenance schedule. You review the list, drop what you don’t want, edit any interval, and save — nothing reaches the homeowner until you do. Fewer “where’s the shutoff” calls, and the homeowner has a reason to open the app.",
      },
      {
        title: "Every suggestion shows its source",
        description:
          "Intervals read from a manual you uploaded cite that document. Appliances matched to Afterkey’s shared library cite the verified entry. Anything without a source is marked “needs source” instead of getting a made-up interval — upload its manual and the schedule is read from it. The schedule you put your name on shows where every line came from.",
      },
      {
        title: "A shared appliance library",
        description:
          "Afterkey keeps a shared library of appliance maintenance schedules, verified by the Afterkey team or entered by the supplier. When a home’s appliance has a verified entry, its schedule is added instantly and free, with no AI credits used. Your thirtieth home costs less to set up than your first.",
      },
      {
        title: "Manufacturer registrations on one list",
        description:
          "Some manufacturers give a longer warranty only if the equipment is registered. Each home gets one list, with the model and serial numbers ready to copy into the manufacturer’s form. Heating, cooling and water heaters go to the sub who installed them, the rest stays with your team, and you can hand any item to someone else. The confirmation goes in the homeowner’s binder.",
      },
      {
        title: "No surprise AI bills",
        description:
          `Matching a home’s binder to the shared library is always free and shows which appliances still need a source. Reading a manual uses AI credits, usually ${pricing.ai.manualCredits}, from your plan’s monthly credits. Past your plan it’s pay-as-you-go up to a monthly cap you set (default $${pricing.ai.defaultCap}), with alerts at 80%, 100% and the cap; AI you start pauses at the cap.`,
      },
    ],
  },
  {
    id: "subcontractors",
    icon: HardHat,
    accent: "amber",
    status: "live",
    label: "Your subs",
    title: "See who shows up, and what they cost you",
    summary:
      "Assign the right trade, see who actually showed up, and learn what each sub really costs you across every home you’ve built.",
    points: [
      {
        title: "Per-trade assignment",
        description:
          "Assign a sub per trade per home, or set a default for the trade across every home, and every request routes itself with the home’s history attached. You stop being the relay and still bill the job when it’s billable.",
      },
      {
        title: "Day-of arrival tracking",
        description:
          "The sub confirms the visit, taps “on my way,” or says he’s running late — the homeowner sees it, and you get escalated when he goes quiet. The status question gets answered without you.",
      },
      {
        title: "Ratings across every home",
        description:
          "Rate performance job by job and watch the pattern build. The sub who generates callbacks on one home is usually generating them on ten — you find out while it’s still one.",
      },
      {
        title: "What each sub costs you",
        description:
          "What each trade and each sub costs you per job, and what each home has cost and earned — the numbers you need before you renegotiate a rate, and before you set a markup that holds.",
      },
    ],
  },
  {
    id: "compliance",
    icon: FileCheck2,
    accent: "emerald",
    status: "live",
    label: "Insurance and licenses",
    title: "Know whose insurance is about to run out",
    summary:
      "Set the documents you require, let your subs upload them, and see who’s current and who isn’t. If you send out a sub whose paperwork has lapsed, Afterkey stops you first.",
    points: [
      {
        title: "You define what’s required",
        description:
          "General liability, workers’ comp, auto, trade license, W-9 — required across the board or set per trade, however you run it. Written down once instead of remembered per job.",
      },
      {
        title: "Subs upload, you approve",
        description:
          "Subcontractors upload their own documents against your requirements and instructions; you approve each one and set its expiration. You can file a document on a sub’s behalf too. Chasing certificates stops being your job.",
      },
      {
        title: "Expiration alerts, to them and to you",
        description:
          "The sub and you both hear at 30, 14, 7, 3, 1, and 0 days before a document expires, and again when it lapses. A red “Action needed” flag sits on the sub list until it’s fixed.",
      },
      {
        title: "A stop when you dispatch anyway",
        description:
          "When you create a request for a sub whose required documents are missing or expired, Afterkey stops and makes you acknowledge it before the job goes out, and logs the override. Homeowner requests go straight to the assigned sub, so the alerts and the flag are how you keep the roster current.",
      },
    ],
  },
  {
    id: "repair-billing",
    icon: FileClock,
    accent: "amber",
    status: "live",
    label: "Paid work",
    title: "Paid jobs, with your markup on them",
    summary:
      "Today the homeowner calls, you send a sub, he bills them direct, and you set the whole thing up for free. On Afterkey the sub quotes it, your markup goes on top, and the homeowner approves and pays in your portal.",
    points: [
      {
        title: "Warranty or billable, decided up front",
        description:
          "Every request is classified when it comes in, from the home’s warranty dates (plus your per-trade extensions). A sub who thinks it isn’t warranty flags it; you decide, and the homeowner is told. Nobody argues about which is which after the fact.",
      },
      {
        title: "The homeowner approves the price first",
        description:
          "The sub quotes the job, your markup goes on top, and the homeowner approves the price in their portal. Approval puts a card or bank account on file; nothing is charged until the work is done and approved, and the charge can never exceed the number they said yes to. No surprise bills, so no 9pm call about an invoice.",
      },
      {
        title: "Paid the moment the job is approved",
        description:
          "When the homeowner approves the finished job (or the review window passes), their saved card or bank account is charged and the money splits on its own: the sub’s share to his bank, the rest — your markup included — to yours, with no platform fee. You never invoice, chase a payment, or cut a check to a sub. The favor becomes a revenue line.",
      },
      {
        title: "Photos before money moves",
        description:
          "Completion photos are required — a job can’t be marked done without them — so the record shows the finished work before the homeowner is charged. The “did he actually do it” call never comes.",
      },
      {
        title: "Paid by check instead? Mark it paid",
        description:
          "If a homeowner pays a repair by check, cash, or bank transfer, mark the invoice paid and they get an emailed receipt. The record stays complete either way.",
      },
      {
        title: "Any small job, not just repairs",
        description:
          "Two outlets on the patio, a new garbage disposal, a fence gate that sags. Any paid work outside the warranty runs through the same estimate, approval and payment, with your markup on it.",
      },
    ],
  },
  {
    id: "sms",
    icon: PhoneCall,
    accent: "brand",
    status: smsStatus === "live" ? "live" : "coming-soon",
    label: "Texting",
    title: "Your own business number",
    summary:
      "Homeowners and subs text a number that belongs to your business, and each reply lands on the right job. Calls forward to you. It’s an optional add-on.",
    points: [
      {
        title: "Your own dedicated number",
        description:
          "Each builder gets a dedicated local number, provisioned by Afterkey in your area code and forwarding calls to you. Messages send under Afterkey’s carrier registration. The number on the record is the business, not your cell.",
      },
      {
        title: "Job texts and urgent alerts",
        description:
          "A new request is texted to the sub along with the email and job link. An urgent request texts the escalation phone you save, nights and weekends included, and maintenance reminders can go out by text too.",
      },
      {
        title: "Day-of coordination",
        description:
          "Arrival windows and status updates by text on the day of the job, where homeowners and subs actually read them. The arrival-window call doesn’t come to you.",
      },
      {
        title: "Inbound calls forwarded to you",
        description:
          "When a homeowner calls the number, it forwards to you — so the business line is the number on the record, not your personal cell. When you step back, the number stays with the business.",
      },
      {
        title: "Real two-way texting",
        description:
          "Homeowners and subs can simply text back. Replies land in your Afterkey inbox matched to the right request, right next to the portal messages — one conversation, whichever channel they used. Nothing lives only in your phone.",
      },
    ],
  },
  {
    id: "setup-and-data",
    icon: Upload,
    accent: "slate",
    status: "live",
    label: "Setup and your data",
    title: "Every home in at once, every record out any time",
    summary:
      "Bring your whole book of closed homes in from a spreadsheet, invite them when you’re ready, and take everything with you whenever you want.",
    points: [
      {
        title: "Import every home from a spreadsheet",
        description:
          "Upload up to 1,000 homes at a time, with the homeowner, the address and the warranty end date. Nothing is sent to a homeowner on import.",
      },
      {
        title: "Invite them when you’re ready",
        description:
          "Tick the homes and invite them in one go. Each homeowner gets one email with a link that opens their portal already set up, ready for their first request.",
      },
      {
        title: "Export everything, any time, free",
        description:
          "One download with every record as a spreadsheet plus every photo and document, sorted by home. It’s yours whether you stay or go, and closing your account is self-serve.",
      },
      {
        title: "Help on every page",
        description:
          "A help button in the corner of every screen, for you, your subs and your homeowners: tips for that page, answers you can search, the walkthrough, and a way to reach a person. Your homeowners are pointed to you, not to us.",
      },
    ],
  },
  {
    id: "homeowner-assistant",
    icon: MessageSquare,
    accent: "violet",
    status: "live",
    label: "Ask Billie",
    title: "Answers for your homeowners, from their own home’s records",
    summary:
      "Turn on Ask Billie for a home and your homeowner can ask about their house — what filter the furnace takes, when the water heater was last flushed — and get an answer from that home’s own records, with the source shown. When the records don’t have it, the question goes to the right pro, or to you.",
    points: [
      {
        title: "Grounded in one home",
        description:
          "Billie answers only from that home’s binder: its appliances, maintenance schedule, care notes and documents. Every answer cites the record it came from. If the records don’t say, Billie says so instead of guessing, and offers to submit a request.",
      },
      {
        title: "Ask the pro, in one tap",
        description:
          "When Billie can’t answer, the homeowner can send the question to the sub responsible for that part of the house, with you copied. The answer lands back in their thread. If the pro doesn’t reply within a business day, you’re told.",
      },
      {
        title: "Emergencies never go to the AI",
        description:
          "A question about a gas smell, a leak or a fire gets a fixed safety message and an urgent-request button, with no AI involved. Billie never says what a warranty covers, never promises a visit time, and never quotes a price.",
      },
      {
        title: "You decide where it runs",
        description:
          "Ask Billie needs a paid AI plan, and you turn it on home by home. Each answered question uses your AI credits; emergencies and record lookups use none. You see every question and answer. Every AI answer says, word for word, that Billie is AI and can make mistakes.",
      },
    ],
  },
];

// Sales order (owner decision, Dec 31 2026): the paid work first, then the
// homeowner's side, then callbacks and everything around them.
const featureOrder = [
  "repair-billing",
  "maintenance-jobs",
  "white-label",
  "warranty",
  "subcontractors",
  "compliance",
  "sms",
  "setup-and-data",
  "ai-binder",
  "homeowner-assistant",
];
featureGroups.sort(
  (a, b) => featureOrder.indexOf(a.id) - featureOrder.indexOf(b.id),
);

/** Feature groups that are live today, in sales order. */
export const liveFeatureGroups = featureGroups.filter(
  (g) => g.status === "live",
);

export const statusLabels: Record<FeatureStatus, string> = {
  live: "Available now",
  "coming-soon": "Coming soon",
  roadmap: "On the roadmap",
};

/* ------------------------------------------------------------------ */
/* Builder outcomes — benefit-led, for the home page                   */
/* ------------------------------------------------------------------ */

export type Highlight = {
  icon: LucideIcon;
  accent: Accent;
  title: string;
  description: string;
};

export const builderValue: Highlight[] = [
  {
    icon: FileClock,
    accent: "brand",
    title: "Fewer callbacks that turn into problems",
    description:
      "Every request has an owner, a clock, and a record. Things get handled before they escalate — and when a delay isn’t on you, the history shows exactly where it sat.",
  },
  {
    icon: HardHat,
    accent: "amber",
    title: "Subs who show up",
    description:
      "Per-trade dispatch, day-of arrival tracking, and ratings across every home. You find out which trade is costing you callbacks while it’s still one house.",
  },
  {
    icon: ShieldCheck,
    accent: "emerald",
    title: "Liability you can prove you managed",
    description:
      "Insurance and license documents tracked with expiration dates, and a warning before you dispatch a sub whose coverage lapsed. Overrides are logged, so emergencies aren’t blocked.",
  },
  {
    icon: Wallet,
    accent: "violet",
    title: "Billable work that actually gets billed",
    description:
      "When a callback isn’t warranty, it’s priced with your markup, approved by the homeowner, and paid through your portal. The favor you used to do for free becomes a line item.",
  },
];

export const homeownerValue: Highlight[] = [
  {
    icon: BadgeCheck,
    accent: "brand",
    title: "Your name on it, not ours",
    description:
      "The portal your buyers use carries your business, not Afterkey’s. They experience it as the system their builder gave them — which is the point. You get the credit for the software.",
  },
  {
    icon: MessageSquare,
    accent: "amber",
    title: "One place to ask",
    description:
      "They submit a request in their portal and watch it move, instead of texting your cell at 9pm and wondering whether it landed.",
  },
  {
    icon: CalendarClock,
    accent: "emerald",
    title: "A maintenance schedule built for their home",
    description:
      "Not a generic checklist — the actual appliances in their house, with intervals read from that home’s own manuals or Afterkey’s verified appliance library, and a source on every line.",
  },
  {
    icon: FolderArchive,
    accent: "violet",
    title: "The full history of their home",
    description:
      "Documents, warranties, service history, and every request they’ve ever made — in one place that stays useful for years.",
  },
];

/* ------------------------------------------------------------------ */
/* How it works — the real request flow                                */
/* ------------------------------------------------------------------ */

export type Step = { title: string; description: string; icon: LucideIcon };

export const steps: Step[] = [
  {
    icon: MessageSquare,
    title: "The homeowner submits a request",
    description:
      "In your branded portal, with photos and two sentences — not a 9pm text to your cell.",
  },
  {
    icon: HardHat,
    title: "It goes straight to the right sub",
    description:
      "The sub you assigned to that trade on that home gets it the moment it’s submitted — a link, an email, a clock. You’re notified, not asked.",
  },
  {
    icon: Camera,
    title: "They handle it between them",
    description:
      "The homeowner and the sub schedule it and talk in one thread. Status and photos come from the driveway. You see every message and touch nothing you don’t want to.",
  },
  {
    icon: FileClock,
    title: "Warranty stays warranty. Billable gets billed.",
    description:
      "Classified when it comes in, from the home’s warranty dates. If the sub thinks it isn’t warranty, he flags it and you decide. Anything billable is priced and approved by the homeowner before a dollar moves, and it closes on the home’s record.",
  },
];

/* ------------------------------------------------------------------ */
/* Comparison — what Afterkey is and isn't (AEO surface)               */
/* ------------------------------------------------------------------ */

export type Comparison = {
  id: string;
  title: string;
  verdict: string;
  theirs: { label: string; points: string[] };
  ours: { label: string; points: string[] };
};

export const comparisons: Comparison[] = [
  {
    id: "crm",
    title: "Afterkey vs. a general CRM",
    verdict:
      "A CRM is built to win the sale. Afterkey is built for everything that happens after it. A CRM tracks a deal through a pipeline to a close; Afterkey tracks a home through years of warranty requests, subcontractor dispatches, and maintenance.",
    theirs: {
      label: "A general CRM",
      points: [
        "Organized around leads, deals, and pipeline stages",
        "Ends at the close — the record stops when the deal is won",
        "No concept of a home, an appliance, or a warranty period",
        "No subcontractor dispatch, ratings, or insurance tracking",
        "Nothing for the homeowner to log into",
        "Priced per user, so adding your team costs more",
      ],
    },
    ours: {
      label: "Afterkey",
      points: [
        "Organized around homes, requests, and subcontractors",
        "Starts at the close and runs for the life of the home",
        "Tracks warranty periods, appliances, and maintenance intervals",
        "Per-trade dispatch with ratings and compliance gating built in",
        "A homeowner portal your buyers actually use, under your brand",
        "Priced by how many homes you cover, with unlimited users at no extra cost",
      ],
    },
  },
  {
    id: "spreadsheet",
    title: "Afterkey vs. a spreadsheet",
    verdict:
      "A spreadsheet records what you remember to type. Afterkey records what happened. The difference shows up the day a homeowner disputes a timeline and your only evidence is a cell somebody may or may not have updated.",
    theirs: {
      label: "A spreadsheet and a phone",
      points: [
        "Only as current as the last person who updated it",
        "No timestamps — “we responded quickly” is a claim, not a record",
        "Nobody gets reminded when a request goes stale",
        "Insurance certificates live in an inbox until someone digs them up",
        "Homeowners have no way in, so everything routes to your cell",
        "Maintenance schedules get built by hand, one home at a time",
      ],
    },
    ours: {
      label: "Afterkey",
      points: [
        "Updates when the work happens, by the person doing it",
        "Every request and dispatch timestamped automatically",
        "SLA clocks and automated reminders on every open request",
        "Compliance documents tracked with expiration dates and reminders",
        "A homeowner portal that absorbs the routine questions",
        "Maintenance schedules the AI drafts from the home’s documents",
      ],
    },
  },
  {
    id: "all-in-one",
    title: "Afterkey vs. an all-in-one construction suite",
    verdict:
      "Construction suites are built for the build — bidding, scheduling, selections, job costing. Warranty is usually one feature among dozens. Afterkey only does what comes after closing.",
    theirs: {
      label: "An all-in-one suite",
      points: [
        "Post-closing is one module among dozens",
        "You pay for estimating and scheduling tools you may already have",
        "Implementation is a project, not an afternoon",
      ],
    },
    ours: {
      label: "Afterkey",
      points: [
        "What happens after closing is the entire product: paid jobs, maintenance, callbacks and the homeowner portal",
        "Every feature is on every plan — plans differ only by how many active homes they cover",
        "Runs alongside whatever you already use to build",
        "Onboarding is free",
      ],
    },
  },
];

/**
 * Afterkey next to Buildertrend (/compare/buildertrend). Everything in the
 * `them` column comes from Buildertrend's own public pages. They no longer
 * publish prices, so never print one. Re-read their pricing and warranty
 * pages before changing this, and move the date in `checked`.
 */
export const buildertrend = {
  answer:
    "Buildertrend runs the job while you’re building it. Afterkey starts the day you hand over the keys: paid work at homes you’ve finished, callbacks and maintenance, done by your subs under your name. Plenty of builders could use both.",
  checked: "Checked against Buildertrend’s public pages in December 2026.",
  rows: [
    {
      label: "Made for",
      afterkey: "The years after closing",
      them: "Running the build: scheduling, estimating, selections, job costs and client updates",
    },
    {
      label: "Work after closing",
      afterkey:
        "The whole product: paid jobs with your markup, maintenance jobs, callbacks and a home binder",
      them: "A Warranty feature where clients submit claims and you schedule service appointments",
    },
    {
      label: "Who gets the request",
      afterkey:
        "Your sub for that trade, right away. You’re told about it and can see all of it.",
      them: "You create a service appointment on the claim and send it to the sub to accept",
    },
    {
      label: "Paid jobs after closing",
      afterkey:
        "The sub quotes it, your markup goes on top, the homeowner approves, and the payment splits between you and the sub",
      them: "Ask them how they’d handle a small paid job on a finished house",
    },
    {
      label: "Price",
      afterkey: `Published. From $${pricing.startingPrice} a month for up to ${pricing.plans[0].homes} homes.`,
      them: "By quote, based on your business",
    },
    {
      label: "Users",
      afterkey: "Unlimited team members and subs",
      them: "Unlimited users and projects",
    },
  ],
  pickThem: {
    title: "Go with Buildertrend if",
    points: [
      "You need scheduling, estimating and job costing for houses under construction.",
      "You already use it, and only get a few warranty claims a year.",
      "You want one system for the build and can live with a simpler one for what comes after.",
    ],
  },
  pickUs: {
    title: "Go with Afterkey if",
    points: [
      "You want to earn on homes you’ve already finished.",
      "You want homeowners and subs to work it out without you in the middle.",
      "You’re happy with how you run the build and don’t want to change it.",
    ],
  },
  faqs: [
    {
      q: "Is Afterkey a Buildertrend alternative?",
      a: "Only for what happens after closing. Afterkey doesn’t do estimating, construction scheduling or job costing. If you’re looking to replace the software you build with, it isn’t the right fit. If you want the finished homes looked after and earning, it is.",
    },
    {
      q: "Can I use both?",
      a: "Yes. Keep Buildertrend for the build and add the home to Afterkey at closing. There’s no direct sync between the two today, but you can bring homes in from a spreadsheet, up to 1,000 at a time.",
    },
    {
      q: "How much does Buildertrend cost?",
      a: "Buildertrend doesn’t list prices on its website. It gives you a quote based on your business, so ask them for a current one. Afterkey’s prices are on the pricing page.",
    },
  ] as Faq[],
};

/** What Afterkey is explicitly not — the honest boundary list. */
export const notList: string[] = [
  "Not a contractor marketplace or directory. Afterkey works with the subcontractors already on your roster and will never send you leads for new ones.",
  "Not a construction management or scheduling suite. It starts at closing, not at the permit.",
  "Not a lead-generation or sales CRM. It has no pipeline, no deals, and no prospecting.",
  "Not a homeowner app you have to talk your buyers into downloading. The homeowner portal runs in a browser on any phone.",
];

/* ------------------------------------------------------------------ */
/* Differentiators                                                     */
/* ------------------------------------------------------------------ */

export type Differentiator = { title: string; description: string };

export const differentiators: Differentiator[] = [
  {
    title: "Your markup, paid out automatically",
    description:
      "Paid repairs charge the homeowner, add your markup, deduct processing, and pay the sub and you separately. The favor you used to coordinate for free is a revenue line, and you never split a check by hand.",
  },
  {
    title: "Warranty and billable decided before the argument",
    description:
      "Every request is classified the moment it comes in, from the home’s warranty dates. A sub who disagrees flags it and you decide; nothing billable is charged until the homeowner approves the price. Nobody relitigates it after the fact.",
  },
  {
    title: "Your buyers see your brand, not ours",
    description:
      "Afterkey is white-labeled. The homeowner portal carries your business name and branding, so the professional post-closing experience reflects on you. Handing a buyer a polished system is the kind of thing that gets mentioned to their neighbors — and it should be your name they mention.",
  },
  {
    title: "AI that shows its work",
    description:
      "Every maintenance suggestion carries its source — the document you uploaded, or a verified entry in the shared appliance library. When neither exists, the appliance is marked “needs source” until you upload its manual. You review and save the list before a homeowner sees it.",
  },
  {
    title: "It gets cheaper as it gets used",
    description:
      "The appliance library is shared across every builder on Afterkey. Entries are verified by the Afterkey team or entered by the supplier, and once a model has a verified entry, every home with that model gets the schedule instantly and free.",
  },
  {
    title: "Compliance that’s tracked and flagged, not filed",
    description:
      "Subs upload against your requirements, expirations alert both of you on a countdown, a red flag sits on the roster until it’s fixed, and when you dispatch a sub whose paperwork lapsed, Afterkey makes you acknowledge it and logs that you did.",
  },
  {
    title: "After hours, handled the way you set it",
    description:
      "Every request is sent the moment it’s submitted, nights and weekends included. With your after-hours setting on, urgent ones start their response clock right away, and the homeowner is told what happens next, based on the response targets you set.",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ — the AEO payload. Question as heading, answer immediately      */
/* below, standalone and factual. Used on /faq with FAQPage schema.    */
/* ------------------------------------------------------------------ */

export type Faq = { q: string; a: string };

export const coreFaqs: Faq[] = [
  {
    q: "What is Afterkey?",
    a: `${brand.definition} It consists of three portals: a builder portal for homes, requests, subcontractors, response clocks, billable repairs, and payouts; a homeowner portal, under the builder’s brand, for submitting requests with photos, following their status, talking to the sub, and approving the price of any billable repair; and a subcontractor portal for assigned jobs, status and photo updates, and compliance documents.`,
  },
  {
    q: "Who is Afterkey for?",
    a: "Afterkey is built for residential home builders, custom and production, and for residential remodelers who do additions, extensions, and whole-house renovations. Both hand a homeowner the keys at the end of the job, and the house keeps needing work for years after. Afterkey is for the ones who want that work to come through them: requested under their name, done by their subs, and paid with their markup on it, with warranty callbacks handled in the same place. The builder or remodeler is the paying customer. Subcontractors use Afterkey free, and homeowners never pay Afterkey; they pay the builder only for billable repairs they approve.",
  },
  {
    q: "How does a builder make money with Afterkey?",
    a: `On the small jobs a finished house keeps needing. A homeowner asks for the work in your portal, your sub quotes it, your markup goes on top, and the homeowner approves the price before anything is charged. When the job is done and paid, the sub’s share goes to him and your markup goes to you. On a $${paidJob.subPrice} outlet job with a $${paidJob.markup} markup, a homeowner paying by bank pays $${paidJob.bankPrice}: $${paidJob.subPrice} to the sub, $${paidJob.markup} to you, and $${paidJob.processing} for payment processing. You set the markup, and Afterkey takes no platform fee.`,
  },
  {
    q: "Does Afterkey work for remodelers?",
    a: "Yes. A remodeler hands over the keys at the end of every job, often to the same street of clients year after year, and the callbacks that follow run the same way they do for new construction. Each client’s home goes in as a home, with your warranty dates on it. The homeowner gets a portal under your name, requests go straight to the sub for that trade, and anything outside your warranty is priced with your markup and paid through your portal.",
  },
  {
    q: "How much does Afterkey cost?",
    a: `Afterkey is priced by plan size: one flat monthly price for the number of active homes you cover — ${planSummary}, with a custom plan above ${pricing.customAbove}. Every plan includes unlimited team members and unlimited subcontractors; there are no per-user fees and nothing is billed per home. Archived homes (read-only history) are free and don’t count toward your plan. You can change plans any time from Billing. Optional AI and texting add-ons are priced on the pricing page. There is no platform fee on homeowner payments; the only cost on a repair a homeowner pays through Afterkey is payment processing, at Afterkey’s published flat rates, also on the pricing page. Afterkey never sets or caps the markup you charge on a repair. Onboarding is free. New accounts get a 30-day free trial: a card goes on file at signup, your plan is free for 30 days, and you can cancel anytime before day 31 and pay nothing.`,
  },
  {
    q: "What happens when a homeowner submits a request after hours?",
    a: "It is sent at once, any hour of any day: the assigned sub gets the email and the job link, and you get an email and an in-app alert. What happens next depends on the priority and one setting. With “Handle urgent requests after hours” on, which is the default, an urgent request’s response clock starts right away, so if the sub doesn’t respond in time he is nudged and you are escalated overnight. With it off, an urgent request is still sent at once and its clock starts when you open. Normal and low-priority requests are queued for your next opening. With the texting add-on, the sub also gets a text and urgent requests text the escalation phone you save; without it, after-hours alerts reach you by email. The homeowner is told what happens next based on your own response targets, and an urgent request always tells them to shut off what they safely can and call for help first.",
  },
  {
    q: "If requests go straight to the sub, how do I know what’s happening?",
    a: "You are notified of every request as it comes in, and every message, status update, and photo is on the request for you to see. If a sub misses his response target, you are escalated. Each morning at 7 the Daily Brief email lists, house by house, the follow-ups Afterkey sent for you the day before, what changed, the open jobs, and what needs you. You step in when something needs you instead of relaying every message.",
  },
  {
    q: "How does paid repair work get billed and paid?",
    a: "The sub quotes the job and your markup is added on top. The homeowner approves the estimate in their portal, which also puts a card or bank account on file; nothing is charged yet. When the work is done — the sub confirms on site that the quote still covers it, and completion photos are required — the homeowner approves the finished job, or the review window passes (24 hours by default), and the saved payment method is charged. The payment splits as it lands: the sub’s share goes straight to the sub’s bank and the rest, your markup included, to your account, at Afterkey’s published processing rates with no platform fee. If a sub hasn’t linked a bank yet, you pay him as you do today and Afterkey keeps his invoice on the record. The charge can never exceed the amount the homeowner approved.",
  },
  {
    q: "Who decides whether a request is warranty or billable?",
    a: "Every request is classified warranty or billable automatically when it comes in, from the home’s warranty dates (plus any per-trade extension you set); a home with no warranty date on file defaults to warranty, never to a bill. The sub cannot change it: if the “leak” turns out to be a hose bib left open, he flags it, you decide, and the homeowner is told. You can also convert a request yourself at any time. Nothing billable is ever charged until the homeowner has approved the price. Warranty work stays warranty, billable work gets billed, and nobody argues about which is which after the fact.",
  },
  {
    q: "What does the AI in Afterkey actually do?",
    a: "Afterkey’s AI does four things: it extracts appliances (brand, model, serial, warranty) from uploaded invoices, spec sheets, and photos; it extracts the maintenance tasks a manual prescribes, citing the document; it reads a sub’s paper invoice; and, on homes where the builder turns on Ask Billie, it answers the homeowner’s questions from that home’s own records, citing them. Appliances already in Afterkey’s verified appliance library get their schedule from the library, cited by entry, at no charge. A maintenance interval always comes from one of those two sources; an appliance with neither is marked “needs source.” The builder reviews the proposed list, removes or edits lines, and saves it; nothing reaches a homeowner before that. Emergencies never go to the AI. It does not close requests, price or approve a repair, or say what a warranty covers.",
  },
  {
    q: "Is my data safe with Afterkey?",
    a: "Builder, homeowner, and subcontractor data is separated by role, so each party sees only what applies to them: homeowners see their own home, and subcontractors see only the jobs assigned to them. Uploaded photos and documents are kept in private storage with no public links: each file opens only for the people that home or job belongs to, and links sent by email or text expire. Afterkey does not sell or trade customer data. Homeowner payments are processed by a PCI-compliant payment processor, and Afterkey does not store card numbers. Documents uploaded to a home’s binder belong to the builder and the homeowner, and are used to build that home’s maintenance record.",
  },
  {
    q: "How is Afterkey different from a general CRM?",
    a: "A CRM is organized around leads, deals, and a pipeline that ends when a sale closes. Afterkey is organized around homes, service requests, and subcontractors, and begins at the moment a CRM would finish. Afterkey understands warranty periods, appliances, and maintenance intervals; it dispatches subcontractors by trade and tracks their insurance and license expirations; and it gives the homeowner a portal of their own. Afterkey is also priced by the number of active homes you cover, with unlimited users, rather than per seat.",
  },
  {
    q: "Is Afterkey white-labeled?",
    a: "Yes. Afterkey is white-labeled, and the branding is the builder’s throughout. Builders upload their own logo and set their brand colors in settings, and those carry across the homeowner portal. The builder’s business name appears on the portal, on every email notification, on payment receipts, and on the handoff binder given to the homeowner. Builders on the SMS add-on get a dedicated business number that homeowners text directly. A few specifics worth stating plainly: homeowners reach the portal through branded links rather than a custom domain of the builder’s own; every email carries the builder’s business name in the From line — “Your Company (via Afterkey)” — but is sent from Afterkey’s address; payment receipts and the handoff binder carry a small “Powered by Afterkey” line; and the sign-in screen, the terms, and the privacy policy are Afterkey’s. The brand that leads the homeowner experience is the builder’s.",
  },
  {
    q: "How do homeowners use Afterkey?",
    a: "Homeowners get access to a browser-based portal, white-labeled under the builder's business — there is no app to download. They submit warranty and service requests with photos, talk directly with the sub assigned to the job, approve the price of any billable repair before they are charged, see the documents and maintenance reminders for their home, and see the full service history of the house. Warranty work is never charged.",
  },
  {
    q: "Do subcontractors have to pay for Afterkey?",
    a: "No. Subcontractors use Afterkey free. They open each job from a link — no app, no login — update status from the jobsite, upload the completion photos every job requires, and keep compliance documents such as general liability, workers’ compensation, auto insurance, trade licenses, and W-9s current. Once they link a bank, their share of paid work is sent to them automatically. Every Afterkey plan includes unlimited subcontractors, so adding trades never increases the bill.",
  },
  {
    q: "Does Afterkey find new subcontractors for me?",
    a: "No. Afterkey is not a marketplace, a network, or a contractor directory, and it does not send you leads for new trades. It works only with the subcontractors you have already vetted and added to your own roster — the trades who built the house are the ones who keep it running.",
  },
  {
    q: "What is an “active home”?",
    a: "An active home is a home you are actively serving on Afterkey: the homeowner can submit requests, subs get dispatched, and the record keeps growing. Active homes are what count toward your plan, and a home counts the same regardless of its age. An archived home is free and doesn’t count: it is read-only, with the full history and binder preserved, and you can reactivate it any time, which counts it toward your plan again.",
  },
  {
    q: "How long does it take to get started with Afterkey?",
    a: "Onboarding is free: you subscribe, add your homes and subcontractors, and start logging requests the same day. Every new account starts with a 30-day free trial on your real homes, not a sandbox: your plan is free for 30 days, and you can cancel anytime before day 31 and pay nothing. Existing homes come in all at once from a spreadsheet (up to 1,000 at a time), or one at a time; upload a home’s documents and Afterkey extracts the appliances and proposes the maintenance schedule for you to review and save.",
  },
  {
    q: "Does Afterkey pay my subcontractors?",
    a: "Yes, once a sub links a bank. When a homeowner pays for a repair, the sub’s share goes straight to the sub’s bank and the rest, your markup included, to yours. A sub who hasn’t linked a bank yet stays with you to pay the way you do today, and Afterkey keeps his invoice on the record.",
  },
  {
    q: "Does Afterkey integrate with Buildertrend, JobTread or Procore?",
    a: "Not with a direct sync today. Builders bring their homes in with a spreadsheet import (up to 1,000 homes at once, exported from whatever they use during construction) and are usually set up the same day. Afterkey starts where construction software stops: after closing, for the life of the home.",
  },
  {
    q: "Does Afterkey give homeowners a home binder or handoff packet?",
    a: "Yes. Every home has a digital binder the homeowner can open any time: appliances and systems with model numbers and warranty dates, manuals and documents, the maintenance schedule, and who to call for each trade. The builder can also print a branded handoff packet for closing with the same information.",
  },
  {
    q: "Does Afterkey register appliances with the manufacturer?",
    a: "Afterkey keeps the list and your team or your sub fills in the form. Every appliance in the home’s binder goes on one registration list with its model number, serial number, install date and the home’s address ready to copy, and a link to the manufacturer’s page where we have one. By default heating, cooling and water heaters go to the sub you have on file for them, by a link with no login. Your team keeps the rest, and you can change who does any of them. Reminders go out while items are still open, and the confirmation number and proof are saved in the homeowner’s binder. Registering doesn’t guarantee coverage; the manufacturer’s own terms decide that.",
  },
  {
    q: "Can homeowners report a problem by scanning a QR code?",
    a: "Yes. Builders print QR stickers for each home, six to a page, and put them by the water heater, electrical panel, sinks and garage; the same code is on the handoff packet. The homeowner scans one with their phone camera to report a problem with a photo or open their home binder. Anyone else who scans it, like a guest or a later owner, only sees the builder’s name and phone number. The codes never expire.",
  },
  {
    q: "How does the sub get into the home?",
    a: "Every request asks the homeowner whether someone will be home, whether it’s OK to come in if no one is, about pets, and for any gate, lockbox or alarm code. Homeowners can save their answers once and change them for a single visit. The assigned sub sees them on the job page while the job is open; codes are never sent by email or text, and the sub stops seeing them once the job is closed. The builder can see and edit them on the home’s page.",
  },
  {
    q: "Can Afterkey help me get Google reviews?",
    a: "Yes. Add your Google review link in settings, and after every finished job every homeowner sees a button to review you on Google. Google doesn’t allow asking only happy customers, so everyone is asked the same way, whatever rating they gave the job, and nothing is offered in return for a review.",
  },
  {
    q: "What happens when one of my homes is sold?",
    a: "You change the homeowner on the home in one step. The previous owner’s login loses access right away and any card or bank account saved on the home is removed. You can invite the new owner in the same step, and they start with a clean portal: the binder, maintenance schedule and documents you share, but none of the previous owner’s requests or messages. You keep the full history.",
  },
  {
    q: "Do scheduled visits show up in Google or Apple Calendar?",
    a: "Yes. Homeowners add each scheduled visit to Google or Apple Calendar in one tap, and the builder can subscribe to a calendar feed of every scheduled visit. Homeowners also get a reminder the night before.",
  },
  {
    q: "Does Afterkey work for townhomes, condos or commercial buildings?",
    a: "Afterkey is built for single-family homes and residential remodels, where each home has its own homeowner and warranty dates. Townhome and condo builders can set up each unit as its own home today. Shared common areas and building-level warranties for multifamily or commercial projects aren’t modeled.",
  },
  {
    q: "Can I export my data?",
    a: "Yes, any time and free. One download holds every record as a spreadsheet plus every photo and document, organized by home. Closing an account is self-serve, and a closed account can be reopened within 90 days.",
  },
  {
    q: "Can I cancel Afterkey at any time?",
    a: "Yes. Afterkey is month-to-month with no contracts and no termination fees. New accounts start with a 30-day free trial: close your account from Billing before day 31 and your subscription is never charged. Cancel after that and your account works until the end of the month you’ve paid for; that month isn’t refunded. Your rate is locked for 24 months from your first charge; after that, any increase requires 60 days’ notice, takes effect at your next billing cycle, and is never applied mid-term or retroactively.",
  },
];

/**
 * Written for the buyer of a new home, not the builder. Used on
 * /for-homeowners and /welcome, where the builder's name stands in.
 */
export const homeownerFaqs: Faq[] = [
  {
    q: "How do I know my request was received?",
    a: "The portal shows it the moment you send it, and you get a confirmation email. From there you can see that it was assigned to the trade, when they’re coming, and their photos when it’s done, without calling anyone to ask.",
  },
  {
    q: "What if something goes wrong at night or on a weekend?",
    a: "Submit it anyway. It goes to your builder and the trade the moment you send it, and the screen tells you what happens next and when to expect an answer. Mark it urgent if it can’t wait. If anything is dangerous, like a gas smell, a fire, or water you can’t stop, shut off what you safely can and call for help first.",
  },
  {
    q: "Can I be charged for a repair without agreeing to it?",
    a: "No. Every request is classified warranty or billable when you submit it. If it is billable, you see the price in your portal and approve it before any work is charged; approving puts a card or bank account on file but charges nothing. When the work is done you get a completion notice: approve it and the saved method is charged, or report a problem and nothing is. If you do neither, the charge goes through after your builder’s review window — 24 hours by default. The amount can never exceed what you approved.",
  },
  {
    q: "Who shows up to do the work?",
    a: "The same trades your builder uses — the plumber, electrician, or HVAC company who already know the house. Your request goes to them the moment you submit it; you and the sub talk directly in the portal to schedule it, and they post status and photos as they go. Your builder sees every step.",
  },
  {
    q: "Do I need an app?",
    a: "No. The portal runs in a web browser on any phone, tablet, or computer. Your builder sends you a link; you sign in and everything about your home is there.",
  },
  {
    q: "What if I forget my password?",
    a: "Ask for a sign-in code instead. You’re emailed a code; type it in, or tap the link in the email, and you’re signed in. No password needed.",
  },
  {
    q: "How does the pro get in if I’m not home?",
    a: "Every request asks whether someone will be home or it’s OK to come in, about pets, and for any gate or lockbox code. You can save your answers once and change them for a single visit. Only your builder and the pro on the job see your codes, and the pro only while the job is open. They’re never sent by email or text.",
  },
];

/** Pricing-specific FAQs, shown on /pricing. */
export const pricingFaqs: Faq[] = [
  {
    q: "What counts toward my plan?",
    a: "Active homes, and nothing else. An active home is one you are actively serving on the platform, and it counts the same whether it is six months old or six years old. Archived homes are free and don’t count: they are read-only, keep their full history, and can be reactivated any time. Team members and subcontractors never count; every plan includes unlimited of both.",
  },
  {
    q: "Can I change plans?",
    a: "Yes, any time from Billing. An upgrade starts right away, and you pay the difference for the days left in the month you’ve already paid for; you see the amount before you confirm. A downgrade starts with your next bill, as long as your active homes fit the smaller plan.",
  },
  {
    q: `What if I have more than ${pricing.customAbove} active homes?`,
    a: `Above ${pricing.customAbove} active homes, we set up a custom plan with you. Book a call or send a note from the contact page.`,
  },
  {
    q: "Are there per-user fees?",
    a: "Never. Unlimited team members and unlimited subcontractors are included on every plan. Your headcount does not change your bill.",
  },
  {
    q: "How does AI billing work?",
    a: "AI is an optional monthly plan with credits included: Starter is $49 a month for 2,000 credits, Growth $149 for 7,500, and Scale $399 for 25,000, with custom plans for bigger builders. Credits follow the work: reading a manual usually takes 40 to 80, and building and checking a typical home’s maintenance schedule about 200. Matching a home’s appliances to the verified library is free and uses none. Over your AI plan, credits are $3 per 100, up to a monthly cap you set (default $50), with alerts at 80%, 100% and the cap. Upgrades start right away; downgrades start next month. Without a plan you get 100 free credits a month, about one manual read.",
  },
  {
    q: "Does Afterkey take a cut of homeowner payments?",
    a: "No — there is no platform fee on homeowner payments. When homeowners pay a repair invoice through Afterkey, you pay only processing, at our published flat rates: 1.25% for bank (ACH) payments and 3.5% plus 30¢ for cards. Those are Afterkey’s all-in rates and include every Stripe processing and payout fee; bank is listed first everywhere because it is the cheaper rail. You choose whether the homeowner’s displayed price includes processing or your margin absorbs it. If you do not process homeowner payments through Afterkey, there is nothing to pay.",
  },
  {
    q: "Does Afterkey set or cap my markup on repairs?",
    a: "No. The markup on a paid repair is yours, whatever your market carries. Afterkey never sets it, caps it, or takes a percentage of it. Paid repairs settle to your account with your markup on them.",
  },
  {
    q: "Is there a contract?",
    a: "No. Month-to-month, cancel anytime, no termination fees. There is one simple monthly bill and nothing to commit to up front.",
  },
  {
    q: "Can prices go up after I sign up?",
    a: "Not for the first 24 months: your rate is locked from your first charge. After that, any increase comes with 60 days’ notice and applies only at your next billing cycle. Increases are never applied mid-term and never retroactively. Plans are published on this page rather than quoted, so you can always see exactly what your plan costs.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Every new account gets 30 days free. You put a card on file at signup, and nothing is charged for your plan until day 31. You use Afterkey on your real homes and subs from day one, and we email you 7 days and 1 day before the trial ends. To stop, close your account from Billing before day 31 and you pay nothing. Your first charge is the day your trial ends, for a full month. After that, it’s the same day each month. Texting ($29 a month) and paid AI plans aren’t part of the trial; they bill at their normal price if you turn them on.",
  },
];

/* ------------------------------------------------------------------ */
/* Use cases — supporting content, one primary keyword each            */
/* ------------------------------------------------------------------ */

export type UseCase = {
  slug: string;
  icon: LucideIcon;
  accent: Accent;
  navLabel: string;
  title: string;
  /** The <h1>. */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** The quotable definition paragraph, directly under the h1. */
  lede: string;
  problem: { title: string; points: string[] };
  solution: { title: string; points: { title: string; description: string }[] };
  faqs: Faq[];
  /** A real screen for the page, by name (src/components/site/Screens.tsx). */
  screen: "paid" | "price" | "callback" | "subJob" | "services" | "maintenance";
};

export const useCases: UseCase[] = [
  {
    slug: "home-service-business",
    icon: Wallet,
    accent: "brand",
    navLabel: "Earning after closing",
    title: "Making money from homes you’ve finished",
    h1: "How home builders make money after closing",
    metaTitle: "How Home Builders Make Money After Closing",
    metaDescription:
      "The house keeps needing work after you hand over the keys. How builders and remodelers can run those jobs through their own subs, with a markup on each one.",
    lede: "The simplest way for a home builder to earn after closing is to take on the paid jobs the house keeps needing. The homeowner asks you, your own sub does the work, and your markup goes on top of his price. Afterkey is the software that runs those jobs under your name.",
    screen: "paid",
    problem: {
      title: "Where that money goes now",
      points: [
        "The homeowner searches online for a handyman, and you never hear about the job.",
        "They call you, you send your electrician, and he bills them direct. You set it all up for free.",
        "Nobody in your office has time to schedule, chase and collect on a $400 job.",
        "When they’re ready to finish the basement, they call whoever has been in the house lately.",
      ],
    },
    solution: {
      title: "How it runs on Afterkey",
      points: [
        {
          title: "The homeowner asks in one place",
          description:
            "Your portal carries your name, logo and colors. They can describe a job, or pick a service you’ve listed with a price on it.",
        },
        {
          title: "Your sub gets it right away",
          description:
            "The request goes straight to your sub for that trade, with the address, the photos and the homeowner’s number. He opens it from a link, with no app and no login.",
        },
        {
          title: "Your markup is in the price",
          description:
            "The sub quotes the job and your markup goes on top. The homeowner sees one price for paying by bank and one for paying by card, and approves it before any work happens.",
        },
        {
          title: "The payment splits by itself",
          description:
            "They’re charged after the work is done. The sub’s share goes to his bank once he’s linked it, and the rest goes to you. You don’t send an invoice or write a check.",
        },
        {
          title: "Reminders bring in the next job",
          description:
            "When the furnace is due for service, the homeowner hears from you and can answer “Yes, handle it for me.”",
        },
        {
          title: "You’re still there for the big one",
          description:
            "A homeowner who asks you about the gutters knows where to ask about the addition.",
        },
      ],
    },
    faqs: [
      {
        q: "How much can a builder make on small jobs after closing?",
        a: `It depends on how many homes you’ve finished, how often they ask, and the markup you set. As an example, not a promise: ${earningsExample.homes} finished homes, ${earningsExample.jobsPerHome} paid jobs a year at each, and a $${earningsExample.markup} markup on each job comes to $${earningsExample.yearly.toLocaleString("en-US")} a year after your subs are paid. Afterkey’s plan for up to ${earningsExample.planHomes} homes is $${earningsExample.planPrice} a month, or $${earningsExample.afterkeyYearly.toLocaleString("en-US")} a year, which leaves $${earningsExample.left.toLocaleString("en-US")}.`,
      },
      {
        q: "What kinds of jobs work best?",
        a: "The ones your subs already do: outlets and fixtures, plumbing repairs, gutter cleaning, HVAC service, drywall and paint touch-ups, a fence gate that sags. Anything outside your warranty that a homeowner would otherwise look for online.",
      },
      {
        q: "Do I need to hire anyone?",
        a: "No. The work goes to the subs you already use, and Afterkey handles the scheduling, reminders and payment. Your plan includes unlimited subs and team members.",
      },
      {
        q: "Does this work for remodelers?",
        a: "Yes. A remodeler hands a homeowner the keys at the end of every job, and that house keeps needing work too. Add the home, and the homeowner gets the same portal under your name.",
      },
      {
        q: "Do I need a license for repair and maintenance work?",
        a: "Rules for home improvement work differ by state, and sometimes by county or city, and a new-home builder’s license doesn’t always cover it. Check what applies where you work, and make sure your insurance and your subs’ insurance cover the jobs you take on.",
      },
    ],
  },
  {
    slug: "repairs-after-warranty",
    icon: FileClock,
    accent: "brand",
    navLabel: "Repairs after the warranty",
    title: "Charging for repairs after the warranty",
    h1: "Charging for repairs after the warranty ends",
    metaTitle: "Charging for Repairs After the Builder Warranty Ends",
    metaDescription:
      "When a repair is no longer yours to cover, it’s a paid job. How builders and remodelers can price it, get it approved first, and keep warranty work free.",
    lede: "Once a repair is outside your warranty, it’s a paid job like any other: your sub’s price, plus your markup, approved by the homeowner before the work starts. The hard part is having that conversation without a fight. Afterkey marks each request warranty or billable when it comes in, and the homeowner sees the price before anything happens.",
    screen: "price",
    problem: {
      title: "Why builders end up doing it for free",
      points: [
        "Nobody checked the warranty date until the sub was already in the driveway.",
        "You didn’t want to argue over $200, so you ate it. Then the next one was $600.",
        "The homeowner heard about the cost after the work was done.",
        "The sub billed them direct, and you spent an hour setting it up.",
      ],
    },
    solution: {
      title: "How it runs on Afterkey",
      points: [
        {
          title: "It’s marked when it comes in",
          description:
            "Each request is marked warranty or billable from the dates you put on the home, including any longer coverage by trade. If there’s no date on file, it counts as warranty, so nobody gets a surprise.",
        },
        {
          title: "You make the call",
          description:
            "If your sub gets there and finds a hose bib somebody left open all winter, he can flag it. He can’t change it. You decide, and the homeowner is told.",
        },
        {
          title: "The price comes before the work",
          description:
            "The sub quotes it, your markup goes on, and the homeowner approves it in your portal. Their card or bank account goes on file, and nothing is charged yet.",
        },
        {
          title: "Never more than they approved",
          description:
            "If the job turns out to be bigger, they get a new price to approve first. They’re charged when the work is done and the photos are in.",
        },
        {
          title: "Warranty work stays free",
          description:
            "A warranty repair goes to the sub the same way, and the homeowner never pays for it.",
        },
      ],
    },
    faqs: [
      {
        q: "Can a builder charge for repairs after the warranty expires?",
        a: "In general, yes. Work that isn’t covered by your warranty is a new job, and you can price it like one. What you still owe depends on your written warranty and your state’s law, and some states give homeowners longer coverage for structural or hidden defects. If a repair could fall into that group, check with your attorney before you charge for it.",
      },
      {
        q: "How much markup should a builder put on a repair?",
        a: "That’s up to you, and Afterkey never sets it. Start from what it costs you to stand behind the job, then look at what homeowners near you pay for the same work.",
      },
      {
        q: "What if the homeowner says it should be covered?",
        a: "The request has the warranty date, the photos and every message on it, so you’re both looking at the same thing. You can switch a request between warranty and billable yourself at any time, and the homeowner is told when you do.",
      },
      {
        q: "Who gets paid, and when?",
        a: "The homeowner’s saved card or bank account is charged after they approve the finished job, or after your review window passes, which is 24 hours unless you change it. The sub’s share goes to his bank once he’s linked it, and the rest goes to you, less processing if you’ve chosen to cover that yourself.",
      },
    ],
  },
  {
    slug: "warranty-service-requests",
    screen: "callback",
    icon: ClipboardCheck,
    accent: "brand",
    navLabel: "Warranty callbacks",
    title: "Managing warranty callbacks",
    h1: "Warranty callbacks that don’t run through your phone",
    metaTitle: "Punch List & Service Request Software for Home Builders",
    metaDescription:
      "Track every warranty request, punch list item, and service call in one queue with SLA clocks, automated reminders, and photo documentation. See pricing.",
    lede: "Afterkey is punch list and service request software for home builders. A callback goes from the homeowner straight to the sub for that trade, with photos and a deadline. If he goes quiet, he gets reminded, and then you hear about it. Everything stays on the home’s record.",
    problem: {
      title: "What callbacks look like without it",
      points: [
        "Requests arrive by text, voicemail, and email, and the only queue is somebody’s memory.",
        "Nobody knows which requests are stale until a homeowner escalates.",
        "The sub says they called; the homeowner says nobody came. There is no record either way.",
        "Punch list items from the walkthrough live on paper and never make it into the warranty system.",
        "When a dispute reaches a lawyer, you are reconstructing a timeline from your text messages.",
      ],
    },
    solution: {
      title: "How it runs on Afterkey",
      points: [
        {
          title: "One queue, with a clock on every request",
          description:
            "Homeowners submit through their portal with photos attached. Each request carries an SLA target so you can see what is on time and what is slipping before anyone has to chase you.",
        },
        {
          title: "Automated reminders that do the chasing",
          description:
            "The sub hears before his response deadline and every few hours after he misses it; you are escalated when it is missed. Email notifications are included free and are never metered.",
        },
        {
          title: "Photos on both ends",
          description:
            "The homeowner documents the problem; the subcontractor documents the fix. Both attach to the same request.",
        },
        {
          title: "After hours, sent anyway",
          description:
            "A request submitted at 10pm goes to the sub at 10pm. With your after-hours setting on (the default), urgent ones start their response clock right away; normal ones are queued for your next opening.",
        },
        {
          title: "Warranty or billable, decided before the argument",
          description:
            "Every request is classified when it comes in, from the home’s warranty dates. When the “leak” turns out to be a hose bib left open, the sub flags it and you decide. Nothing billable is charged until the homeowner approves the price, so warranty stays warranty and billable gets billed.",
        },
        {
          title: "A record that outlives the argument",
          description:
            "Every request, dispatch, and completion is timestamped on the home’s permanent record — which is exactly what you want when a claim surfaces two years later.",
        },
      ],
    },
    faqs: [
      {
        q: "Can Afterkey handle punch list items as well as warranty requests?",
        a: "Yes. Punch list items from a final walkthrough and warranty requests after closing are both service requests in Afterkey. They go into the same queue, get assigned to the same subcontractor roster, and produce the same timestamped record, so closeout work and post-closing work live in one system.",
      },
      {
        q: "What is SLA tracking in a warranty context?",
        a: "An SLA is the response target you set per priority — for example, acknowledge an urgent request within two hours and schedule it within four, or acknowledge a normal one within two days. Afterkey attaches those clocks to each request, reminds the sub before the acknowledge deadline and every few hours after it is missed, and escalates to you once it is. The targets are goals you set, not guarantees.",
      },
      {
        q: "Do homeowners need an app to submit a request?",
        a: "No. The homeowner portal runs in a browser on any phone. Homeowners submit a request with photos, track its status, and message the builder without downloading anything.",
      },
    ],
  },
  {
    slug: "subcontractor-management",
    screen: "subJob",
    icon: HardHat,
    accent: "amber",
    navLabel: "Subcontractor management",
    title: "Subcontractor management and compliance",
    h1: "Subcontractor management software for home builders",
    metaTitle: "Subcontractor Management Software for Home Builders",
    metaDescription:
      "Dispatch subs by trade, track day-of arrival, rate performance, and gate assignments on current insurance and licenses. See how Afterkey protects builders.",
    lede: "Afterkey is subcontractor management software for residential home builders. It dispatches work to your existing subcontractor roster by trade, tracks day-of arrival and completion, rates performance across every home, and blocks or logs any assignment to a sub whose insurance or license has lapsed.",
    problem: {
      title: "Where sub dispatch breaks down",
      points: [
        "You find out a sub never showed up when the homeowner calls to ask where they are.",
        "The same trade generates callbacks on home after home and nobody connects the pattern.",
        "Certificates of insurance sit in an inbox, and nobody notices the expiration until a claim.",
        "You have no idea what a given trade actually costs you across a year of warranty work.",
        "Dispatch happens by text, so there is no record of what you asked for or when.",
      ],
    },
    solution: {
      title: "How it runs on Afterkey",
      points: [
        {
          title: "Assign by trade, with the history attached",
          description:
            "Route a request to the right trade and the right sub in one step. They arrive knowing the home, the issue, and what has been tried before. You stop being the relay and still bill the job when it’s billable.",
        },
        {
          title: "Day-of arrival tracking",
          description:
            "The sub confirms the visit and taps “on my way” or “running late”; the homeowner sees it, and you are escalated if he goes quiet — before the homeowner asks you for a status update.",
        },
        {
          title: "Compliance, tracked and flagged",
          description:
            "Define the documents you require — general liability, workers’ comp, auto, trade license, W-9 — across the board or per trade, with instructions. Subs upload them, you approve with an expiration date, and both of you are alerted on a countdown before anything lapses. A red “Action needed” flag sits on the sub list until it’s fixed, and when you dispatch a sub whose paperwork is missing or expired, Afterkey stops you to acknowledge it and logs the override.",
        },
        {
          title: "Ratings and cost intelligence",
          description:
            "Rate performance job by job and see what each trade and each sub costs you per job, and what each home has cost and earned — the numbers you want before renegotiating a rate or dropping a sub.",
        },
      ],
    },
    faqs: [
      {
        q: "Does Afterkey help me find new subcontractors?",
        a: "No. Afterkey is not a marketplace, network, or contractor directory and does not supply leads for new trades. It manages the subcontractors you have already vetted and added to your own roster.",
      },
      {
        q: "What happens if I need to dispatch a sub whose insurance expired?",
        a: "When you create the request yourself, Afterkey stops and shows you which required documents are missing or expired, and makes you acknowledge it before the job goes out — emergencies are not blocked, and the override is recorded on the request. Requests homeowners submit go straight to the sub assigned to that trade, so the expiration alerts (30, 14, 7, 3, 1, and 0 days, and on lapse) and the “Action needed” flag on your sub list are how you keep that roster current.",
      },
      {
        q: "Do subcontractors pay to use Afterkey?",
        a: "No. Subcontractors use Afterkey free, and every builder plan includes unlimited subcontractors. Adding trades never increases your bill.",
      },
    ],
  },
  {
    slug: "homeowner-portal",
    screen: "services",
    icon: Users,
    accent: "emerald",
    navLabel: "Homeowner portal",
    title: "The homeowner portal",
    h1: "A builder homeowner portal your buyers will actually use",
    metaTitle: "Homeowner Portal Software for Builders",
    metaDescription:
      "Give buyers a browser-based portal to submit requests, track status, message you, and see their home’s maintenance schedule and service history.",
    lede: "Afterkey gives every home you build a homeowner portal: a browser-based place where your buyer submits warranty requests with photos, tracks each one through to completion, messages you directly, and sees the maintenance schedule and full service history for their home. There is no app to download.",
    problem: {
      title: "What happens when buyers have nowhere to go but your cell",
      points: [
        "Every question — routine or urgent — arrives as a text to your personal phone.",
        "Homeowners call again because they have no way to see whether anything is happening.",
        "Requests get lost between a voicemail and a note in a truck.",
        "The documents you handed over at closing are gone within a year.",
        "A buyer who feels ignored writes the review that costs you the next three referrals.",
      ],
    },
    solution: {
      title: "How it runs on Afterkey",
      points: [
        {
          title: "Requests come in structured, with photos",
          description:
            "The homeowner describes the problem and attaches photos in the portal, so you are triaging real information rather than decoding a voicemail.",
        },
        {
          title: "Status they can check themselves",
          description:
            "They see that the request was received, who it was assigned to, and when the sub is coming — which removes most of the follow-up calls entirely.",
        },
        {
          title: "Messaging in one thread",
          description:
            "Conversation stays attached to the request instead of scattering across texts, email, and voicemail.",
        },
        {
          title: "The maintenance schedule and full history",
          description:
            "Their home’s maintenance schedule, documents, warranties, and every request ever made — in one place that stays useful for years and keeps your name on it.",
        },
        {
          title: "No surprise bills",
          description:
            "Warranty work is never charged. For anything billable, they see the price and approve it before anyone is charged, with a card or bank account on file, and they can approve the finished job or report a problem before the charge goes through.",
        },
      ],
    },
    faqs: [
      {
        q: "Do homeowners have to download an app?",
        a: "No. The Afterkey homeowner portal runs in a web browser on any phone, tablet, or computer. Homeowners sign in and use it without installing anything.",
      },
      {
        q: "Does the homeowner portal cost extra?",
        a: "No. The homeowner portal is included for every active home on every plan. There is no separate charge to the builder or the homeowner for portal access.",
      },
      {
        q: "Can homeowners see my subcontractor pricing?",
        a: "No. Homeowners see their own requests, status, messages, maintenance schedule, and service history. Subcontractor costs, ratings, and cost intelligence are private to the builder and are never exposed to homeowners.",
      },
    ],
  },
  {
    slug: "home-maintenance-reminders",
    screen: "maintenance",
    icon: CalendarClock,
    accent: "violet",
    navLabel: "Maintenance reminders",
    title: "Maintenance reminders that bring in work",
    h1: "Home maintenance reminder software for builders",
    metaTitle: "Home Maintenance Reminder Software for Home Builders",
    metaDescription:
      "Afterkey builds each home’s maintenance schedule from its own documents, cites every source, and reminds homeowners automatically. See how it works.",
    lede: "Afterkey is home maintenance reminder software for residential home builders. It reads a home’s own manuals, drafts a maintenance schedule for you to check, and shows the source on every line. Then it reminds the homeowner when something is due, and they can hand the job to you.",
    problem: {
      title: "Why builders stop giving homeowners maintenance guidance",
      points: [
        "Building a real schedule means reading every manual in the house, per house.",
        "A generic “change your filters” checklist is not worth handing to a buyer.",
        "Nobody remembers to send the reminder six months after closing.",
        "Deferred maintenance turns into a callback the builder ends up eating.",
        "Homeowners lose the paper binder within a year.",
      ],
    },
    solution: {
      title: "How it runs on Afterkey",
      points: [
        {
          title: "The schedule builds itself from the home’s documents",
          description:
            "Upload the manuals, spec sheets, and invoices you already have. Afterkey proposes a maintenance schedule for the actual equipment in that home.",
        },
        {
          title: "Every line shows where it came from",
          description:
            "Every line cites the document you uploaded or the verified library entry it came from. An appliance with neither is marked “needs source” until you upload its manual.",
        },
        {
          title: "You review before a homeowner sees it",
          description:
            "The AI proposes a list; you drop what you don’t want, edit any interval, and save. Nothing reaches a homeowner until you do.",
        },
        {
          title: "Reminders go out on their own",
          description:
            "Once confirmed, the schedule sends its own reminders by email, and by text with the SMS add-on. Turn on the offer for a reminder and the homeowner can answer “Yes, handle it for me.” If you set a price, they see it and put a card or bank account on file before your sub gets the job. If you didn’t, they get a price to approve first. The card or bank account is charged after the work is done.",
        },
        {
          title: "It gets cheaper the more it is used",
          description:
            "The appliance library is shared across every builder on Afterkey and verified by the Afterkey team or the supplier. Once a model has a verified entry, every home with that model gets the schedule instantly and free.",
        },
      ],
    },
    faqs: [
      {
        q: "Does the AI make up maintenance intervals?",
        a: "It marks the appliance “needs source” instead of filling in an interval. Every maintenance line comes from a document uploaded for that home or a verified entry in Afterkey’s appliance library, and cites it. The AI is told to leave out anything the document does not state. The builder reviews the proposed list and saves what belongs before it reaches a homeowner.",
      },
      {
        q: "What does the AI cost?",
        a: "AI runs on a monthly plan with credits included: Starter $49 for 2,000 credits, Growth $149 for 7,500, Scale $399 for 25,000, or a custom plan. Reading a manual usually takes 40 to 80 credits, and building and checking a typical home’s maintenance schedule about 200. Matching appliances to the verified library is free and uses no credits. Beyond your plan, credits are $3 per 100 up to a monthly cap you set (default $50). Without a plan, you get 100 free credits a month.",
      },
      {
        q: "Can homeowners see the maintenance schedule themselves?",
        a: "Yes. The saved schedule appears in the homeowner portal alongside their service history, each line with its source link.",
      },
    ],
  },
];

/** Named `find…` rather than `use…` so it isn't mistaken for a React hook. */
export const findUseCase = (slug: string) =>
  useCases.find((u) => u.slug === slug);
