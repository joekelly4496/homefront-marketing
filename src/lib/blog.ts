import type { ComponentType } from "react";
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
};

const posts: Post[] = [
  {
    slug: "middleman-between-homeowners-and-subs",
    title: "Why am I the one apologizing for my sub?",
    metaTitle: "Stop Playing Middleman Between Homeowners and Subs",
    metaDescription:
      "She texts you, you text the plumber, he doesn’t show, and you apologize. What being the middleman costs a builder, and how to get out of the middle.",
    answer:
      "Because every message between your homeowner and your sub goes through your phone. It stops when the two of them can settle it directly, under your company’s name, while you can still see all of it and step in.",
    date: "2026-12-31",
    approved: false,
    Body: Middleman,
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
