import type { Faq } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Problem pages (/problems/[slug])                                    */
/*                                                                     */
/* One builder problem per page. Order matters: the problem, then       */
/* Afterkey, then what it takes to do the same thing by hand (Joe, Dec  */
/* 22 2026: don't hand over the fix before showing the product). Keep   */
/* it short: one idea per screen on a phone. Callbacks only. Chats are  */
/* made-up examples and are labelled as examples on the page.           */
/* ------------------------------------------------------------------ */

export type ChatLine =
  | { kind: "message"; from: string; to?: string; text: string; right?: boolean }
  | { kind: "time"; text: string }
  | { kind: "status"; text: string };

export type Chat = { title: string; lines: ChatLine[]; total: string };

export type ProblemPage = {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  before: Chat;
  product: {
    title: string;
    points: { title: string; body: string }[];
    chat: Chat;
  };
  /** Third-party figure, always shown with the name of who published it. */
  cost: {
    title: string;
    figures: { value: string; label: string }[];
    body: string;
    sourceLabel: string;
    sourceHref: string;
  };
  byHand: {
    title: string;
    items: { title: string; body: string }[];
    close: string;
  };
  faqs: Faq[];
};

export const problemPages: ProblemPage[] = [
  {
    slug: "middleman-between-homeowners-and-subs",
    navLabel: "Stop playing middleman",
    metaTitle: "Stop Playing Middleman Between Homeowners and Subs",
    metaDescription:
      "Homeowners text you, you text the sub, he can’t make it, and you apologize. How builders and remodelers get out of the middle of callback scheduling.",
    h1: "Stop playing middleman between homeowners and subs",
    lede: "The homeowner texts you. You text the sub. He misses the appointment, and you’re the one apologizing.",
    before: {
      title: "Your phone, one dripping shower",
      lines: [
        { kind: "time", text: "Monday, 7:52 PM" },
        { kind: "message", from: "Homeowner", text: "The shower won’t stop dripping." },
        { kind: "message", from: "You", to: "Plumber", text: "Can you get there this week?", right: true },
        { kind: "message", from: "Plumber", text: "Thursday, or Friday morning." },
        { kind: "message", from: "You", to: "Homeowner", text: "Thursday, or Friday morning?", right: true },
        { kind: "message", from: "Homeowner", text: "Friday, but only after 3." },
        { kind: "message", from: "You", to: "Plumber", text: "Can you do Friday after 3?", right: true },
        { kind: "time", text: "Friday, 4:20 PM" },
        { kind: "message", from: "Homeowner", text: "I left work early. Nobody’s here." },
        { kind: "message", from: "You", to: "Homeowner", text: "I’m so sorry.", right: true },
      ],
      total: "Eight texts, and the shower still drips.",
    },
    product: {
      title: "With Afterkey, they work it out with each other",
      points: [
        {
          title: "She sends the request, with a photo.",
          body: "It goes through a portal with your company’s name on it, straight to the plumber.",
        },
        {
          title: "They pick the time together.",
          body: "You can read every message. You don’t have to send any.",
        },
        {
          title: "Running late? He tells her.",
          body: "He taps one button and she sees it. You’re not the one saying sorry.",
        },
        {
          title: "If he goes quiet, he gets reminders.",
          body: "If he still doesn’t answer, it comes back to you so you can step in.",
        },
      ],
      chat: {
        title: "The same shower, in Afterkey",
        lines: [
          { kind: "time", text: "Monday, 7:52 PM" },
          { kind: "message", from: "Homeowner", text: "The shower won’t stop dripping. Photo attached." },
          { kind: "message", from: "Plumber", text: "I can do Friday morning, or after 3.", right: true },
          { kind: "message", from: "Homeowner", text: "After 3 is perfect." },
          { kind: "time", text: "Friday, 2:50 PM" },
          { kind: "status", text: "Plumber is running late" },
        ],
        total: "Texts from you: zero.",
      },
    },
    cost: {
      title: "It adds up fast",
      figures: [
        { value: "63", label: "emails" },
        { value: "35", label: "phone calls" },
      ],
      body: "That’s one home in its first year, on average, according to ProHome, a company that runs warranty service for builders.",
      sourceLabel: "Read their article",
      sourceHref:
        "https://prohome.com/blog/real-cost-managing-builder-warranty-in-house/",
    },
    byHand: {
      title: "What it takes to do this by hand",
      items: [
        {
          title: "Get every request in one place.",
          body: "Then move over the ones that still land on your cell.",
        },
        {
          title: "Get a photo and the room.",
          body: "Then ask again when all you get is “it’s leaking.”",
        },
        {
          title: "Put the sub and the homeowner in touch.",
          body: "Then check that they actually talked.",
        },
        {
          title: "Give him a deadline to call her.",
          body: "Then remember to look at noon, and chase him if he didn’t.",
        },
        {
          title: "Get him to tell her when he’s late.",
          body: "Then apologize when he forgets.",
        },
      ],
      close:
        "Now do that on every callback, for every house that still has your number.",
    },
    faqs: [
      {
        q: "If they talk directly, do I lose control?",
        a: "No. The whole conversation is in one thread that you can read, and you can step in any time. Every callback stays on the record for that house, with the photos and the times.",
      },
      {
        q: "What if the sub never answers?",
        a: "Each request has a response clock you set. Afterkey reminds the sub before the deadline and again after he misses it, then sends it back to you. The clock is a target you choose, not a guarantee that he’ll show up.",
      },
      {
        q: "Does anyone need to download an app?",
        a: "No. The homeowner portal opens in a web browser. Your subs open each job from a link, with no login.",
      },
      {
        q: "Does it work for remodelers?",
        a: "Yes. Past clients call remodelers with the same callbacks, and requests, scheduling and reminders work the same way.",
      },
    ],
  },
];

export const findProblemPage = (slug: string) =>
  problemPages.find((p) => p.slug === slug);
