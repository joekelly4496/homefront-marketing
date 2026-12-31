import type { NextConfig } from "next";

// PostHog traffic goes through /ingest on our own domain, served by
// src/app/ingest/[...path]/route.ts, which re-sends it WITHOUT the visitor's
// IP address (a rewrite here would forward it in X-Forwarded-For). Keeps
// analytics first-party and stops ad blockers from dropping events.
const nextConfig: NextConfig = {
  // 90 is for app screenshots: small text goes soft at the default 75.
  images: { qualities: [75, 90] },
  // PostHog API requests end with a trailing slash; don't redirect them.
  skipTrailingSlashRedirect: true,
  // Short links for the Instagram bio (Nov 2026). Instagram shows a bio link
  // as its bare URL, so these keep it clean ("getafterkey.com/trial") while
  // the visit still lands tagged as Instagram. Temporary (307) so they can
  // be pointed somewhere else later without browsers caching the old target.
  async redirects() {
    return [
      {
        source: "/trial",
        destination: "/start?offer=trial&utm_source=instagram&utm_medium=bio&utm_campaign=trial",
        permanent: false,
      },
      {
        source: "/quiz",
        destination: "/scorecard?utm_source=instagram&utm_medium=bio&utm_campaign=scorecard",
        permanent: false,
      },
      {
        source: "/demo",
        destination: "/start/book?utm_source=instagram&utm_medium=bio&utm_campaign=demo",
        permanent: false,
      },
      // The addresses people guess when they want to sign in.
      { source: "/signin", destination: "/login", permanent: false },
      { source: "/sign-in", destination: "/login", permanent: false },
      { source: "/log-in", destination: "/login", permanent: false },
      { source: "/guides", destination: "/blog", permanent: false },
      // Memberships are hidden (owner decision, Nov 22 2026: the site sells
      // callbacks only). Temporary so the page can come back later; the
      // source in src/app/memberships stays but is never reached.
      {
        source: "/memberships",
        destination: "/features",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
