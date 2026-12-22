import type { Faq } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Problem pages (/problems/[slug])                                    */
/*                                                                     */
/* One builder problem per page, written so it helps even if the       */
/* reader never buys software. Callbacks only (owner decision, Nov 22  */
/* 2026). Message threads are made-up examples and are labelled as     */
/* examples on the page: never present them as a real customer.        */
/* ------------------------------------------------------------------ */

export type ThreadLine = {
  when: string;
  from: string;
  to: string;
  text: string;
  /** True when `text` describes an action instead of quoting a message. */
  action?: boolean;
};

export type Thread = {
  title: string;
  lines: ThreadLine[];
  total: string;
};

export type ProblemPage = {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  before: Thread;
  why: { title: string; paragraphs: string[] };
  /** Third-party figure, always shown with the name of who published it. */
  source: { text: string; label: string; href: string };
  steps: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  worry: { title: string; paragraphs: string[] };
  after: Thread;
  product: { title: string; intro: string; points: string[] };
  faqs: Faq[];
};

export const problemPages: ProblemPage[] = [
  {
    slug: "middleman-between-homeowners-and-subs",
    navLabel: "Stop playing middleman",
    metaTitle: "Stop Playing Middleman Between Homeowners and Subs",
    metaDescription:
      "Homeowners text you, you text the sub, he can’t make it, and you apologize. How builders and remodelers get out of the middle of callback scheduling.",
    h1: "How to stop playing middleman between homeowners and subs",
    lede: "A homeowner texts you about a dripping shower. By Friday you’ve carried every message between her and the plumber, and you’re apologizing for an appointment somebody else missed.",
    before: {
      title: "One dripping shower, on your phone",
      lines: [
        {
          when: "Mon 7:52 PM",
          from: "Homeowner",
          to: "You",
          text: "Hi! The shower in our bathroom won’t stop dripping. Can someone come look at it?",
        },
        {
          when: "Mon 8:05 PM",
          from: "You",
          to: "Plumber",
          text: "Can you get over there this week? Shower’s dripping.",
        },
        {
          when: "Tue 6:40 AM",
          from: "Plumber",
          to: "You",
          text: "Thursday, or Friday morning.",
        },
        {
          when: "Tue 6:52 AM",
          from: "You",
          to: "Homeowner",
          text: "Would Thursday or Friday morning work?",
        },
        {
          when: "Tue 12:15 PM",
          from: "Homeowner",
          to: "You",
          text: "I work Thursday. Friday I’m only home after 3.",
        },
        {
          when: "Tue 12:31 PM",
          from: "You",
          to: "Plumber",
          text: "Any chance you can do Friday after 3?",
        },
        {
          when: "Tue 5:48 PM",
          from: "Plumber",
          to: "You",
          text: "Yeah, I’ll make it work.",
        },
        {
          when: "Tue 5:50 PM",
          from: "You",
          to: "Homeowner",
          text: "He’ll be there Friday at 3.",
        },
        {
          when: "Fri 4:20 PM",
          from: "Homeowner",
          to: "You",
          text: "I left work early for this. Nobody’s here.",
        },
        {
          when: "Fri 4:22 PM",
          from: "You",
          to: "Homeowner",
          text: "I’m so sorry. Let me find out what happened.",
        },
      ],
      total:
        "Ten messages. Every one of them went through you, and the shower is still dripping.",
    },
    why: {
      title: "Why it always lands on you",
      paragraphs: [
        "Your homeowner has one number, and it’s yours. Your sub has one contact on that job, and it’s you. So every date, every change and every excuse goes through the busiest person in the conversation.",
        "The apology is the worst part. The sub missed the appointment, but the homeowner hired you, so your name takes the hit.",
      ],
    },
    source: {
      text: "ProHome, a company that runs warranty service for builders, puts the average home at 63 emails and 35 phone calls in its first year. That’s 98 times somebody has to stop what they’re doing.",
      label: "ProHome’s article",
      href: "https://prohome.com/blog/real-cost-managing-builder-warranty-in-house/",
    },
    steps: {
      title: "Five changes you can make this week",
      intro: "You can do all of these with a phone and a spreadsheet.",
      items: [
        {
          title: "Give homeowners one place to send requests.",
          body: "One email address or one form is enough. Tell them at closing that a text to your cell isn’t how a repair gets scheduled.",
        },
        {
          title: "Ask for a photo and the room up front.",
          body: "Your sub has a better shot at bringing the right part, and you can often tell how serious it is without driving over.",
        },
        {
          title: "Let the sub and the homeowner pick the time themselves.",
          body: "Send the sub her number, the photo and the problem. Two people looking at their own calendars will settle it faster than three.",
        },
        {
          title: "Give the sub a deadline to call her.",
          body: "“Call her by noon tomorrow, then tell me the date.” If noon passes and you haven’t heard, you know to step in.",
        },
        {
          title: "Have the sub tell her when he’s running late.",
          body: "Agree on this with your subs before the next callback. Whoever is late makes that call, and it isn’t you.",
        },
      ],
    },
    worry: {
      title: "“If they talk directly, won’t I lose control?”",
      paragraphs: [
        "It’s a fair worry. You don’t want a sub promising something you’d have to pay for, or a homeowner lining up side work you never hear about.",
        "So stay on the conversation. Keep it in writing, somewhere you can read it, and step in when you want to. You need to see what they agreed to. You don’t need to carry the messages.",
      ],
    },
    after: {
      title: "The same shower, in Afterkey",
      lines: [
        {
          when: "Mon 7:52 PM",
          from: "Homeowner",
          to: "Plumber",
          text: "Sends the request with a photo. You get a notification.",
          action: true,
        },
        {
          when: "Tue 6:40 AM",
          from: "Plumber",
          to: "Homeowner",
          text: "I can do Friday morning, or after 3.",
        },
        {
          when: "Tue 12:15 PM",
          from: "Homeowner",
          to: "Plumber",
          text: "After 3 is perfect.",
        },
        {
          when: "Fri 2:50 PM",
          from: "Plumber",
          to: "Homeowner",
          text: "Taps “running late.” She sees it from him.",
          action: true,
        },
      ],
      total: "You can read all of it. You didn’t have to send any of it.",
    },
    product: {
      title: "How Afterkey takes you out of the middle",
      intro:
        "Afterkey is software for builders and remodelers that runs your callbacks after closing.",
      points: [
        "The homeowner sends the request, with photos, through a portal under your company’s name.",
        "It goes straight to the sub assigned to that trade. He opens the job from a link.",
        "The two of them schedule it and talk in one thread. You see every message.",
        "On the day, he taps “on my way” or “running late,” and the homeowner sees it.",
        "If he goes quiet, he gets reminders. If he still doesn’t answer, it comes back to you so you can step in.",
        "Every callback stays on the record for that house, with the photos and the times.",
      ],
    },
    faqs: [
      {
        q: "What happens if the sub never answers?",
        a: "Each request has a response clock you set. Afterkey reminds the sub before the deadline and again after he misses it, then escalates the request to you. The clock is a target you choose, not a guarantee that he’ll show up.",
      },
      {
        q: "Do my homeowners and subs need to download an app?",
        a: "No. The homeowner portal runs in a web browser and carries your business name and logo. Your subs open each job from a link, with no login.",
      },
      {
        q: "Does this work for remodelers too?",
        a: "Yes. A remodeler hands over the keys on every job and gets the same callbacks from past clients. Requests, scheduling and reminders work the same way.",
      },
    ],
  },
];

export const findProblemPage = (slug: string) =>
  problemPages.find((p) => p.slug === slug);
