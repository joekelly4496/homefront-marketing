import type { ComponentType } from "react";
import type { Faq } from "@/lib/content";
import Middleman from "@/content/blog/middleman";

/**
 * The blog. One post a week, each about one problem builders really have:
 * what it costs him, and how Afterkey handles it. Never a free fix he could
 * run without Afterkey (Joe, Dec 22 2026), and never homeowner advice.
 *
 * JOE APPROVES EVERY POST. A new post starts with `approved: false`, which
 * shows it on preview links (marked as a draft) and nowhere on the live site.
 * Set it to true only after he says yes, and set `date` to that day.
 */
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** The short answer: under the headline, and what AI tools quote. */
  answer: string;
  /** YYYY-MM-DD, the day it went live. */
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
];

const isLiveSite = process.env.VERCEL_ENV === "production";

/** Newest first. Drafts are left out on the live site. */
export const visiblePosts = posts
  .filter((p) => p.approved || !isLiveSite)
  .sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string) =>
  visiblePosts.find((p) => p.slug === slug);

/** "December 31, 2026" */
export const postDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
