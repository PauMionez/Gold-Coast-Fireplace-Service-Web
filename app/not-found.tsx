import type { Metadata } from "next";
import Link from "next/link";
import { business, nav } from "@/lib/site";
import { PageHero, Section, Button } from "@/components/ui";
import { PhoneIcon } from "@/components/icons";

/**
 * `robots: { index: false }` is mostly a formality — Next already injects
 * `noindex` on any page that returns a 404 status. What this file is really
 * for is not leaving a visitor on Next's bare default page after a broken
 * link, since the static export has no server to run anything smarter.
 */
export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
  alternates: {},
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="We couldn't find that page"
        intro="The link may be out of date, or the page may have moved."
      />

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xl">Try one of these instead</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-xl border border-sand-300/70 bg-white px-4 py-3 font-semibold text-sea-900 shadow-soft transition-colors hover:border-ember-300 hover:text-ember-500"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 leading-relaxed text-ink-soft">
            Looking for a sweep in your suburb? The{" "}
            <Link
              href="/service-areas"
              className="font-semibold text-ember-500 underline decoration-ember-200 underline-offset-4"
            >
              service areas
            </Link>{" "}
            page lists everywhere we work. Or just give us a call.
          </p>

          <Button
            href={business.phoneHref}
            tone="ember"
            className="mt-8 inline-flex"
          >
            <PhoneIcon className="size-4" />
            {business.phone}
          </Button>
        </div>
      </Section>
    </>
  );
}
