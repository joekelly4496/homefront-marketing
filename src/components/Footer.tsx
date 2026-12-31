import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { guides } from "@/lib/guides";
import { brand, signupHref, loginUrls, useCases } from "@/lib/content";

const columns: { heading: string; links: { href: string; label: string }[] }[] =
  [
    {
      heading: "Product",
      links: [
        { href: "/how-it-works", label: "How it works" },
        { href: "/features", label: "Features" },
        { href: "/pricing", label: "Pricing" },
        { href: "/compare", label: "Compare" },
        { href: "/compare/buildertrend", label: "Afterkey vs. Buildertrend" },
        { href: "/faq", label: "FAQ" },
        { href: "/for-subcontractors", label: "For subs" },
        { href: "/for-homeowners", label: "For homeowners" },
      ],
    },
    {
      heading: "What it’s for",
      links: [
        ...useCases.map((u) => ({
          href: `/use-cases/${u.slug}`,
          label: u.navLabel,
        })),
        ...guides.map((g) => ({
          href: `/guides/${g.slug}`,
          label: g.navLabel,
        })),
      ],
    },
    {
      heading: "Sign in",
      links: [
        { href: loginUrls.builder, label: "Builder login" },
        { href: loginUrls.homeowner, label: "Homeowner login" },
        { href: loginUrls.sub, label: "Sub login" },
        { href: signupHref, label: "Create an account" },
      ],
    },
    {
      heading: "Company",
      links: [
        { href: "/about", label: "About" },
        { href: "/blog", label: "Blog" },
        { href: "/contact", label: "Contact" },
        { href: "/privacy", label: "Privacy" },
        { href: "/terms", label: "Terms" },
      ],
    },
  ];

export default function Footer({ showBlog }: { showBlog: boolean }) {
  return (
    <footer className="bg-panel text-paper">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-10 sm:py-16">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
          <div className="col-span-2">
            <Logo tone="light" />
            <p className="mt-5 max-w-[340px] text-base leading-normal text-mist">
              Everything after the keys. {brand.founder}
            </p>
            <p className="mt-4 text-sm text-slate-300">
              <a
                href={`mailto:${brand.email}`}
                className="text-base font-medium text-paper hover:text-brass"
              >
                {brand.email}
              </a>
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className="font-sans text-sm font-semibold text-paper">
                {col.heading}
              </h2>
              <ul className="mt-4 space-y-3">
                {col.links.filter((l) => showBlog || l.href !== "/blog").map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-mist hover:text-paper transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-mist">
            © {new Date().getFullYear()} {brand.legalName} All rights reserved.
          </p>
          <p className="text-xs text-mist">
            Post-closing software for residential home builders and remodelers.
          </p>
        </div>
      </div>
    </footer>
  );
}
