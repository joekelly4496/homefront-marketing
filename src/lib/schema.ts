import { absoluteUrl } from "@/lib/site";
import { brand, pricing, type Faq } from "@/lib/content";

/** Stable @id values so the graph nodes can reference each other. */
export const organizationId = `${absoluteUrl("/")}#organization`;
export const softwareId = `${absoluteUrl("/")}#software`;
export const websiteId = `${absoluteUrl("/")}#website`;

/**
 * Organization — the entity node. Answer engines use this to resolve
 * "Afterkey" to a company rather than a common noun.
 *
 * `sameAs` lists only profiles that are live and ours. Add YouTube, LinkedIn
 * and G2 when they exist.
 */
export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: brand.name,
    legalName: brand.legalName,
    url: absoluteUrl("/"),
    description: brand.definition,
    email: brand.email,
    sameAs: ["https://www.instagram.com/getafterkey/"],
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/afterkey-logo.png"),
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: brand.email,
      contactType: "customer support",
      availableLanguage: "English",
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: brand.name,
    url: absoluteUrl("/"),
    description: brand.definition,
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}

/**
 * SoftwareApplication with the full price breakdown as Offers. Each plan by
 * size is its own offer (a flat monthly price for an active-home limit), and
 * each add-on is a separate offer because it is a separate line item —
 * flattening them into one number would misstate the price.
 */
export function softwareApplicationSchema() {
  const offers = softwareOffers();
  return {
    "@type": "SoftwareApplication",
    "@id": softwareId,
    name: brand.name,
    url: absoluteUrl("/"),
    description: brand.definition,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Construction Management Software",
    operatingSystem: "Web browser",
    publisher: { "@id": organizationId },
    audience: {
      "@type": "Audience",
      audienceType: "Residential home builders and remodelers",
    },
    featureList: [
      "Warranty and service request management with SLA tracking",
      "Homeowner requests sent straight to the assigned subcontractor by trade",
      "After-hours handling for urgent requests",
      "Warranty vs. billable request classification, with homeowner price approval",
      "Paid repair billing with the builder's markup, settled to the builder's account",
      "Daily Brief email for the builder each morning",
      "Subcontractor dispatch, ratings, and cost intelligence",
      "Subcontractor compliance document tracking with dispatch gating",
      "AI-built home maintenance schedules with cited sources",
      "Homeowner portal with request submission and status tracking",
      "Photo documentation and complete service history",
      "Dedicated SMS and voice business line",
    ],
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: pricing.startingPrice,
      offerCount: offers.length,
      offers,
    },
  };
}

/**
 * Every published offer: one per plan by size, then the optional add-ons.
 * Plans are flat monthly prices for an active-home limit, so each carries
 * its limit as the price specification's eligible quantity.
 */
function softwareOffers() {
  return [
    ...pricing.plans.map((plan) => ({
      "@type": "Offer",
      name: `Plan - ${plan.name}`,
      description: `Flat monthly plan for up to ${plan.homes} active homes, including unlimited team members and unlimited subcontractors. Archived homes don't count toward the plan.`,
      price: plan.price,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: "USD",
        unitText: "MONTH",
        billingDuration: 1,
        billingIncrement: 1,
        eligibleQuantity: {
          "@type": "QuantitativeValue",
          maxValue: plan.homes,
          unitText: "active homes",
        },
      },
    })),
    ...pricing.ai.plans.map((plan) => ({
      "@type": "Offer",
      name: `AI plan - ${plan.name}`,
      description: `Optional monthly AI plan with ${plan.credits.toLocaleString("en-US")} AI credits included. Additional credits are $${pricing.ai.overagePer100} per 100, up to a monthly cap the builder sets.`,
      price: plan.price,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: "USD",
        unitText: "MONTH",
        billingDuration: 1,
        billingIncrement: 1,
      },
    })),
    {
      "@type": "Offer",
      name: "SMS add-on",
      description: `Optional dedicated business number including ${pricing.sms.includedSegments.toLocaleString()} segments per month. Additional segments are $${pricing.sms.overagePer1000} per 1,000.`,
      price: pricing.sms.price,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: pricing.sms.price,
        priceCurrency: "USD",
        unitText: "MONTH",
      },
    },
  ];
}

/** FAQPage — only emit on pages that actually render the same Q&A visibly. */
export function faqPageSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/** BreadcrumbList. Pass the trail without the home crumb — it's prepended. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** A WebPage node that ties a page to the site and organization graph. */
export function webPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": websiteId },
    about: { "@id": softwareId },
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}

/** The demo video, described once on the page that is about it. */
export function videoSchema(
  v: {
    name: string;
    description: string;
    url: string;
    poster: string;
    date: string;
    seconds: number;
  },
  path: string,
) {
  return {
    "@type": "VideoObject",
    "@id": `${absoluteUrl(path)}#video`,
    name: v.name,
    description: v.description,
    thumbnailUrl: absoluteUrl(v.poster),
    uploadDate: `${v.date}T12:00:00-05:00`,
    duration: `PT${v.seconds}S`,
    contentUrl: absoluteUrl(v.url),
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}

/** A blog post. The author is the company: no personal byline on the site. */
export function blogPostSchema(post: {
  slug: string;
  title: string;
  metaDescription: string;
  date: string;
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl("/opengraph-image.png"),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
    inLanguage: "en-US",
  };
}

/** A state guide: an article with the date it was last checked. */
export function articleSchema(a: {
  path: string;
  title: string;
  description: string;
  date: string;
}) {
  const url = absoluteUrl(a.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl("/opengraph-image.png"),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
    inLanguage: "en-US",
  };
}

/** Wraps nodes into a single @graph document. */
export function graph(nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
