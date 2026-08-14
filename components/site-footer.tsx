import Image from "next/image";
import Link from "next/link";
import { business, emailHref, nav, serviceAreas } from "@/lib/site";
import {
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sea-900 text-sea-100">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          {/* Brand */}
          <div>
            {/*
              Light variant of the logo. The supplied artwork is drawn in dark
              navy, which all but disappears on this background — this version
              lifts the arch and lettering while leaving the ocean band and
              flame exactly as supplied.
            */}
            <Link href="/" aria-label={`${business.name} — home`}>
              <Image
                src="/logo-light.webp"
                alt={business.name}
                width={457}
                height={291}
                className="h-32 w-auto"
              />
            </Link>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-sea-200">
              Local chimney cleaning and fireplace specialists serving the Gold
              Coast and surrounding suburbs. Cleaning, repairs, safety checks
              and installations.
            </p>
            <p className="mt-5 text-sm font-medium tracking-wide text-ember-200">
              {business.motto}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-[0.6875rem] font-semibold tracking-[0.18em] text-sea-300 uppercase">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] text-sea-100 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-[0.6875rem] font-semibold tracking-[0.18em] text-sea-300 uppercase">
              Get In Touch
            </h2>
            <ul className="mt-5 space-y-4 text-[0.9375rem]">
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 size-5 shrink-0 text-sea-400" />
                <a
                  href={business.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {business.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 size-5 shrink-0 text-sea-400" />
                <a
                  href={emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {business.email}
                </a>
              </li>
              <li className="flex gap-3">
                <ClockIcon className="mt-0.5 size-5 shrink-0 text-sea-400" />
                <span>{business.hours}</span>
              </li>
              <li className="flex gap-3">
                <PinIcon className="mt-0.5 size-5 shrink-0 text-sea-400" />
                <span>
                  Mobile service across {serviceAreas.length} regions —{" "}
                  <Link
                    href="/service-areas"
                    className="underline decoration-sea-400 underline-offset-4 transition-colors hover:text-white"
                  >
                    see the list
                  </Link>
                </span>
              </li>
              <li className="flex gap-3">
                <FacebookIcon className="mt-0.5 size-5 shrink-0 text-sea-400" />
                <a
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {business.facebook}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-[0.8125rem] text-sea-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>{business.promise}</p>
        </div>
      </div>
    </footer>
  );
}
