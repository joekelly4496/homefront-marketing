import type { ComponentType } from "react";
import type { Faq } from "@/lib/content";
import Middleman from "@/content/blog/middleman";
import SomebodyElsesTruck from "@/content/blog/somebody-elses-truck";
import WhichTuesday from "@/content/blog/which-tuesday";

/**
 * The blog. One post a week, each about one problem builders really have:
 * what it costs him, and how Afterkey handles it. Never a free fix he could
 * run without Afterkey (Joe, Dec 22 2026), and never homeowner advice.
 *
 * JOE APPROVES EVERY POST. A new post starts with `approved: false`, which
 * shows it on preview links (marked as a draft) and nowhere on the live site.
 * Set it to true only after he says yes. An approved post goes live by itself
 * on its `date` (New York time): every page that lists posts sets
 * `revalidate = 3600`, so allow up to an hour or so after midnight.
 */
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** The short answer: under the headline, and what AI tools quote. */
  answer: string;
  /** YYYY-MM-DD, the day it goes live. */
  date: string;
  approved: boolean;
  Body: ComponentType;
  /** Shown at the end of the post, and marked up for search and AI tools. */
  faqs: Faq[];
};

const posts: Post[] = [
  {
    slug: "middleman-between-homeowners-and-subs",
    title: "Why am I the one apologizing for my sub?",
    metaTitle: "Stop Playing Middleman Between Homeowners and Subs",
    metaDescription:
      "She texts you, you text the plumber, he doesn’t show, and you apologize. What being the middleman costs a builder, and how to get out of the middle.",
    answer:
      "Builders end up apologizing for their subs because every message between the homeowner and the sub goes through the builder’s phone. It stops when the two of them can settle it directly, under your company’s name, while you can still see all of it and step in.",
    date: "2026-12-31",
    approved: true,
    Body: Middleman,
    faqs: [
      {
        q: "What if my sub won’t use another app?",
        a: "There isn’t one for him to use. He gets an email with a link to the job, and with the texting add-on he can get it as a text. He taps it and the job is there. If he never opens it, he gets reminded, and then you’re told.",
      },
      {
        q: "What if the homeowner keeps texting me anyway?",
        a: "Some will, at first. Send her the link to her portal, or put the request in for her yourself. Either way it goes to the sub from there, and you’re not the one setting up the visit.",
      },
      {
        q: "Will my homeowner think she’s been handed off?",
        a: "The portal has your name, logo and colors on it, and the person who shows up is the sub you chose. Receipts carry a small “Powered by Afterkey” line. What she notices is that she asked you for something and it got done.",
      },
    ],
  },
  {
    slug: "sub-wont-come-back-to-finish",
    title: "He said Tuesday. Which Tuesday?",
    metaTitle: "When a Sub Won’t Come Back to Fix a Callback",
    metaDescription:
      "He’s a good sub, he’s been paid, and he keeps saying Tuesday. What a sub who won’t come back costs a builder, and how to quit being the reminder.",
    answer:
      "A good sub stops coming back because he’s been paid, he’s on another job, and nothing happens when he misses the day he gave you. It changes when the visit has a deadline, the homeowner can see it, and something other than you keeps after him.",
    date: "2027-01-07",
    approved: true,
    Body: WhichTuesday,
    faqs: [
      {
        q: "What if my sub ignores the reminders too?",
        a: "Then you hear about it, with the house, the job and how late it is, and you decide what to do. Afterkey can’t make somebody show up. It makes sure you know he didn’t, before the homeowner has to tell you.",
      },
      {
        q: "Does he get reminders at night?",
        a: "Not for ordinary work. Unless you change it, those wait for your business hours. Urgent requests go out right away, at any hour.",
      },
      {
        q: "Does the homeowner see that he’s late?",
        a: "She sees the day and window he picked, and whether he’s on his way or running late. The reminders and alerts about missed deadlines go to him and to you.",
      },
    ],
  },
  {
    slug: "past-clients-hiring-other-contractors",
    title: "Whose truck is that in their driveway?",
    metaTitle: "Why Past Clients Hire Another Contractor",
    metaDescription:
      "You built the house, they loved you, and someone else is building the deck. Why past clients don’t call their builder back, and how to be who they ask.",
    answer:
      "Past clients often hire someone else because it never crossed their mind to ask you, and it can start with a small job they didn’t want to bother you about. Builders keep that work by being the easiest one to ask, for small jobs too, and by having their own subs do it.",
    date: "2027-01-14",
    approved: true,
    Body: SomebodyElsesTruck,
    faqs: [
      {
        q: "Won’t small jobs take up all my time?",
        a: "They would if you ran each one by phone. Here the request, the price, the visit and the payment go between the homeowner and your sub, with your markup on it. You can look in whenever you want, and you’re told when something needs you.",
      },
      {
        q: "What if they already have my electrician’s number?",
        a: "Some will call him, and you can’t stop that. The portal gives them a reason not to: the price is in writing before he starts, they pay after it’s done, and it’s all on the house’s record under your name.",
      },
      {
        q: "Does this work for remodelers?",
        a: "Yes. A finished kitchen or addition is a house you know with a client who trusts you. Add it the same way, and they get the same portal.",
      },
    ],
  },
];

const isLiveSite = process.env.VERCEL_ENV === "production";

/** Today in New York, YYYY-MM-DD. */
const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });

/**
 * Newest first. The live site leaves out drafts and posts whose day hasn't
 * come. Call it while rendering, never at the top of a file: the answer
 * changes with the date.
 */
export const visiblePosts = () =>
  posts
    .filter((p) => !isLiveSite || (p.approved && p.date <= today()))
    .sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string) =>
  visiblePosts().find((p) => p.slug === slug);

/** "December 31, 2026" */
export const postDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
