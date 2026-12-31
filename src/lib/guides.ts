import type { Faq } from "@/lib/content";

/**
 * State guides: what a builder owes after closing. One per state, never one
 * per town. Every legal statement here was read in the official text on the
 * date in `checked`; re-read the sources before changing a word, and update
 * the date. General information, never legal advice.
 */
export type Guide = {
  slug: string;
  state: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** The short answer under the headline, written to stand on its own. */
  answer: string;
  checked: string;
  periods: { length: string; covers: string; note: string }[];
  periodsNote: string;
  sections: { title: string; intro?: string; points: string[] }[];
  afterkey: string[];
  faqs: Faq[];
  sources: { label: string; url: string }[];
};

export const guides: Guide[] = [
  {
    slug: "new-york-new-home-warranty",
    state: "New York",
    navLabel: "New York warranty rules",
    h1: "What a New York builder owes after closing",
    metaTitle: "New York New Home Warranty: What a Builder Owes",
    metaDescription:
      "New York puts a one, two and six year warranty on new homes. What each covers, when the clock starts, and how much time a homeowner has to tell you.",
    answer:
      "When a builder sells a new home in New York, state law adds a warranty to the sale: one year on workmanship, two years on the plumbing, electrical, heating, cooling and ventilation systems, and six years on serious structural damage. It’s called the housing merchant implied warranty, and it applies even if the contract never mentions it.",
    checked: "2026-12-31",
    periods: [
      {
        length: "1 year",
        covers: "Workmanship and materials",
        note: "The home has to be free of defects from work that doesn’t meet the building code. Where the code doesn’t say, the test is locally accepted building practice.",
      },
      {
        length: "2 years",
        covers: "Plumbing, electrical, heating, cooling and ventilation",
        note: "Covers how the systems were installed: supply and waste pipes, gas lines, septic, wiring, outlets, ductwork, refrigerant lines.",
      },
      {
        length: "6 years",
        covers: "Material defects",
        note: "Actual damage to load-bearing parts, such as the foundation, beams, bearing walls or roof framing, that leaves the home unsafe, unsanitary or unlivable.",
      },
    ],
    periodsNote:
      "The clock starts when title passes to the first owner or when someone first moves in, whichever comes first. If the house is sold again, the time that’s left goes to the next owner.",
    sections: [
      {
        title: "When a homeowner makes a claim",
        points: [
          "It has to be in writing, and it has to reach you no later than 30 days after that warranty period ends.",
          "They have to give you a reasonable chance to inspect, test and repair the problem.",
          "They can sue until one year after that warranty period ends, or four years after the warranty started, whichever is later.",
          "If you make repairs on a claim, they get at least one year from your last repair to sue over it. Keep the date and the photos.",
        ],
      },
      {
        title: "What it doesn’t cover",
        intro: "Unless your contract says otherwise:",
        points: [
          "Problems that didn’t come from your work, your subs’ work, the materials you or they supplied, or a design professional you hired.",
          "Defects a buyer should have noticed when they looked the house over before closing.",
          "The appliances themselves. You’re covering how they were installed. The product falls under other law and the maker’s warranty.",
        ],
      },
      {
        title: "Using your own limited warranty",
        intro:
          "You can replace the state’s warranty with a written one of your own, but only if you follow the steps in the law. A contract that skips them can’t shorten or remove the state’s warranty. Have an attorney write it. Among other things:",
        points: [
          "The buyer gets a copy before signing, and it’s part of the contract.",
          "The contract clearly mentions the housing merchant implied warranty and says yours replaces it.",
          "It’s in plain English, and labeled “limited warranty” at the top.",
          "It lasts at least as long as the state’s one, two and six years.",
          "It says how to make a claim, what you’ll do, and how soon you’ll act.",
        ],
      },
      {
        title: "Building on the owner’s land",
        points: [
          "This law is about selling a new home. When you build on land the customer already owns, New York appeals courts have called it a custom home, and the warranty above doesn’t automatically apply.",
          "That doesn’t mean you owe nothing. You still answer for your contract and for the quality of the work, and New York has separate rules for home improvement contracts. Put your warranty terms in writing.",
          "Remodeling work isn’t covered by this warranty either. It falls under those same home improvement rules.",
        ],
      },
    ],
    afterkey: [
      "Enter the home’s warranty dates when you hand over the keys, with longer coverage for the trades that have it.",
      "Each request is marked warranty or billable from those dates. You can change it, and you make the call.",
      "The date it came in, the messages and the photos before and after all stay on that house’s record.",
    ],
    faqs: [
      {
        q: "Is the new home warranty in New York only one year?",
        a: "No. One year covers workmanship and materials. Plumbing, electrical, heating, cooling and ventilation are covered for two years, and serious structural damage for six.",
      },
      {
        q: "Can a New York builder sell a new home “as is”?",
        a: "Not by just writing it in the contract. State law says a contract term that removes or changes this warranty is void unless the builder gives the buyer a written limited warranty that follows the steps in General Business Law § 777-b.",
      },
      {
        q: "Does the warranty carry over if the house is sold?",
        a: "Yes. Whatever time is left goes to the next owner. A builder’s own limited warranty can leave later owners out if it says so.",
      },
      {
        q: "Does a text message count as written notice?",
        a: "The law says the notice has to be written and has to reach the builder. It doesn’t say whether a text is enough, so ask your attorney, and treat any message about a problem as if it counts.",
      },
    ],
    sources: [
      {
        label: "General Business Law § 777, definitions",
        url: "https://www.nysenate.gov/legislation/laws/GBS/777",
      },
      {
        label: "General Business Law § 777-a, housing merchant implied warranty",
        url: "https://www.nysenate.gov/legislation/laws/GBS/777-A",
      },
      {
        label: "General Business Law § 777-b, excluding or changing warranties",
        url: "https://www.nysenate.gov/legislation/laws/GBS/777-B",
      },
      {
        label: "Garan v. Don & Walt Sutton Builders (2004), on homes built on the owner’s land",
        url: "https://www.nycourts.gov/reporter/3dseries/2004/2004_01353.htm",
      },
      {
        label: "Security Supply Corp. v. Ciocca (2008), on the same question",
        url: "https://www.nycourts.gov/reporter/3dseries/2008/2008_02739.htm",
      },
    ],
  },
  {
    slug: "new-jersey-new-home-warranty",
    state: "New Jersey",
    navLabel: "New Jersey warranty rules",
    h1: "What a New Jersey builder owes after closing",
    metaTitle: "New Jersey New Home Warranty: What a Builder Owes",
    metaDescription:
      "New Jersey builders must register and put each new home in a warranty plan. What one, two and ten years cover, and the 30 days you have to answer a claim.",
    answer:
      "New Jersey requires home builders to register with the state and enroll in a new home warranty plan, either the state’s or a private one. The warranty runs one year on workmanship and materials, two years on plumbing, electrical and mechanical systems, and ten years on major structural defects.",
    checked: "2026-12-31",
    periods: [
      {
        length: "1 year",
        covers: "Workmanship, materials and appliances",
        note: "The state publishes performance standards that say what counts as a defect, from concrete to flooring.",
      },
      {
        length: "2 years",
        covers: "Plumbing, electrical and mechanical systems",
        note: "Pipes, wiring, ductwork, septic. Appliances and fixtures are covered in year two only if the maker’s warranty still covers them.",
      },
      {
        length: "10 years",
        covers: "Major structural defects",
        note: "Actual damage to a load-bearing part of the home that affects how it holds the house up, and affects, or is about to affect, living in it.",
      },
    ],
    periodsNote:
      "The clock starts at settlement or the day the owner moves in, whichever comes first. In the state’s plan, the builder is responsible for the first two years. After that, the state’s warranty fund takes over major structural claims.",
    sections: [
      {
        title: "Before you build",
        points: [
          "Register with the Department of Community Affairs. You can’t be in the business of building new homes without it, and that includes homes you build on a customer’s own land.",
          "Enroll in the state’s warranty plan or a private one. You can’t get registered without it.",
          "Renew every two years.",
        ],
      },
      {
        title: "At closing",
        intro: "The state’s plan has you:",
        points: [
          "Give the owner a full statement of what’s covered and how to make a claim, on or before the day the warranty starts.",
          "Give them the address where they can send you notice of a defect, in writing. If it changes in the first two years, mail them the new one.",
          "Give them their copy of the Certificate of Participation, and get a copy to their lender within 10 days.",
        ],
      },
      {
        title: "When a homeowner reports a defect",
        intro:
          "These are the state plan’s rules. A private plan can have its own, so check yours.",
        points: [
          "They have to tell you in writing no later than 7 days after the warranty on that item ends.",
          "Set up an inspection at a time that works for both of you.",
          "Within 30 days of getting the notice, tell them in writing what you’ll do to fix it and when it’ll be done.",
          "If you can’t settle it, they have 14 days after that to file a claim with the state. The state holds a conciliation meeting first, then arbitration if you both agree to it, or makes the decision itself.",
        ],
      },
      {
        title: "What it doesn’t cover",
        points: [
          "Driveways, walkways, fences, landscaping, pools and patios that aren’t attached to the house.",
          "Normal wear and tear.",
          "Damage caused by poor maintenance, or by not telling you in time.",
          "Work and materials from anyone other than you and your subs, and changes made after they move in.",
          "Remodeled homes, and homes built on an existing foundation, in the state’s plan.",
        ],
      },
    ],
    afterkey: [
      "Enter the home’s warranty dates when you hand over the keys, with longer coverage for the trades that have it.",
      "Set the deadline for your sub to answer, well inside your 30 days. He gets reminded, and you’re told if he goes quiet.",
      "The date it came in, the messages and the photos before and after all stay on that house’s record.",
    ],
    faqs: [
      {
        q: "Is a New Jersey builder responsible for all ten years?",
        a: "Not in the state’s plan. The builder is responsible for the first two years, and the state’s warranty fund covers major structural defects from year three through year ten. If you were told about a structural problem in the first two years, the state can still bring that claim back to you. A private plan sets its own terms for those years.",
      },
      {
        q: "Does the warranty apply if I build on the customer’s land?",
        a: "Yes. New Jersey’s rules cover the person a new home is built for as well as the person it’s sold to, and a contractor building a new home for someone else has to be registered.",
      },
      {
        q: "How long does a New Jersey builder have to respond to a claim?",
        a: "Under the state’s plan, no more than 30 days from getting written notice. By then the builder has to have inspected it and told the owner in writing what will be fixed and by when.",
      },
      {
        q: "Does the warranty cover additions and remodeling?",
        a: "No. The state’s plan covers new homes. It doesn’t cover remodeled homes or homes built on an existing foundation. Home improvement work in New Jersey has its own rules.",
      },
    ],
    sources: [
      {
        label: "New Jersey’s new home warranty rules, the state’s own copy (PDF)",
        url: "https://www.nj.gov/dca/codes/codreg/pdf_regs/njac_5_25.pdf",
      },
      {
        label: "N.J.A.C. 5:25-1.3, definitions",
        url: "https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-25-1-3",
      },
      {
        label: "N.J.A.C. 5:25-2.1, registration required",
        url: "https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-25-2-1",
      },
      {
        label: "N.J.A.C. 5:25-2.7, enrolling in a warranty plan",
        url: "https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-25-2-7",
      },
      {
        label: "N.J.A.C. 5:25-3.2, warranty coverage",
        url: "https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-25-3-2",
      },
      {
        label: "N.J.A.C. 5:25-3.4, what isn’t covered",
        url: "https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-25-3-4",
      },
      {
        label: "N.J.A.C. 5:25-5.5, claims in the state’s plan",
        url: "https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-25-5-5",
      },
      {
        label: "New Jersey’s homeowner booklet, revised September 2025 (PDF)",
        url: "https://www.nj.gov/dca/codes/publications/pdf_nhw/homeowners_booklet.pdf",
      },
    ],
  },
];

export const findGuide = (slug: string) => guides.find((g) => g.slug === slug);
