"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLandingPath, isWelcomePath } from "@/components/HideOnLanding";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonVariants } from "@/components/ui/Button";
import { signupHref, primaryCta, demoCta, loginUrls } from "@/lib/content";

/** `showBlog` is false until a post is live, so the menu never leads nowhere. */
export default function Navigation({ showBlog }: { showBlog: boolean }) {
  const navLinks = [
    { href: "/how-it-works", label: "How it works" },
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    ...(showBlog ? [{ href: "/blog", label: "Blog" }] : []),
    { href: "/about", label: "About" },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Ad landing pages: the logo and nothing else. Every extra link is an
  // exit from the one decision the page asks for.
  if (isLandingPath(pathname)) {
    return (
      <header className="border-b border-line bg-ink">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6" aria-label="Main">
          <div className="flex h-16 items-center">
            <Logo tone="light" />
          </div>
        </nav>
      </header>
    );
  }

  // The homeowner welcome page: the logo, and the one thing to do.
  if (isWelcomePath(pathname)) {
    return (
      <header className="border-b border-drywall bg-paper">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6" aria-label="Main">
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <a
              href={loginUrls.homeowner}
              className={buttonVariants({ variant: "ink", size: "sm" })}
            >
              Open your portal
            </a>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper">
      <nav className="mx-auto max-w-[1320px] px-5 sm:px-10" aria-label="Main">
        <div className="flex h-[68px] items-center gap-10 lg:h-[84px]">
          <Logo tone="light" />

          {/* Desktop links */}
          <div className="ml-2 hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-base font-medium text-[#d5dbe6] transition-colors hover:text-paper"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="ml-auto hidden items-center gap-6 lg:flex">
            <Link
              href="/login"
              className="py-2 text-base font-medium text-[#d5dbe6] transition-colors hover:text-paper"
            >
              Sign in
            </Link>
            <Link
              href={signupHref}
              className={buttonVariants({ variant: "light", size: "md" })}
            >
              Start free
            </Link>
          </div>

          {/* Phones: signing in is one tap, not hidden in the menu */}
          <Link
            href="/login"
            className="-mr-7 ml-auto px-2 py-2.5 text-base font-medium text-[#d5dbe6] lg:hidden"
          >
            Sign in
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center text-paper lg:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Menu className="h-7 w-7" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-ink px-5 pb-8 lg:hidden">
          {[...navLinks, { href: "/login", label: "Sign in" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-line py-[18px] font-display text-2xl font-semibold tracking-[-0.02em] text-paper"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={signupHref}
            onClick={() => setIsOpen(false)}
            className={buttonVariants({ size: "lg", className: "mt-7 w-full" })}
          >
            {primaryCta}
          </Link>
          <Link
            href={demoCta.href}
            onClick={() => setIsOpen(false)}
            className={buttonVariants({
              size: "lg",
              variant: "outline",
              className: "mt-3 w-full",
            })}
          >
            {demoCta.label}
          </Link>
        </div>
      )}
    </header>
  );
}
