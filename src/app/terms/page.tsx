import { LegalPage, type LegalSection } from "@/components/ui/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { brand, pricing, trial } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `The terms that govern your use of ${brand.name}, the post-closing platform for residential home builders and remodelers.`,
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    body: `By accessing or using ${brand.name}'s services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.`,
  },
  {
    heading: "Description of service",
    body: `${brand.name} provides a post-closing software platform for residential home builders and remodelers. The service includes builder, homeowner, and subcontractor portals; warranty and service request management with SLA tracking and automated reminders; subcontractor dispatch, ratings, and cost intelligence; subcontractor compliance document tracking; AI-assisted home maintenance schedules; homeowner membership and service plan billing; photo documentation; and related features as described on our website.`,
  },
  {
    heading: "AI-generated content",
    body: `${brand.name} uses automated systems to propose home maintenance schedules from documents you provide and from publicly available manufacturer information. These proposals are suggestions that cite their sources and require your review and confirmation before they are published to a homeowner. You remain responsible for the accuracy of any maintenance guidance you approve and distribute. ${brand.name} does not warrant that automated suggestions are complete or suitable for a particular home, and they do not replace the manufacturer's documentation.`,
  },
  {
    heading: "Subcontractor compliance features",
    body: `Compliance tracking, expiration reminders, and dispatch warnings are administrative tools to help you manage your own requirements. They do not verify the authenticity or adequacy of any insurance policy, license, or other document, and they do not constitute legal, insurance, or risk-management advice. You remain solely responsible for determining which documents to require and whether a subcontractor is adequately covered, including when you choose to override a compliance warning.`,
  },
  {
    heading: "Account registration",
    body: "You must provide accurate and complete information when creating an account. You are responsible for maintaining the security of your account credentials and for all activities that occur under your account.",
  },
  {
    heading: "Billing and payments",
    body: `Builder subscription fees are billed monthly, with the plan fee charged in advance, and consist of a monthly plan fee for the plan you select, set by the number of active homes it covers, together with any optional add-ons you enable. Metered features are billed against the allowances described on our pricing page, subject to any spending ceiling you set. Texting and paid AI are billed after the month they were used in, on the next bill. Moving to a bigger plan charges the difference for the days left in the month already paid for, shown before you confirm; moving to a smaller plan starts with the next bill. Where applicable, homeowner subscription and service billing is processed through our payment processor. ${brand.name} charges no platform fee on homeowner payments; payment processing is charged at the published flat rates shown on our pricing page (currently ${pricing.processing.bankPercent}% for bank payments and ${pricing.processing.cardPercent}% plus $0.30 for card payments), which are all-in rates that include payment processing and payout costs. Fees are non-refundable except as required by law.`,
  },
  {
    heading: "Free trial",
    body: `New ${brand.name} builder accounts start with a ${trial.days}-day free trial when a payment method is saved at signup. During the trial the monthly plan fee is not charged. Optional add-ons (text messaging and paid AI plans), their usage charges, and processing on homeowner payments are not part of the trial and are charged at their normal prices if used. Unless you close your account before the day the trial ends, your subscription continues automatically at the then-current monthly rates, billed to the saved payment method. The plan fee is charged on the day the trial ends and on the same day each month after that, in advance. We email you 7 days and 1 day before the trial ends. One trial per business.`,
  },
  {
    heading: "Price changes",
    body: "Your subscription rate is locked for 24 months from the date of your first paid charge. After that period, any change to published pricing will be communicated with at least 60 days’ notice and will take effect at the start of your next billing cycle following that notice period. Price changes are never applied mid-term and are never applied retroactively.",
  },
  {
    heading: "Cancellation",
    body: "You may cancel your subscription at any time. If you cancel during the free trial, your account closes right away and the plan fee is not charged. If you cancel after that, your account works until the end of the month you’ve paid for, and that month isn’t refunded. Texting and paid AI used up to the day your account closes are still billed. There are no contracts and no cancellation fees.",
  },
  {
    heading: "Contact",
    body: `For questions about these terms, please contact us at ${brand.email}.`,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="August 2026"
      intro={`The terms that govern your use of ${brand.name}.`}
      sections={sections}
      disclaimer="This is a placeholder Terms of Service. Please consult a legal professional to create comprehensive terms appropriate for your business."
    />
  );
}
