import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { graph, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { brand, loginUrls, signupHref } from "@/lib/content";

/**
 * The one sign-in page Google should show. The app's own sign-in screens are
 * noindex (Dec 31 2026), so someone who searches "afterkey login" lands here
 * and picks the right door. Keep it indexable.
 */
const title = "Afterkey Login: Builders, Homeowners and Subs";
const description =
  "Sign in to Afterkey. Choose the builder, homeowner or subcontractor login, or get help if you can’t get in.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/login",
  absoluteTitle: true,
});

const doors = [
  {
    who: "Builders and remodelers",
    help: "For you and anyone on your team. Your homes, requests, subs and payouts.",
    href: loginUrls.builder,
    label: "Builder login",
  },
  {
    who: "Homeowners",
    help: "Use the email address your builder invited. Forgot your password? You can have a sign-in code emailed to you.",
    href: loginUrls.homeowner,
    label: "Homeowner login",
  },
  {
    who: "Subs",
    help: "All your jobs in one place. You can also open a job from the link we sent you, without signing in.",
    href: loginUrls.sub,
    label: "Sub login",
  },
];

export default function LoginPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ name: title, description, path: "/login" }),
          breadcrumbSchema([{ name: "Login", path: "/login" }]),
        ])}
      />
      <section className="bg-ink text-paper">
        <Container size="7xl" className="py-14 sm:py-24">
          <h1 className="text-[42px] font-semibold leading-none sm:text-[64px]">
            Sign in to Afterkey
          </h1>
          <ul className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-3">
            {doors.map((d) => (
              <li
                key={d.label}
                className="flex flex-col rounded-[10px] bg-panel p-6 sm:p-8"
              >
                <h2 className="text-[26px] font-semibold leading-tight sm:text-[30px]">
                  {d.who}
                </h2>
                <p className="mb-7 mt-3 text-lg leading-normal text-mist">
                  {d.help}
                </p>
                <Button href={d.href} size="lg" className="mt-auto w-full">
                  {d.label}
                </Button>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[680px] text-lg leading-relaxed text-mist">
            Can’t get in? Email{" "}
            <a
              href={`mailto:${brand.email}`}
              className="font-semibold text-paper underline decoration-brass decoration-2 underline-offset-4"
            >
              {brand.email}
            </a>
            . New here?{" "}
            <a
              href={signupHref}
              className="font-semibold text-paper underline decoration-brass decoration-2 underline-offset-4"
            >
              Create a builder account
            </a>{" "}
            or{" "}
            <Link
              href="/how-it-works"
              className="font-semibold text-paper underline decoration-brass decoration-2 underline-offset-4"
            >
              see how it works
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
