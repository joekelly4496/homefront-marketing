import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { visiblePosts, type Post } from "@/lib/blog";
import { guides } from "@/lib/guides";
import { useCases } from "@/lib/content";

/**
 * The day the pages last changed (the Dec 2026 rebuild). Change a page's own
 * `updated` when only that page changes. Never use the build time: Google
 * ignores dates that move on every deploy.
 */
const UPDATED = "2026-12-31";

type Route = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** The day the page's content last really changed, when it isn't `UPDATED`. */
  updated?: string;
};

/**
 * Indexable routes only. /login is in: the app's own sign-in screens are
 * noindex, so this is the one Google should show for "afterkey login".
 */
const routes = (posts: Post[]): Route[] => [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" },
  { path: "/features", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/use-cases", priority: 0.8, changeFrequency: "monthly" },
  ...useCases.map((useCase) => ({
    path: `/use-cases/${useCase.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/scorecard", priority: 0.7, changeFrequency: "monthly" },
  { path: "/compare", priority: 0.7, changeFrequency: "monthly" },
  { path: "/compare/buildertrend", priority: 0.7, changeFrequency: "monthly" },
  { path: "/for-subcontractors", priority: 0.6, changeFrequency: "monthly" },
  { path: "/for-homeowners", priority: 0.6, changeFrequency: "monthly" },
  ...(posts.length > 0
    ? [
        {
          path: "/blog",
          priority: 0.7,
          changeFrequency: "weekly" as const,
          updated: posts[0].date,
        },
      ]
    : []),
  ...posts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
    updated: post.date,
  })),
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
    updated: g.checked,
  })),
  { path: "/login", priority: 0.6, changeFrequency: "yearly" },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly", updated: "2026-11-09" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

/** Hourly, so an approved post appears on its day (src/lib/blog.ts). */
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  // absoluteUrl normalizes '' to '/', matching the canonical tag exactly.
  // A sitemap URL that differs from its page's canonical is a wasted signal.
  return routes(visiblePosts()).map((route) => ({
    url: absoluteUrl(route.path || "/"),
    lastModified: route.updated ?? UPDATED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
